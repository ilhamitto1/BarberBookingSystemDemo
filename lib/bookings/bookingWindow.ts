import { toISODateLocal } from "@/lib/formatDisplay";

/** Bu gündən ən çox neçə gün irəli rezerv mümkündür (uzaq illər seçilməsin) */
export const BOOKING_MAX_ADVANCE_DAYS = 90;

export function isDateInBookingWindow(isoDate: string): boolean {
  const min = toISODateLocal(new Date());
  const end = new Date();
  end.setDate(end.getDate() + BOOKING_MAX_ADVANCE_DAYS);
  const max = toISODateLocal(end);
  return isoDate >= min && isoDate <= max;
}
