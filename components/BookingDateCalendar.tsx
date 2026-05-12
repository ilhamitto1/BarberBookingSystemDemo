"use client";

import { useMemo, useState } from "react";
import { isDayClosed } from "@/lib/barber-settings/store";
import { BOOKING_MAX_ADVANCE_DAYS } from "@/lib/bookings/bookingWindow";
import { toISODateLocal } from "@/lib/formatDisplay";

const WEEKDAY_LABELS = ["Be", "Ça", "Ç", "Ca", "C", "Ş", "B"] as const;

type Props = {
  value: string;
  onChange: (isoDate: string) => void;
  minDate: string;
  maxDate: string;
  serviceSelected: boolean;
};

function parseIso(iso: string): { y: number; m: number; d: number } {
  const [y, m, d] = iso.split("-").map(Number);
  return { y: y ?? 1970, m: (m ?? 1) - 1, d: d ?? 1 };
}

function daysInMonth(year: number, monthIndex: number): number {
  return new Date(year, monthIndex + 1, 0).getDate();
}

function mondayBasedWeekday(date: Date): number {
  const sun0 = date.getDay();
  return sun0 === 0 ? 6 : sun0 - 1;
}

type YM = { y: number; m: number };

export function BookingDateCalendar({
  value,
  onChange,
  minDate,
  maxDate,
  serviceSelected,
}: Props) {
  const todayIso = useMemo(() => toISODateLocal(new Date()), []);
  const anchor = value || todayIso;
  const { y: iy, m: im } = parseIso(anchor);
  const [ym, setYm] = useState<YM>({ y: iy, m: im });

  const { y: viewYear, m: viewMonth } = ym;

  const monthTitle = useMemo(() => {
    const d = new Date(viewYear, viewMonth, 1);
    return d.toLocaleDateString("az-AZ", { month: "long", year: "numeric" });
  }, [viewYear, viewMonth]);

  const weeks = useMemo(() => {
    const first = new Date(viewYear, viewMonth, 1);
    const lead = mondayBasedWeekday(first);
    const dim = daysInMonth(viewYear, viewMonth);
    const cells: ({ day: number; iso: string } | null)[] = [];
    for (let i = 0; i < lead; i++) cells.push(null);
    for (let day = 1; day <= dim; day++) {
      const iso = toISODateLocal(new Date(viewYear, viewMonth, day));
      cells.push({ day, iso });
    }
    while (cells.length % 7 !== 0) cells.push(null);
    const rows: (typeof cells)[] = [];
    for (let i = 0; i < cells.length; i += 7) {
      rows.push(cells.slice(i, i + 7));
    }
    return rows;
  }, [viewYear, viewMonth]);

  function isSelectable(iso: string): boolean {
    if (!serviceSelected) return false;
    if (iso < minDate || iso > maxDate) return false;
    if (isDayClosed(iso)) return false;
    return true;
  }

  function goPrevMonth() {
    setYm(({ y, m }) => (m === 0 ? { y: y - 1, m: 11 } : { y, m: m - 1 }));
  }

  function goNextMonth() {
    setYm(({ y, m }) => (m === 11 ? { y: y + 1, m: 0 } : { y, m: m + 1 }));
  }

  const minP = parseIso(minDate);
  const maxP = parseIso(maxDate);
  const firstCurrent = new Date(viewYear, viewMonth, 1);
  const firstMin = new Date(minP.y, minP.m, 1);
  const prevMonthTooEarly = firstCurrent.getTime() <= firstMin.getTime();

  const firstNextMonth = new Date(viewYear, viewMonth + 1, 1);
  const maxLast = new Date(maxP.y, maxP.m, maxP.d);
  const nextMonthTooFar = firstNextMonth.getTime() > maxLast.getTime();

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-amber-900/35 bg-gradient-to-b from-stone-900/95 to-stone-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_20px_50px_rgba(0,0,0,0.45)] ${
        !serviceSelected ? "pointer-events-none opacity-55" : ""
      }`}
    >
      <div
        className="pointer-events-none absolute left-0 top-0 flex h-full w-3 flex-col items-center gap-1.5 border-r border-stone-800/80 bg-stone-950/80 py-3"
        aria-hidden
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-stone-600 ring-1 ring-stone-700"
          />
        ))}
      </div>

      <div className="pl-5 pr-3 pb-4 pt-4 sm:pl-6 sm:pr-4 sm:pt-5">
        <div className="flex items-center justify-between gap-2 border-b border-stone-800/80 pb-3">
          <button
            type="button"
            onClick={goPrevMonth}
            disabled={prevMonthTooEarly}
            className="rounded-lg px-2 py-1.5 text-stone-400 transition hover:bg-stone-800 hover:text-stone-100 disabled:cursor-not-allowed disabled:opacity-30"
            aria-label="Əvvəlki ay"
          >
            ‹
          </button>
          <p className="min-w-0 flex-1 text-center font-[family-name:var(--font-display)] text-base font-semibold capitalize tracking-tight text-amber-500/95 sm:text-lg">
            {monthTitle}
          </p>
          <button
            type="button"
            onClick={goNextMonth}
            disabled={nextMonthTooFar}
            className="rounded-lg px-2 py-1.5 text-stone-400 transition hover:bg-stone-800 hover:text-stone-100 disabled:cursor-not-allowed disabled:opacity-30"
            aria-label="Növbəti ay"
          >
            ›
          </button>
        </div>

        {!serviceSelected ? (
          <p className="mt-3 text-center text-xs text-amber-200/90">
            Təqvimdən gün seçmək üçün əvvəlcə xidmət seçin.
          </p>
        ) : (
          <p className="mt-3 text-center text-xs text-stone-500">
            Yalnız bu gündən {BOOKING_MAX_ADVANCE_DAYS} gün irəli tarixlər seçilə bilər.
          </p>
        )}

        <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[10px] font-semibold uppercase tracking-wider text-stone-500 sm:text-xs">
          {WEEKDAY_LABELS.map((w, i) => (
            <div key={i} className="py-1">
              {w}
            </div>
          ))}
        </div>

        <div className="mt-1 space-y-1">
          {weeks.map((row, wi) => (
            <div key={wi} className="grid grid-cols-7 gap-1">
              {row.map((cell, ci) => {
                if (!cell) {
                  return (
                    <div
                      key={`e-${wi}-${ci}`}
                      className="aspect-square min-h-[2.25rem] sm:min-h-[2.75rem]"
                    />
                  );
                }
                const { day, iso } = cell;
                const selectable = isSelectable(iso);
                const selected = value === iso;
                const isToday = iso === todayIso;

                return (
                  <button
                    key={iso}
                    type="button"
                    disabled={!selectable}
                    onClick={() => {
                      if (selectable) onChange(iso);
                    }}
                    className={[
                      "flex aspect-square min-h-[2.25rem] flex-col items-center justify-center rounded-xl text-sm font-medium transition sm:min-h-[2.75rem] sm:text-base",
                      selected
                        ? "bg-amber-600 text-stone-950 shadow-lg shadow-amber-900/30 ring-2 ring-amber-400/50"
                        : selectable
                          ? "bg-stone-800/60 text-stone-100 hover:bg-stone-700 hover:ring-1 hover:ring-amber-600/40"
                          : "cursor-not-allowed bg-stone-900/40 text-stone-600 line-through decoration-stone-600",
                      isToday && !selected
                        ? "ring-1 ring-amber-600/40 ring-offset-2 ring-offset-stone-950"
                        : "",
                    ].join(" ")}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
