import {
  getServiceById,
  getWorkingHours,
  isDayClosed,
} from "@/lib/barber-settings/store";
import type { Booking } from "./types";
import { overlapsExistingBookings } from "./overlap";
import { minutesToTime, timeToMinutes } from "./time";

/** Slot addımı: 10:00–20:00 arası 30 dəqiqəlik başlanğıclar (məs. 10:00, 10:30, …) */
export const SLOT_STEP_MINUTES = 30;

export function getAllCandidateStarts(
  serviceDurationMinutes: number,
): string[] {
  const { dayStart, dayEnd } = getWorkingHours();
  const open = timeToMinutes(dayStart);
  const close = timeToMinutes(dayEnd);
  const lastStart = close - serviceDurationMinutes;
  if (lastStart < open) return [];

  const out: string[] = [];
  for (let t = open; t <= lastStart; t += SLOT_STEP_MINUTES) {
    out.push(minutesToTime(t));
  }
  return out;
}

/**
 * Müştəri üçün mövcud başlanğıc vaxtları (YYYY-MM-DD, xidmət id).
 * Bağlı günlərdə boş siyahı.
 */
export function getAvailableSlotsForDate(
  date: string,
  serviceId: string,
  bookings: Booking[],
): string[] {
  if (!date || !serviceId) return [];
  if (isDayClosed(date)) return [];

  const svc = getServiceById(serviceId);
  if (!svc) return [];

  const candidates = getAllCandidateStarts(svc.durationMinutes);
  return candidates.filter(
    (hm) =>
      !overlapsExistingBookings(date, hm, svc.durationMinutes, bookings),
  );
}

/** Bağlı deyil, amma bu xidmət üçün heç bir başlanğıc vaxt qalmayıbsa (gün tam doludur). */
export function isDayFullForService(
  date: string,
  serviceId: string,
  bookings: Booking[],
): boolean {
  if (!date || !serviceId) return false;
  if (isDayClosed(date)) return false;
  const svc = getServiceById(serviceId);
  if (!svc) return false;
  const candidates = getAllCandidateStarts(svc.durationMinutes);
  if (candidates.length === 0) return true;
  return getAvailableSlotsForDate(date, serviceId, bookings).length === 0;
}
