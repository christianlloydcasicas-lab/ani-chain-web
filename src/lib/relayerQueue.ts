import {
  createPublicClient,
  createWalletClient,
  http,
  fallback,
  parseEther,
  type Address,
  type Hex,
} from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { baseSepolia } from "viem/chains";

const RPC_TRANSPORT = fallback([
  http(process.env.BASE_SEPOLIA_RPC_URL || "https://sepolia.base.org"),
  http("https://base-sepolia-rpc.publicnode.com"),
]);

export const publicClient = createPublicClient({
  chain: baseSepolia,
  transport: RPC_TRANSPORT,
});

// Keyed by derived wallet address so shared keys share one strict nonce queue
const addressLocks = new Map<Address, Promise<unknown>>();
const localNonceCache = new Map<Address, number>();

export async function enqueueRoleTx<T>(
  privateKey: Hex,
  executor: (ctx: {
    walletClient: ReturnType<typeof createWalletClient>;
    account: ReturnType<typeof privateKeyToAccount>;
    nonce: number;
    lowBalanceWarning: boolean;
  }) => Promise<T>
): Promise<T> {
  const account = privateKeyToAccount(privateKey);
  const walletClient = createWalletClient({
    account,
    chain: baseSepolia,
    transport: RPC_TRANSPORT,
  });

  const previous = addressLocks.get(account.address) ?? Promise.resolve();

  const runTask = async (): Promise<T> => {
    const [pendingNonce, balance] = await Promise.all([
      publicClient.getTransactionCount({
        address: account.address,
        blockTag: "pending",
      }),
      publicClient.getBalance({ address: account.address }),
    ]);

    const cached = localNonceCache.get(account.address) ?? 0;
    const nextNonce = Math.max(pendingNonce, cached);

    const lowBalanceWarning = balance < parseEther("0.015");
    if (balance < parseEther("0.0005")) {
      throw new Error(
        `Relayer wallet ${account.address} has insufficient Base Sepolia ETH for gas.`
      );
    }

    try {
      const result = await executor({
        walletClient,
        account,
        nonce: nextNonce,
        lowBalanceWarning,
      });
      localNonceCache.set(account.address, nextNonce + 1);
      return result;
    } catch (err) {
      localNonceCache.delete(account.address);
      throw err;
    }
  };

  const nextInQueue = previous.then(runTask, runTask);
  addressLocks.set(
    account.address,
    nextInQueue.catch(() => {})
  );
  return nextInQueue;
}
