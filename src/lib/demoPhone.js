// Demo simulator session phone — never written to real clinic records.
export const DEMO_PHONE = "966550000001";

export function normalizeDemoPhone(raw) {
  let d = String(raw || "").replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (!d.startsWith("966")) {
    if (d.startsWith("0")) d = `966${d.slice(1)}`;
    else if (d.length === 9 && d.startsWith("5")) d = `966${d}`;
  }
  return d;
}

export function isDemoPhone(raw) {
  return normalizeDemoPhone(raw) === DEMO_PHONE;
}