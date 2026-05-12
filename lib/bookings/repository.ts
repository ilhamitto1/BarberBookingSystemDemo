/**
 * MVP: rezervasiyalar `localStorage`-da. Supabase üçün `repository.supabase.ts`-ə baxın.
 */
import { notifyBarberStorage } from "@/lib/barber-settings/keys";
import { getServiceById, isDayClosed } from "@/lib/barber-settings/store";
import { isDateInBookingWindow } from "@/lib/bookings/bookingWindow";
import { overlapsExistingBookings } from "./overlap";
import {
  type Booking,
  type BookingStatus,
  type CreateBookingInput,
  DayClosedError,
  SlotUnavailableError,
} from "./types";

export const BOOKINGS_STORAGE_KEY = "barber_bookings_v2";
const LEGACY_BOOKINGS_KEY = "barber_bookings_v1";

function getStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  return window.localStorage;
}

const LEGACY_SERVICE_MAP: Record<string, string> = {
  haircut: "sac-kesimi",
  "beard-trim": "saqqal-duzelmesi",
  "haircut-beard": "sac-saqqal",
  "premium-package": "sac-saqqal",
};

const OLD_STATUS_MAP: Record<string, BookingStatus> = {
  pending: "new",
  confirmed: "confirmed",
  cancelled: "cancelled",
};

function migrateLegacyRow(raw: Record<string, unknown>): Booking | null {
  const id = String(raw.id ?? "");
  if (!id) return null;

  if (
    typeof raw.duration_minutes === "number" &&
    typeof raw.service_name === "string"
  ) {
    const st = String(raw.status ?? "new");
    const status: BookingStatus = (
      ["new", "confirmed", "completed", "cancelled"].includes(st)
        ? st
        : OLD_STATUS_MAP[st] ?? "new"
    ) as BookingStatus;
    return {
      id: String(raw.id),
      name: String(raw.name ?? ""),
      phone: String(raw.phone ?? ""),
      service: String(raw.service ?? ""),
      service_name: String(raw.service_name),
      duration_minutes: Number(raw.duration_minutes),
      price_azn: Number(raw.price_azn ?? 0),
      date: String(raw.date ?? ""),
      time: String(raw.time ?? ""),
      note: typeof raw.note === "string" ? raw.note : "",
      status,
      created_at: String(raw.created_at ?? new Date().toISOString()),
    };
  }

  const oldService = String(raw.service ?? "sac-kesimi");
  const service = LEGACY_SERVICE_MAP[oldService] ?? oldService;
  const svc = getServiceById(service);
  const duration = svc?.durationMinutes ?? 30;
  const price = svc?.priceAzn ?? 15;
  const service_name = svc?.name ?? oldService;

  const oldSt = String(raw.status ?? "new");
  const status: BookingStatus =
    OLD_STATUS_MAP[oldSt] ?? (oldSt as BookingStatus) ?? "new";

  return {
    id,
    name: String(raw.name ?? ""),
    phone: String(raw.phone ?? ""),
    service,
    service_name,
    duration_minutes: duration,
    price_azn: price,
    date: String(raw.date ?? ""),
    time: String(raw.time ?? ""),
    note: typeof raw.note === "string" ? raw.note : "",
    status: ["new", "confirmed", "completed", "cancelled"].includes(status)
      ? status
      : "new",
    created_at: String(raw.created_at ?? new Date().toISOString()),
  };
}

function parseBookings(raw: string | null): Booking[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((x) => migrateLegacyRow(x as Record<string, unknown>))
      .filter((x): x is Booking => x !== null);
  } catch {
    return [];
  }
}

function readRaw(): Booking[] {
  const storage = getStorage();
  if (!storage) return [];

  const raw = storage.getItem(BOOKINGS_STORAGE_KEY);
  if (!raw) {
    const legacy = storage.getItem(LEGACY_BOOKINGS_KEY);
    if (legacy) {
      const migrated = parseBookings(legacy);
      storage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(migrated));
      storage.removeItem(LEGACY_BOOKINGS_KEY);
      notifyBarberStorage();
      return migrated;
    }
  }

  return parseBookings(raw);
}

function writeRaw(bookings: Booking[]): void {
  const storage = getStorage();
  if (!storage) return;
  storage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
  notifyBarberStorage();
}

export function listBookings(): Booking[] {
  return readRaw().sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  );
}

export function createBooking(input: CreateBookingInput): Booking {
  if (!isDateInBookingWindow(input.date)) {
    throw new SlotUnavailableError("Tarix icazə verilən aralıqda deyil.");
  }
  if (isDayClosed(input.date)) {
    throw new DayClosedError();
  }

  const svc = getServiceById(input.service);
  if (!svc) {
    throw new SlotUnavailableError("Xidmət tapılmadı.");
  }

  const existing = readRaw();
  if (
    overlapsExistingBookings(
      input.date,
      input.time,
      svc.durationMinutes,
      existing,
    )
  ) {
    throw new SlotUnavailableError();
  }

  const booking: Booking = {
    id: crypto.randomUUID(),
    name: input.name.trim(),
    phone: input.phone.trim(),
    service: svc.id,
    service_name: svc.name,
    duration_minutes: svc.durationMinutes,
    price_azn: svc.priceAzn,
    date: input.date,
    time: input.time,
    note: (input.note ?? "").trim(),
    status: "new",
    created_at: new Date().toISOString(),
  };

  writeRaw([booking, ...existing]);
  return booking;
}

export function updateBookingStatus(id: string, status: BookingStatus): void {
  const bookings = readRaw();
  const next = bookings.map((b) => (b.id === id ? { ...b, status } : b));
  writeRaw(next);
}

export function deleteBooking(id: string): void {
  writeRaw(readRaw().filter((b) => b.id !== id));
}
