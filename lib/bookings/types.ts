/** Supabase `bookings` cədvəlinə uyğun struktur (sonradan sinxron) */
export type BookingStatus = "new" | "confirmed" | "completed" | "cancelled";

export type Booking = {
  id: string;
  name: string;
  phone: string;
  service: string;
  /** Rezerv anında xidmətin adı (xidmət redaktə olunarsa saxlanılır) */
  service_name: string;
  duration_minutes: number;
  price_azn: number;
  date: string;
  time: string;
  note: string;
  status: BookingStatus;
  created_at: string;
};

export type CreateBookingInput = {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  note?: string;
};

export class SlotUnavailableError extends Error {
  constructor(
    message = "Bu vaxt artıq tutulub və ya digər rezervlə üst-üstə düşür.",
  ) {
    super(message);
    this.name = "SlotUnavailableError";
  }
}

export class DayClosedError extends Error {
  constructor() {
    super("Bu gün rezerv üçün bağlıdır.");
    this.name = "DayClosedError";
  }
}
