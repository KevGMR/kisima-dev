// TODO: replace with a daily-updated source (e.g. fetched from an API or CMS)
export const fxRates = {
  // KES per 1 unit of foreign currency
  GBP: { kesPerUnit: 160, date: "2026-11-27" },
  USD: { kesPerUnit: 129, date: "2026-11-27" },
  EUR: { kesPerUnit: 138, date: "2026-11-27" },
};

export function getFx(currency: string) {
  if (currency === "KES") return null;
  const r = fxRates[currency as keyof typeof fxRates];
  return r ? { kesPerUnit: r.kesPerUnit, date: r.date } : null;
}