"use client";

import { useCallback, useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { BARBER_STORAGE_EVENT } from "@/lib/barber-settings/keys";
import type { SalonService, WorkingHours } from "@/lib/barber-settings/types";
import {
  addClosedDay,
  formatAzn,
  getClosedDays,
  getServices,
  getWorkingHours,
  removeClosedDay,
  saveServices,
  saveWorkingHours,
} from "@/lib/barber-settings/store";
import { formatDateLong } from "@/lib/formatDisplay";

export function AdminSettingsPanel() {
  const [services, setServices] = useState<SalonService[]>([]);
  const [hours, setHours] = useState<WorkingHours>({
    dayStart: "10:00",
    dayEnd: "20:00",
  });
  const [closedDays, setClosedDays] = useState<string[]>([]);
  const [closePick, setClosePick] = useState("");
  const [savedHint, setSavedHint] = useState<string | null>(null);

  const reload = useCallback(() => {
    setServices(getServices());
    setHours(getWorkingHours());
    setClosedDays(getClosedDays());
  }, []);

  useEffect(() => {
    const on = () => reload();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage ilkin sinxron
    reload();
    window.addEventListener(BARBER_STORAGE_EVENT, on);
    return () => window.removeEventListener(BARBER_STORAGE_EVENT, on);
  }, [reload]);

  function flash(msg: string) {
    setSavedHint(msg);
    setTimeout(() => setSavedHint(null), 2500);
  }

  function onSaveServices() {
    saveServices(services);
    flash("Xidmətlər yadda saxlanıldı.");
  }

  function onSaveHours() {
    saveWorkingHours(hours);
    flash("İş saatları yeniləndi.");
  }

  function onAddClosed() {
    if (!closePick) return;
    addClosedDay(closePick);
    setClosePick("");
    reload();
    flash("Gün bağlandı.");
  }

  function onRemoveClosed(d: string) {
    removeClosedDay(d);
    reload();
    flash("Gün yenidən açıldı.");
  }

  return (
    <div className="space-y-8">
      {savedHint && (
        <p className="rounded-xl border border-emerald-500/30 bg-emerald-950/30 px-4 py-2 text-sm text-emerald-200">
          {savedHint}
        </p>
      )}

      <Card>
        <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-stone-100">
          İş saatları
        </h2>
        <p className="mt-1 text-sm text-stone-500">
          Müştəri rezervi üçün son bitmə vaxtına qədər xidmət bitməlidir.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-medium uppercase tracking-wider text-stone-500">
              Açılış
            </label>
            <input
              type="time"
              value={hours.dayStart}
              onChange={(e) =>
                setHours((h) => ({ ...h, dayStart: e.target.value }))
              }
              className="mt-2 w-full rounded-xl border border-stone-700 bg-stone-950/80 px-3 py-2 text-stone-100"
            />
          </div>
          <div>
            <label className="text-xs font-medium uppercase tracking-wider text-stone-500">
              Bağlanış
            </label>
            <input
              type="time"
              value={hours.dayEnd}
              onChange={(e) =>
                setHours((h) => ({ ...h, dayEnd: e.target.value }))
              }
              className="mt-2 w-full rounded-xl border border-stone-700 bg-stone-950/80 px-3 py-2 text-stone-100"
            />
          </div>
        </div>
        <Button type="button" className="mt-6" onClick={onSaveHours}>
          İş saatlarını yadda saxla
        </Button>
      </Card>

      <Card>
        <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-stone-100">
          Bağlı günlər
        </h2>
        <p className="mt-1 text-sm text-stone-500">
          Bağlanmış günlərdə müştəri rezerv edə bilməz.
        </p>
        <div className="mt-6 flex flex-wrap items-end gap-3">
          <div>
            <label className="text-xs font-medium uppercase tracking-wider text-stone-500">
              Tarix
            </label>
            <input
              type="date"
              value={closePick}
              onChange={(e) => setClosePick(e.target.value)}
              className="mt-2 block rounded-xl border border-stone-700 bg-stone-950/80 px-3 py-2 text-stone-100"
            />
          </div>
          <Button type="button" variant="secondary" onClick={onAddClosed}>
            Günü bağla
          </Button>
        </div>
        {closedDays.length === 0 ? (
          <p className="mt-6 text-sm text-stone-500">Hələ bağlı gün yoxdur.</p>
        ) : (
          <ul className="mt-6 divide-y divide-stone-800/80 rounded-xl border border-stone-800/80">
            {closedDays.map((d) => (
              <li
                key={d}
                className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
              >
                <span className="text-stone-200">{formatDateLong(d)}</span>
                <button
                  type="button"
                  onClick={() => onRemoveClosed(d)}
                  className="text-sm font-medium text-amber-500 hover:text-amber-400"
                >
                  Günü aç
                </button>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card>
        <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-stone-100">
          Xidmətlər
        </h2>
        <p className="mt-1 text-sm text-stone-500">
          Qiymət (AZN) və müddəti dəyişə bilərsiniz. Adı da redaktə edə bilərsiniz.
        </p>
        <div className="mt-6 space-y-6">
          {services.map((s, idx) => (
            <div
              key={s.id}
              className="rounded-xl border border-stone-800/80 bg-stone-950/40 p-4"
            >
              <p className="text-xs text-stone-500">ID: {s.id}</p>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="text-xs font-medium text-stone-500">Ad</label>
                  <input
                    value={s.name}
                    onChange={(e) => {
                      const v = e.target.value;
                      setServices((prev) =>
                        prev.map((x, i) => (i === idx ? { ...x, name: v } : x)),
                      );
                    }}
                    className="mt-1 w-full rounded-lg border border-stone-700 bg-stone-950 px-3 py-2 text-sm text-stone-100"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-stone-500">
                    Müddət (dəq)
                  </label>
                  <input
                    type="number"
                    min={5}
                    step={5}
                    value={s.durationMinutes}
                    onChange={(e) => {
                      const v = parseInt(e.target.value, 10) || 0;
                      setServices((prev) =>
                        prev.map((x, i) =>
                          i === idx ? { ...x, durationMinutes: v } : x,
                        ),
                      );
                    }}
                    className="mt-1 w-full rounded-lg border border-stone-700 bg-stone-950 px-3 py-2 text-sm text-stone-100"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-stone-500">
                    Qiymət (AZN)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={1}
                    value={s.priceAzn}
                    onChange={(e) => {
                      const v = parseInt(e.target.value, 10) || 0;
                      setServices((prev) =>
                        prev.map((x, i) =>
                          i === idx ? { ...x, priceAzn: v } : x,
                        ),
                      );
                    }}
                    className="mt-1 w-full rounded-lg border border-stone-700 bg-stone-950 px-3 py-2 text-sm text-stone-100"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-medium text-stone-500">
                    Qısa təsvir
                  </label>
                  <textarea
                    value={s.description}
                    onChange={(e) => {
                      const v = e.target.value;
                      setServices((prev) =>
                        prev.map((x, i) =>
                          i === idx ? { ...x, description: v } : x,
                        ),
                      );
                    }}
                    rows={2}
                    className="mt-1 w-full rounded-lg border border-stone-700 bg-stone-950 px-3 py-2 text-sm text-stone-100"
                  />
                </div>
                <p className="text-sm text-amber-500/90 sm:col-span-2">
                  Hazırkı qiymət göstərimi: {formatAzn(s.priceAzn)} — {s.durationMinutes}{" "}
                  dəq
                </p>
              </div>
            </div>
          ))}
        </div>
        <Button type="button" className="mt-6" onClick={onSaveServices}>
          Xidmətləri yadda saxla
        </Button>
      </Card>
    </div>
  );
}
