export const SERVICES_STORAGE_KEY = "barber_services_v1";
export const HOURS_STORAGE_KEY = "barber_hours_v1";
export const CLOSED_DAYS_STORAGE_KEY = "barber_closed_days_v1";
export const ADMIN_SESSION_KEY = "barber_admin_session_v1";

/** Same-tab + cross-tab notify after localStorage writes */
export const BARBER_STORAGE_EVENT = "barber-storage";

export function notifyBarberStorage(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(BARBER_STORAGE_EVENT));
}
