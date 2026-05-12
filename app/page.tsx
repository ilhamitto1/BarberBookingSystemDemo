import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { HomeSalonInfo } from "@/components/HomeSalonInfo";
import { SHOP, getWhatsAppUrl } from "@/lib/shop";

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-stone-800/80">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_-30%,rgba(217,119,6,0.22),transparent)]"
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.03%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-80"
          aria-hidden
        />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-500/90">
              {SHOP.name}
            </p>
            <h1 className="mt-4 text-balance font-[family-name:var(--font-display)] text-[clamp(1.875rem,6vw_+_1rem,3.75rem)] font-semibold leading-[1.12] tracking-tight text-stone-50 sm:text-6xl sm:leading-[1.08]">
              Bakının ən dəqiq
              <span className="block text-amber-500">kəsim təcrübəsi</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-stone-400">
              {SHOP.tagline} Ödəniş salonda — onlayn yalnız rezerv. Sakit atmosfer,
              peşəkar ustalar, gözlənilməz keyfiyyət.
            </p>
            <div className="mt-10 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center">
              <ButtonLink href="/book" size="lg" className="w-full justify-center sm:w-auto">
                Rezervasiya et
              </ButtonLink>
              <ButtonLink
                href="/#xidmetler"
                variant="secondary"
                size="lg"
                className="w-full justify-center sm:w-auto"
              >
                Xidmətlər
              </ButtonLink>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-1 text-sm font-semibold text-emerald-400 hover:bg-emerald-500/10 hover:text-emerald-300 sm:min-h-0 sm:px-2"
              >
                <span
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 ring-1 ring-emerald-500/30"
                  aria-hidden
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </span>
                WhatsApp
              </a>
            </div>
          </div>
          <Card className="w-full max-w-sm shrink-0 border-amber-900/20 bg-stone-900/50 lg:mb-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
              Onlayn rezerv
            </p>
            <p className="mt-3 font-[family-name:var(--font-display)] text-2xl text-stone-100">
              Yerinizi əvvəlcədən tutun
            </p>
            <p className="mt-2 text-sm text-stone-400">
              Boş saatları seçin, xidməti təsdiqləyin. Ödəniş yalnız salonda.
            </p>
            <div className="mt-6 border-t border-stone-800/80 pt-4 text-sm text-stone-500">
              <p>{SHOP.addressLine1}</p>
              <p>{SHOP.cityStateZip}</p>
            </div>
            <ButtonLink href="/book" className="mt-6 w-full justify-center" size="md">
              Rezervasiya et
            </ButtonLink>
          </Card>
        </div>
      </section>

      <HomeSalonInfo />

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:grid-cols-2 sm:px-6 lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-500/90">
              Əlaqə və ünvan
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-stone-50">
              Bizi ziyarət edin
            </h2>
            <p className="mt-6 text-stone-300">{SHOP.addressLine1}</p>
            <p className="text-stone-300">{SHOP.cityStateZip}</p>
            <p className="mt-4 text-stone-400">
              Telefon:{" "}
              <a
                href={`tel:${SHOP.phoneTel}`}
                className="text-amber-500 hover:text-amber-400"
              >
                {SHOP.phoneDisplay}
              </a>
            </p>
            <p className="text-stone-400">
              E-poçt:{" "}
              <a
                href={`mailto:${SHOP.email}`}
                className="text-amber-500 hover:text-amber-400"
              >
                {SHOP.email}
              </a>
            </p>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/30 hover:bg-emerald-500 sm:w-auto"
            >
              WhatsApp ilə yazın
            </a>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-500/90">
              Xəritə
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-stone-50">
              Yerləşmə
            </h2>
            <div className="mt-6 rounded-2xl border border-stone-800/80 bg-stone-900/30 p-6">
              <p className="text-sm text-stone-500">
                Buraya Google Maps embed əlavə edə bilərsiniz.
              </p>
              <div className="mt-4 aspect-[16/10] rounded-xl bg-gradient-to-br from-stone-800 to-stone-900 ring-1 ring-stone-700/80" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
