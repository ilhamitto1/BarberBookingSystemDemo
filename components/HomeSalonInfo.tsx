"use client";

import { useCallback, useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { BARBER_STORAGE_EVENT } from "@/lib/barber-settings/keys";
import {
  DEFAULT_SERVICES,
  DEFAULT_WORKING_HOURS,
} from "@/lib/barber-settings/defaults";
import type { SalonService, WorkingHours } from "@/lib/barber-settings/types";
import {
  formatAzn,
  getServices,
  getWorkingHours,
} from "@/lib/barber-settings/store";

export function HomeSalonInfo() {
  const [services, setServices] = useState<SalonService[]>(() =>
    DEFAULT_SERVICES.map((s) => ({ ...s })),
  );
  const [hours, setHours] = useState<WorkingHours>(() => ({
    ...DEFAULT_WORKING_HOURS,
  }));

  const reload = useCallback(() => {
    setServices(getServices());
    setHours(getWorkingHours());
  }, []);

  useEffect(() => {
    const on = () => reload();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage ilkin sinxron
    reload();
    window.addEventListener(BARBER_STORAGE_EVENT, on);
    return () => window.removeEventListener(BARBER_STORAGE_EVENT, on);
  }, [reload]);

  return (
    <>
      <section id="xidmetler" className="scroll-mt-20 border-b border-stone-800/80 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-500/90">
              Xidmətlər
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-stone-50 sm:text-4xl">
              Peşəkar görünüş
            </h2>
            <p className="mt-4 text-stone-400">
              Qiymət və müddət salon parametrlərindən idarə olunur; dəyişəndə burada da yenilənir.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Card
                key={s.id}
                className="group flex flex-col border-stone-800/80 transition hover:border-amber-900/40"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-stone-100">
                    {s.name}
                  </h3>
                  <span className="shrink-0 rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-400 ring-1 ring-amber-500/25">
                    {s.durationMinutes} dəq
                  </span>
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-400">
                  {s.description}
                </p>
                <p className="mt-6 font-[family-name:var(--font-display)] text-2xl font-semibold text-amber-500">
                  {formatAzn(s.priceAzn)}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-stone-800/80 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-500/90">
            İş saatları
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-stone-50">
            Sizi gözləyirik
          </h2>
          <p className="mt-4 max-w-xl text-stone-400">
            Aşağıdakı vaxtlar hazırkı salon ayarlarına uyğundur (10:00–20:00 standart). İstisna
            günlər üçün onlayn rezerv bağlı ola bilər.
          </p>
          <Card className="mt-10 max-w-md border-amber-900/20">
            <p className="text-sm text-stone-500">Açılış — bağlanış</p>
            <p className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold text-amber-500">
              {hours.dayStart} — {hours.dayEnd}
            </p>
          </Card>
        </div>
      </section>
    </>
  );
}
