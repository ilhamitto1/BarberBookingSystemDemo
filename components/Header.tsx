"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SHOP } from "@/lib/shop";

const links = [
  { href: "/", label: "Ana səhifə" },
  { href: "/#xidmetler", label: "Xidmətlər" },
  { href: "/book", label: "Rezervasiya" },
  { href: "/admin", label: "İdarə" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-[100] border-b border-stone-800/80 bg-stone-950/90 backdrop-blur-xl supports-[backdrop-filter]:bg-stone-950/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 pb-3 ps-[max(1rem,env(safe-area-inset-left,0px))] pe-[max(1rem,env(safe-area-inset-right,0px))] pt-[max(0.75rem,env(safe-area-inset-top,0px))] sm:gap-4 sm:pb-4 sm:ps-[max(1.5rem,env(safe-area-inset-left,0px))] sm:pe-[max(1.5rem,env(safe-area-inset-right,0px))]">
          <Link
            href="/"
            className="min-w-0 shrink py-1 font-[family-name:var(--font-display)] text-lg font-semibold leading-tight tracking-tight text-stone-100 sm:text-xl"
            onClick={() => setMenuOpen(false)}
          >
            <span className="block sm:inline">{SHOP.name}</span>
            <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.2em] text-amber-600/90 sm:ml-2 sm:mt-0 sm:inline sm:text-xs">
              Barber
            </span>
          </Link>

          <nav
            className="hidden items-center gap-0.5 md:flex md:gap-1"
            aria-label="Əsas menyu"
          >
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-stone-400 transition hover:bg-stone-800/80 hover:text-stone-100"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            className="tap-target flex items-center justify-center rounded-xl border border-stone-700/80 bg-stone-900/50 text-stone-200 md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Menyunu bağla" : "Menyunu aç"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {menuOpen ? (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[200] flex flex-col bg-stone-950 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobil menyu"
        >
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-stone-800/90 py-3 ps-[max(1rem,env(safe-area-inset-left,0px))] pe-[max(1rem,env(safe-area-inset-right,0px))] pt-[max(0.75rem,env(safe-area-inset-top,0px))]">
            <span className="font-[family-name:var(--font-display)] text-lg font-semibold text-stone-100">
              {SHOP.name}
            </span>
            <button
              type="button"
              className="tap-target flex items-center justify-center rounded-xl border border-stone-700 text-stone-300"
              aria-label="Bağla"
              onClick={() => setMenuOpen(false)}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav
            className="flex flex-1 flex-col gap-1 overflow-y-auto p-4 pb-[max(1.5rem,env(safe-area-inset-bottom,0px))] ps-[max(1rem,env(safe-area-inset-left,0px))] pe-[max(1rem,env(safe-area-inset-right,0px))]"
            aria-label="Mobil naviqasiya"
          >
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="flex min-h-[52px] items-center rounded-2xl px-4 text-base font-medium text-stone-200 transition active:bg-stone-800/90"
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </>
  );
}
