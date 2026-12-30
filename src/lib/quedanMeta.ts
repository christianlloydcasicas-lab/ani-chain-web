export interface QuedanMeta {
  paperQuedanNo: string;
  warehouseLienPhp: string;
}

const SAMPLE_DEFAULTS: Record<string, QuedanMeta> = {
  "1": { paperQuedanNo: "QDN-2026-0001", warehouseLienPhp: "1,250" },
  "2": { paperQuedanNo: "QDN-2026-0002", warehouseLienPhp: "950" },
  "3": { paperQuedanNo: "QDN-2026-0003", warehouseLienPhp: "1,100" },
  "4": { paperQuedanNo: "QDN-2026-0004", warehouseLienPhp: "0" },
  "PCIC-R02-2026-001": { paperQuedanNo: "QDN-2026-0001", warehouseLienPhp: "1,250" },
  "PCIC-R02-2026-002": { paperQuedanNo: "QDN-2026-0002", warehouseLienPhp: "950" },
  "PCIC-R02-2026-003": { paperQuedanNo: "QDN-2026-0003", warehouseLienPhp: "1,100" },
  "PCIC-R02-2026-004": { paperQuedanNo: "QDN-2026-0004", warehouseLienPhp: "0" },
};

const STORAGE_KEY = "anichain_quedan_meta_v1";

export function saveQuedanMeta(key: string, meta: QuedanMeta): void {
  if (typeof window === "undefined" || !key) return;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, QuedanMeta>) : {};
    map[key.trim()] = meta;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

export function getQuedanMeta(
  receiptId?: string | number,
  pcicPolicy?: string
): QuedanMeta {
  const idKey = receiptId !== undefined ? String(receiptId).trim() : "";
  const policyKey = pcicPolicy ? pcicPolicy.trim() : "";

  if (typeof window !== "undefined") {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const map = JSON.parse(raw) as Record<string, QuedanMeta>;
        if (idKey && map[idKey]) return map[idKey];
        if (policyKey && map[policyKey]) return map[policyKey];
      }
    } catch {
      // ignore storage errors
    }
  }

  if (idKey && SAMPLE_DEFAULTS[idKey]) return SAMPLE_DEFAULTS[idKey];
  if (policyKey && SAMPLE_DEFAULTS[policyKey]) return SAMPLE_DEFAULTS[policyKey];

  return {
    paperQuedanNo: idKey ? `QDN-2026-${idKey.padStart(4, "0")}` : "QDN-2026-PENDING",
    warehouseLienPhp: "0",
  };
}
