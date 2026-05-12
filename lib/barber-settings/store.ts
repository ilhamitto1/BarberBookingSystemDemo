/**
 * Salon parametrləri — localStorage (MVP). Sonradan Supabase ilə əvəz etmək üçün
 * bütün oxuma/yazma bu modulda toplanır.
 */
import { DEFAULT_SERVICES, DEFAULT_WORKING_HOURS } from "./defaults";
import {
  ADMIN_SESSION_KEY,
  CLOSED_DAYS_STORAGE_KEY,
  HOURS_STORAGE_KEY,
  SERVICES_STORAGE_KEY,
  notifyBarberStorage,
} from "./keys";
import type { SalonService, WorkingHours } from "./types";

function getStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  return window.localStorage;
}

function parseJson<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown): void {
  const s = getStorage();
  if (!s) return;
  s.setItem(key, JSON.stringify(value));
  notifyBarberStorage();
}

export function getServices(): SalonService[] {
  const s = getStorage();
  if (!s) return [...DEFAULT_SERVICES];
  const raw = s.getItem(SERVICES_STORAGE_KEY);
  const parsed = parseJson<SalonService[] | null>(raw, null);
  if (!parsed || !Array.isArray(parsed) || parsed.length === 0) {
    write(SERVICES_STORAGE_KEY, DEFAULT_SERVICES);
    return [...DEFAULT_SERVICES];
  }
  return parsed;
}

export function saveServices(services: SalonService[]): void {
  write(SERVICES_STORAGE_KEY, services);
}

export function getWorkingHours(): WorkingHours {
  const s = getStorage();
  if (!s) return { ...DEFAULT_WORKING_HOURS };
  const raw = s.getItem(HOURS_STORAGE_KEY);
  const parsed = parseJson<WorkingHours | null>(raw, null);
  if (
    !parsed ||
    typeof parsed.dayStart !== "string" ||
    typeof parsed.dayEnd !== "string"
  ) {
    write(HOURS_STORAGE_KEY, DEFAULT_WORKING_HOURS);
    return { ...DEFAULT_WORKING_HOURS };
  }
  return { ...parsed };
}

export function saveWorkingHours(hours: WorkingHours): void {
  const norm = (t: string) => t.trim().slice(0, 5);
  write(HOURS_STORAGE_KEY, {
    dayStart: norm(hours.dayStart),
    dayEnd: norm(hours.dayEnd),
  });
}

export function getClosedDays(): string[] {
  const s = getStorage();
  if (!s) return [];
  const raw = s.getItem(CLOSED_DAYS_STORAGE_KEY);
  const arr = parseJson<string[]>(raw, []);
  if (!Array.isArray(arr)) return [];
  return [...new Set(arr.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)))].sort();
}

export function addClosedDay(isoDate: string): void {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return;
  const next = new Set(getClosedDays());
  next.add(isoDate);
  write(CLOSED_DAYS_STORAGE_KEY, [...next].sort());
}

export function removeClosedDay(isoDate: string): void {
  write(
    CLOSED_DAYS_STORAGE_KEY,
    getClosedDays().filter((d) => d !== isoDate),
  );
}

export function isDayClosed(isoDate: string): boolean {
  return getClosedDays().includes(isoDate);
}

export function getServiceById(id: string): SalonService | undefined {
  return getServices().find((x) => x.id === id);
}

export function formatAzn(price: number): string {
  return `${price} AZN`;
}

/** Sadə admin sessiyası (MVP — real auth üçün Supabase istifadə edin) */
export function isAdminSessionValid(): boolean {
  const s = getStorage();
  if (!s) return false;
  return s.getItem(ADMIN_SESSION_KEY) === "ok";
}

export function setAdminSession(ok: boolean): void {
  const s = getStorage();
  if (!s) return;
  if (ok) s.setItem(ADMIN_SESSION_KEY, "ok");
  else s.removeItem(ADMIN_SESSION_KEY);
  notifyBarberStorage();
}

export const ADMIN_PASSWORD = "1234";
