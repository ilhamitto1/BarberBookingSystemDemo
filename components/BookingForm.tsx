"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { BookingDateCalendar } from "@/components/BookingDateCalendar";
import { Card } from "@/components/ui/Card";
import { Button, buttonClass } from "@/components/ui/Button";
import { BARBER_STORAGE_EVENT } from "@/lib/barber-settings/keys";
import {
  formatAzn,
  getServiceById,
  getServices,
  getWorkingHours,
  isDayClosed,
} from "@/lib/barber-settings/store";
import { BOOKING_MAX_ADVANCE_DAYS } from "@/lib/bookings/bookingWindow";
import { createBooking, listBookings } from "@/lib/bookings/repository";
import {
  getAvailableSlotsForDate,
  isDayFullForService,
  SLOT_STEP_MINUTES,
} from "@/lib/bookings/slots";
import type { Booking } from "@/lib/bookings/types";
import { DayClosedError, SlotUnavailableError } from "@/lib/bookings/types";
import { isValidPhone } from "@/lib/bookings/validation";
import { formatDateLong, formatTimeAz, toISODateLocal } from "@/lib/formatDisplay";

type FieldErrors = Partial<
  Record<"service" | "date" | "time" | "name" | "phone" | "note", string>
>;

export function BookingForm() {
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [successBooking, setSuccessBooking] = useState<Booking | null>(null);
  const [slotTick, setSlotTick] = useState(0);

  const minDate = useMemo(() => toISODateLocal(new Date()), []);
  const maxDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + BOOKING_MAX_ADVANCE_DAYS);
    return toISODateLocal(d);
  }, []);

  const hoursRangeLabel = useMemo(() => {
    void slotTick;
    const h = getWorkingHours();
    return `${formatTimeAz(h.dayStart)}–${formatTimeAz(h.dayEnd)}`;
  }, [slotTick]);

  useEffect(() => {
    const fn = () => setSlotTick((x) => x + 1);
    window.addEventListener(BARBER_STORAGE_EVENT, fn);
    return () => window.removeEventListener(BARBER_STORAGE_EVENT, fn);
  }, []);

  const slots = useMemo(() => {
    void slotTick;
    if (!date || !service) return [];
    return getAvailableSlotsForDate(date, service, listBookings());
  }, [date, service, slotTick]);

  const svcDetail = useMemo(
    () => (service ? getServiceById(service) : undefined),
    [service],
  );

  const showTimeSection = Boolean(service && date);

  function validate(): boolean {
    const next: FieldErrors = {};
    if (!service) next.service = "Xidmət seçilməlidir.";
    if (!date) next.date = "Tarix seçilməlidir.";
    else if (date < minDate || date > maxDate) {
      next.date = `Tarix yalnız bu gündən ${BOOKING_MAX_ADVANCE_DAYS} günə qədər ola bilər.`;
    } else if (isDayClosed(date)) next.date = "Bu gün rezerv üçün bağlıdır.";
    if (!time) next.time = "Saat seçilməlidir.";
    else if (!slots.includes(time))
      next.time = "Bu vaxt artıq mövcud deyil və ya doludur.";
    if (!name.trim()) next.name = "Ad daxil edilməlidir.";
    if (!phone.trim()) next.phone = "Telefon nömrəsi daxil edilməlidir.";
    else if (!isValidPhone(phone))
      next.phone = "Düzgün telefon nömrəsi daxil edin (ən azı 9 rəqəm).";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    if (!validate()) return;
    setSubmitting(true);
    try {
      const booking = createBooking({
        name,
        phone,
        service,
        date,
        time,
        note,
      });
      setSuccessBooking(booking);
      setService("");
      setDate("");
      setTime("");
      setName("");
      setPhone("");
      setNote("");
      setErrors({});
    } catch (err) {
      if (err instanceof SlotUnavailableError) {
        setFormError(err.message);
      } else if (err instanceof DayClosedError) {
        setFormError(err.message);
      } else {
        setFormError("Xəta baş verdi. Bir az sonra yenidən cəhd edin.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (successBooking) {
    return (
      <Card className="max-w-lg border-emerald-900/40 bg-emerald-950/20">
        <p className="text-lg font-medium leading-relaxed text-emerald-100">
          Rezervasiyanız qəbul edildi. Ödəniş salonda ediləcək.
        </p>
        <h2 className="mt-4 font-[family-name:var(--font-display)] text-xl font-semibold text-stone-100">
          Təfərrüatlar
        </h2>
        <dl className="mt-4 space-y-3 text-sm">
          <div className="flex justify-between gap-4 border-b border-stone-800/80 py-2">
            <dt className="text-stone-500">Xidmət</dt>
            <dd className="text-right font-medium text-stone-200">
              {successBooking.service_name}
            </dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-stone-800/80 py-2">
            <dt className="text-stone-500">Müddət / qiymət</dt>
            <dd className="text-right text-stone-200">
              {successBooking.duration_minutes} dəq ·{" "}
              {formatAzn(successBooking.price_azn)}
            </dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-stone-800/80 py-2">
            <dt className="text-stone-500">Tarix və saat</dt>
            <dd className="text-right text-stone-200">
              {formatDateLong(successBooking.date)}
              <br />
              <span className="text-amber-500/90">
                {formatTimeAz(successBooking.time)}
              </span>
            </dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-stone-800/80 py-2">
            <dt className="text-stone-500">Ad</dt>
            <dd className="text-right text-stone-200">{successBooking.name}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-stone-800/80 py-2">
            <dt className="text-stone-500">Telefon</dt>
            <dd className="text-right text-stone-200">{successBooking.phone}</dd>
          </div>
          {successBooking.note ? (
            <div className="flex justify-between gap-4 border-b border-stone-800/80 py-2">
              <dt className="text-stone-500">Qeyd</dt>
              <dd className="max-w-[60%] text-right text-stone-200">
                {successBooking.note}
              </dd>
            </div>
          ) : null}
          <div className="flex justify-between gap-4 pt-2">
            <dt className="text-stone-500">Status</dt>
            <dd className="text-sm text-amber-200">Yeni</dd>
          </div>
        </dl>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button
            type="button"
            className="flex-1"
            onClick={() => setSuccessBooking(null)}
          >
            Yeni rezerv
          </Button>
          <Link
            href="/"
            className={buttonClass("secondary", "md", "flex-1 text-center")}
          >
            Ana səhifə
          </Link>
        </div>
      </Card>
    );
  }

  return (
    <Card className="max-w-xl">
      <form onSubmit={onSubmit} className="space-y-8" noValidate>
        <div>
          <label htmlFor="service" className="block text-sm font-medium text-stone-300">
            Xidmət <span className="text-rose-400">*</span>
          </label>
          <select
            id="service"
            value={service}
            onChange={(e) => {
              const v = e.target.value;
              setService(v);
              setTime("");
              if (!v) setDate("");
            }}
            className="mt-2 w-full rounded-xl border border-stone-700 bg-stone-950/80 px-4 py-3 text-stone-100 outline-none transition focus:border-amber-600/60 focus:ring-2 focus:ring-amber-600/30"
          >
            <option value="">Xidmət seçin</option>
            {getServices().map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} — {formatAzn(s.priceAzn)} ({s.durationMinutes} dəq)
              </option>
            ))}
          </select>
          {svcDetail ? (
            <p className="mt-2 text-sm text-stone-500">{svcDetail.description}</p>
          ) : null}
          {errors.service && (
            <p className="mt-1.5 text-sm text-rose-400" role="alert">
              {errors.service}
            </p>
          )}
        </div>

        <div>
          <span className="block text-sm font-medium text-stone-300">
            Tarix <span className="text-rose-400">*</span>
          </span>
          <p className="mt-1 text-xs text-stone-500">
            Təqvimdə günə toxunun; sonra saat seçimi açılacaq.
          </p>
          <div className="mt-3">
            <BookingDateCalendar
              key={`${service}_${date ? "1" : "0"}`}
              value={date}
              onChange={(iso) => {
                setDate(iso);
                setTime("");
              }}
              minDate={minDate}
              maxDate={maxDate}
              serviceSelected={Boolean(service)}
            />
          </div>
          {date && service ? (
            <p className="mt-3 text-sm text-amber-500/90">
              Seçildi:{" "}
              <span className="font-medium text-stone-200">
                {formatDateLong(date)}
              </span>
            </p>
          ) : null}
          {date && service && isDayFullForService(date, service, listBookings()) ? (
            <p
              className="mt-2 rounded-xl border border-rose-500/25 bg-rose-950/30 px-3 py-2 text-sm text-rose-100"
              role="status"
            >
              Bu gün <strong className="text-rose-50">tam doludur</strong> — seçdiyiniz
              xidmət üçün {hoursRangeLabel} aralığında boş başlanğıc vaxt qalmayıb. Başqa gün
              seçin.
            </p>
          ) : null}
          {errors.date && (
            <p className="mt-1.5 text-sm text-rose-400" role="alert">
              {errors.date}
            </p>
          )}
        </div>

        {showTimeSection ? (
          <div className="rounded-2xl border border-stone-800/80 bg-stone-900/30 p-4 sm:p-5">
            <span className="block text-sm font-medium text-stone-300">
              Saat <span className="text-rose-400">*</span>
            </span>
            <p className="mt-1 text-xs text-stone-500">
              Boş vaxtlardan birini seçin.
            </p>
            {slots.length === 0 ? (
              <p className="mt-4 rounded-xl border border-stone-700 bg-stone-900/50 px-4 py-3 text-sm text-stone-300">
                {isDayClosed(date)
                  ? "Bu gün bağlıdır."
                  : isDayFullForService(date, service, listBookings())
                    ? `Bu gün tam doludur — seçdiyiniz xidmət üçün uyğun vaxt qalmayıb (${SLOT_STEP_MINUTES} dəq addımlar, ${hoursRangeLabel}, mövcud rezervlər nəzərə alınır).`
                    : "Bu tarix üçün boş vaxt tapılmadı."}
              </p>
            ) : (
              <div
                className="mt-4 flex flex-wrap gap-2"
                role="group"
                aria-label="Mövcud saatlar"
              >
                {slots.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTime(t)}
                    className={[
                      "min-w-[4.25rem] rounded-xl border px-3 py-2.5 text-sm font-semibold transition",
                      time === t
                        ? "border-amber-500 bg-amber-600 text-stone-950 shadow-md shadow-amber-900/25"
                        : "border-stone-700 bg-stone-900/60 text-stone-200 hover:border-amber-600/50 hover:bg-stone-800",
                    ].join(" ")}
                  >
                    {formatTimeAz(t)}
                  </button>
                ))}
              </div>
            )}
            {errors.time && (
              <p className="mt-2 text-sm text-rose-400" role="alert">
                {errors.time}
              </p>
            )}
          </div>
        ) : null}

        <div>
          <label htmlFor="name" className="block text-sm font-medium text-stone-300">
            Ad, soyad <span className="text-rose-400">*</span>
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-2 w-full rounded-xl border border-stone-700 bg-stone-950/80 px-4 py-3 text-stone-100 outline-none placeholder:text-stone-600 focus:border-amber-600/60 focus:ring-2 focus:ring-amber-600/30"
            placeholder="Adınızı yazın"
          />
          {errors.name && (
            <p className="mt-1.5 text-sm text-rose-400" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-stone-300">
            Telefon <span className="text-rose-400">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-2 w-full rounded-xl border border-stone-700 bg-stone-950/80 px-4 py-3 text-stone-100 outline-none placeholder:text-stone-600 focus:border-amber-600/60 focus:ring-2 focus:ring-amber-600/30"
            placeholder="+994 XX XXX XX XX"
          />
          {errors.phone && (
            <p className="mt-1.5 text-sm text-rose-400" role="alert">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="note" className="block text-sm font-medium text-stone-300">
            Qeyd <span className="text-stone-500">(istəyə bağlı)</span>
          </label>
          <textarea
            id="note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            className="mt-2 w-full rounded-xl border border-stone-700 bg-stone-950/80 px-4 py-3 text-stone-100 outline-none placeholder:text-stone-600 focus:border-amber-600/60 focus:ring-2 focus:ring-amber-600/30"
            placeholder="Xüsusi istək və ya qeyd"
          />
          {errors.note && (
            <p className="mt-1.5 text-sm text-rose-400" role="alert">
              {errors.note}
            </p>
          )}
        </div>

        {formError && (
          <p
            className="rounded-xl border border-rose-500/30 bg-rose-950/40 px-4 py-3 text-sm text-rose-200"
            role="alert"
          >
            {formError}
          </p>
        )}

        <Button type="submit" size="lg" className="w-full" disabled={submitting}>
          {submitting ? "Göndərilir…" : "Rezervasiya təsdiqlə"}
        </Button>
      </form>
    </Card>
  );
}
