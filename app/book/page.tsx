import type { Metadata } from "next";
import { BookingForm } from "@/components/BookingForm";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Rezervasiya",
};

export default function BookPage() {
  return (
    <div className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(217,119,6,0.18),transparent)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-500/90">
          Onlayn rezerv
        </p>
        <h1 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-stone-50 sm:text-5xl">
          Vaxtınızı seçin
        </h1>
        <p className="mt-4 max-w-xl text-lg text-stone-400">
          Xidmət, tarix və saatı seçin. Ödəniş yalnız salonda aparılacaq. Dolu vaxtlar
          avtomatik gizlədilir.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/#xidmetler" variant="secondary" size="md">
            Xidmətlərə bax
          </ButtonLink>
        </div>
        <div className="mt-14">
          <BookingForm />
        </div>
      </div>
    </div>
  );
}
