// Client-side clinic console session: stores the PIN the user typed per clinic slug.
// The PIN itself is verified server-side against the clinic record on every call.
const KEY = (slug) => `clinic_pin_${slug || "default"}`;

export function clinicPin(slug) {
  try {
    return sessionStorage.getItem(KEY(slug)) || "";
  } catch {
    return "";
  }
}

export function setClinicPin(slug, pin) {
  try {
    sessionStorage.setItem(KEY(slug), String(pin || ""));
  } catch {
    /* storage unavailable */
  }
}

export function clearClinicPin(slug) {
  try {
    sessionStorage.removeItem(KEY(slug));
  } catch {
    /* storage unavailable */
  }
}

export function isClinicUnlocked(slug) {
  return Boolean(clinicPin(slug));
}