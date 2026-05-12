import type { Booking, BookingStatus } from "./types";
import { intervalsOverlap, timeToMinutes } from "./time";

/** Bu statuslar üçün rezerv vaxtı tutulur (kəsişmə yoxlanılır) */
export const BLOCKING_STATUSES: BookingStatus[] = ["new", "confirmed"];

export function bookingIntervalMinutes(b: Booking): { start: number; end: number } {
  const start = timeToMinutes(b.time);
  const end = start + b.duration_minutes;
  return { start, end };
}

export function overlapsExistingBookings(
  date: string,
  candidateStartHm: string,
  durationMinutes: number,
  bookings: Booking[],
  excludeBookingId?: string,
): boolean {
  const candStart = timeToMinutes(candidateStartHm);
  const candEnd = candStart + durationMinutes;

  return bookings.some((b) => {
    if (b.date !== date) return false;
    if (excludeBookingId && b.id === excludeBookingId) return false;
    if (!BLOCKING_STATUSES.includes(b.status)) return false;
    const { start, end } = bookingIntervalMinutes(b);
    return intervalsOverlap(candStart, candEnd, start, end);
  });
}
