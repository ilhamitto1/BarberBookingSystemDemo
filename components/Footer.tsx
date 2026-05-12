import Link from "next/link";
import { SHOP, getWhatsAppUrl } from "@/lib/shop";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-stone-800/80 bg-stone-950 py-10 pb-[max(2.5rem,env(safe-area-inset-bottom,0px))] pt-10 sm:py-12">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        <div>
          <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-stone-100">
            {SHOP.name}
          </p>
          <p className="mt-2 text-sm text-stone-500">{SHOP.tagline}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
            Ünvan
          </p>
          <p className="mt-2 text-sm text-stone-300">{SHOP.addressLine1}</p>
          <p className="text-sm text-stone-300">{SHOP.cityStateZip}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
            Əlaqə
          </p>
          <p className="mt-2 text-sm text-stone-300">{SHOP.phoneDisplay}</p>
          <a
            href={`mailto:${SHOP.email}`}
            className="mt-1 block text-sm text-amber-500 hover:text-amber-400"
          >
            {SHOP.email}
          </a>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex text-sm font-medium text-emerald-400 hover:text-emerald-300"
          >
            WhatsApp
          </a>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-stone-800/80 px-4 pt-8 text-center text-xs text-stone-600 sm:px-6">
        <Link href="/admin" className="hover:text-stone-400">
          İdarə paneli
        </Link>
        <span className="mx-2">·</span>
        <span>Demo: məlumatlar brauzerinizdə saxlanılır.</span>
      </div>
    </footer>
  );
}
