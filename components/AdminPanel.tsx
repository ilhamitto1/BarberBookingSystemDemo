"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/Badge";
import { AdminSettingsPanel } from "@/components/AdminSettingsPanel";
import { BARBER_STORAGE_EVENT } from "@/lib/barber-settings/keys";
import { formatAzn } from "@/lib/barber-settings/store";
import {
  BOOKINGS_STORAGE_KEY,
  deleteBooking,
  listBookings,
  updateBookingStatus,
} from "@/lib/bookings/repository";
import type { Booking, BookingStatus } from "@/lib/bookings/types";
import { formatDateLong, formatTimeAz, toISODateLocal } from "@/lib/formatDisplay";

type Tab = "bookings" | "settings";

export function AdminPanel() {
  const [tab, setTab] = useState<Tab>("bookings");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filterDate, setFilterDate] = useState("");
  const today = useMemo(() => toISODateLocal(new Date()), []);

  const refresh = useCallback(() => {
    setBookings(listBookings());
  }, []);

  useEffect(() => {
    function onStorage(e: StorageEvent) {
      if (e.key === BOOKINGS_STORAGE_KEY) refresh();
    }
    function onBarber() {
      refresh();
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional one-time sync
    refresh();
    window.addEventListener("storage", onStorage);
    window.addEventListener(BARBER_STORAGE_EVENT, onBarber);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(BARBER_STORAGE_EVENT, onBarber);
    };
  }, [refresh]);

  const filtered = useMemo(() => {
    if (!filterDate) return bookings;
    return bookings.filter((b) => b.date === filterDate);
  }, [bookings, filterDate]);

  const todayBookings = useMemo(
    () => bookings.filter((b) => b.date === today),
    [bookings, today],
  );

  const total = bookings.length;

  function onStatusChange(id: string, status: BookingStatus) {
    updateBookingStatus(id, status);
    refresh();
  }

  function onDelete(id: string) {
    if (!window.confirm("Bu rezervi silmək istədiyinizə əminsiniz?")) return;
    deleteBooking(id);
    refresh();
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2 rounded-2xl border border-stone-800/80 bg-stone-900/40 p-1">
        <button
          type="button"
          onClick={() => setTab("bookings")}
          className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-semibold transition sm:flex-none ${
            tab === "bookings"
              ? "bg-amber-600 text-stone-950"
              : "text-stone-400 hover:text-stone-200"
          }`}
        >
          Rezervasiyalar
        </button>
        <button
          type="button"
          onClick={() => setTab("settings")}
          className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-semibold transition sm:flex-none ${
            tab === "settings"
              ? "bg-amber-600 text-stone-950"
              : "text-stone-400 hover:text-stone-200"
          }`}
        >
          Parametrlər
        </button>
      </div>

      {tab === "settings" ? (
        <AdminSettingsPanel />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="border-amber-900/20 bg-gradient-to-br from-amber-950/30 to-stone-900/40">
              <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                Ümumi rezerv
              </p>
              <p className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold text-stone-100">
                {total}
              </p>
            </Card>
            <Card>
              <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                Bu gün
              </p>
              <p className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold text-amber-500">
                {todayBookings.length}
              </p>
              <p className="mt-1 text-xs text-stone-500">{formatDateLong(today)}</p>
            </Card>
            <Card>
              <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                Tarixə görə süzgəc
              </p>
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="mt-3 w-full rounded-xl border border-stone-700 bg-stone-950/80 px-3 py-2 text-sm text-stone-100 outline-none focus:border-amber-600/60 focus:ring-2 focus:ring-amber-600/30"
              />
              {filterDate && (
                <button
                  type="button"
                  onClick={() => setFilterDate("")}
                  className="mt-2 text-xs font-medium text-amber-500 hover:text-amber-400"
                >
                  Süzgəci təmizlə
                </button>
              )}
            </Card>
          </div>

          {todayBookings.length > 0 && (
            <Card>
              <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-stone-100">
                Bu günün rezervləri
              </h2>
              <ul className="mt-4 divide-y divide-stone-800/80">
                {todayBookings.map((b) => (
                  <li
                    key={b.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0"
                  >
                    <div>
                      <p className="font-medium text-stone-200">{b.name}</p>
                      <p className="text-sm text-stone-500">
                        {formatTimeAz(b.time)} · {b.service_name}
                      </p>
                    </div>
                    <StatusBadge status={b.status} />
                  </li>
                ))}
              </ul>
            </Card>
          )}

          <Card className="overflow-hidden p-0 sm:p-0">
            <div className="border-b border-stone-800/80 px-4 py-4 sm:px-6">
              <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-stone-100">
                Bütün rezervasiyalar
              </h2>
              <p className="mt-1 text-sm text-stone-500">
                {filterDate
                  ? `Seçilmiş tarix: ${filtered.length} rezerv`
                  : "Bütün saxlanılmış rezervlər göstərilir"}
              </p>
            </div>

            {bookings.length === 0 ? (
              <div className="px-4 py-16 text-center sm:px-6">
                <p className="font-[family-name:var(--font-display)] text-xl text-stone-300">
                  Hələ rezerv yoxdur
                </p>
                <p className="mx-auto mt-2 max-w-md text-sm text-stone-500">
                  Müştərilər{" "}
                  <a href="/book" className="text-amber-500 hover:text-amber-400">
                    rezerv səhifəsindən
                  </a>{" "}
                  müraciət etdikdə burada görünəcək.
                </p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="px-4 py-16 text-center sm:px-6">
                <p className="font-[family-name:var(--font-display)] text-xl text-stone-300">
                  Bu tarixdə rezerv yoxdur
                </p>
                <button
                  type="button"
                  onClick={() => setFilterDate("")}
                  className="mt-6 text-sm font-semibold text-amber-500 hover:text-amber-400"
                >
                  Süzgəci təmizlə
                </button>
              </div>
            ) : (
              <>
                <div className="hidden overflow-x-auto lg:block">
                  <table className="w-full min-w-[1100px] text-left text-sm">
                    <thead className="bg-stone-900/80 text-xs uppercase tracking-wider text-stone-500">
                      <tr>
                        <th className="px-4 py-3 font-medium">Müştəri</th>
                        <th className="px-4 py-3 font-medium">Telefon</th>
                        <th className="px-4 py-3 font-medium">Xidmət</th>
                        <th className="px-4 py-3 font-medium">Müddət</th>
                        <th className="px-4 py-3 font-medium">Qiymət</th>
                        <th className="px-4 py-3 font-medium">Tarix</th>
                        <th className="px-4 py-3 font-medium">Saat</th>
                        <th className="px-4 py-3 font-medium">Qeyd</th>
                        <th className="px-4 py-3 font-medium">Status</th>
                        <th className="px-4 py-3 font-medium">Əməliyyat</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-800/80">
                      {filtered.map((b) => (
                        <tr key={b.id} className="hover:bg-stone-800/30">
                          <td className="px-4 py-4 font-medium text-stone-200">
                            {b.name}
                          </td>
                          <td className="px-4 py-4 text-stone-400">{b.phone}</td>
                          <td className="px-4 py-4 text-stone-300">
                            {b.service_name}
                          </td>
                          <td className="px-4 py-4 text-stone-400 whitespace-nowrap">
                            {b.duration_minutes} dəq
                          </td>
                          <td className="px-4 py-4 text-amber-500/90 whitespace-nowrap">
                            {formatAzn(b.price_azn)}
                          </td>
                          <td className="px-4 py-4 text-stone-400 whitespace-nowrap">
                            {b.date}
                          </td>
                          <td className="px-4 py-4 text-stone-400 whitespace-nowrap">
                            {formatTimeAz(b.time)}
                          </td>
                          <td className="max-w-[140px] truncate px-4 py-4 text-xs text-stone-500" title={b.note}>
                            {b.note || "—"}
                          </td>
                          <td className="px-4 py-4">
                            <StatusBadge status={b.status} />
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex flex-col gap-2">
                              <select
                                aria-label={`Status ${b.name}`}
                                value={b.status}
                                onChange={(e) =>
                                  onStatusChange(b.id, e.target.value as BookingStatus)
                                }
                                className="rounded-lg border border-stone-700 bg-stone-950 px-2 py-1.5 text-xs text-stone-200 outline-none focus:border-amber-600/60"
                              >
                                <option value="new">Yeni</option>
                                <option value="confirmed">Təsdiqləndi</option>
                                <option value="completed">Tamamlandı</option>
                                <option value="cancelled">Ləğv edildi</option>
                              </select>
                              <button
                                type="button"
                                onClick={() => onDelete(b.id)}
                                className="text-left text-xs font-medium text-rose-400 hover:text-rose-300"
                              >
                                Sil
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <ul className="divide-y divide-stone-800/80 lg:hidden">
                  {filtered.map((b) => (
                    <li key={b.id} className="space-y-3 px-4 py-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-stone-100">{b.name}</p>
                          <p className="text-sm text-stone-500">
                            {b.date} · {formatTimeAz(b.time)}
                          </p>
                        </div>
                        <StatusBadge status={b.status} />
                      </div>
                      <p className="text-sm text-stone-300">{b.service_name}</p>
                      <p className="text-sm text-stone-400">{b.phone}</p>
                      <p className="text-sm text-stone-400">
                        {b.duration_minutes} dəq · {formatAzn(b.price_azn)}
                      </p>
                      {b.note ? (
                        <p className="rounded-lg bg-stone-900/60 px-3 py-2 text-xs text-stone-400">
                          {b.note}
                        </p>
                      ) : null}
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <select
                          aria-label={`Status ${b.name}`}
                          value={b.status}
                          onChange={(e) =>
                            onStatusChange(b.id, e.target.value as BookingStatus)
                          }
                          className="min-w-0 flex-1 rounded-lg border border-stone-700 bg-stone-950 px-3 py-2 text-sm text-stone-200 outline-none focus:border-amber-600/60"
                        >
                          <option value="new">Yeni</option>
                          <option value="confirmed">Təsdiqləndi</option>
                          <option value="completed">Tamamlandı</option>
                          <option value="cancelled">Ləğv edildi</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => onDelete(b.id)}
                          className="rounded-lg border border-rose-500/30 px-3 py-2 text-sm font-medium text-rose-300 hover:bg-rose-950/40"
                        >
                          Sil
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </Card>
        </>
      )}
    </div>
  );
}
