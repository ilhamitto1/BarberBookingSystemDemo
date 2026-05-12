"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { AdminPanel } from "@/components/AdminPanel";
import { BARBER_STORAGE_EVENT } from "@/lib/barber-settings/keys";
import {
  ADMIN_PASSWORD,
  isAdminSessionValid,
  setAdminSession,
} from "@/lib/barber-settings/store";

export function AdminClientPage() {
  const [logged, setLogged] = useState(false);
  const [pwd, setPwd] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    const sync = () => setLogged(isAdminSessionValid());
    sync();
    window.addEventListener(BARBER_STORAGE_EVENT, sync);
    return () => window.removeEventListener(BARBER_STORAGE_EVENT, sync);
  }, []);

  function login(e: React.FormEvent) {
    e.preventDefault();
    if (pwd === ADMIN_PASSWORD) {
      setAdminSession(true);
      setLogged(true);
      setErr("");
      setPwd("");
    } else {
      setErr("Şifrə yanlışdır.");
    }
  }

  function logout() {
    setAdminSession(false);
    setLogged(false);
  }

  if (!logged) {
    return (
      <div className="relative mx-auto max-w-md px-4 py-20 sm:px-6">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(217,119,6,0.15),transparent)]"
          aria-hidden
        />
        <Card className="relative">
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-stone-100">
            İdarə paneli
          </h1>
          <p className="mt-2 text-sm text-stone-500">
            Davam etmək üçün salon şifrəsini daxil edin.
          </p>
          <form onSubmit={login} className="mt-8 space-y-4">
            <div>
              <label htmlFor="admin-pwd" className="sr-only">
                Şifrə
              </label>
              <input
                id="admin-pwd"
                type="password"
                autoComplete="current-password"
                value={pwd}
                onChange={(e) => {
                  setPwd(e.target.value);
                  setErr("");
                }}
                className="w-full rounded-xl border border-stone-700 bg-stone-950/80 px-4 py-3 text-stone-100 outline-none focus:border-amber-600/60 focus:ring-2 focus:ring-amber-600/30"
                placeholder="Şifrə"
              />
            </div>
            {err ? (
              <p className="text-sm text-rose-400" role="alert">
                {err}
              </p>
            ) : null}
            <Button type="submit" size="lg" className="w-full">
              Daxil ol
            </Button>
          </form>
        </Card>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_100%_0%,rgba(217,119,6,0.12),transparent)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-500/90">
              İdarəetmə
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-stone-50 sm:text-5xl">
              Rezervasiyalar
            </h1>
            <p className="mt-3 max-w-2xl text-stone-400">
              Bütün məlumatlar brauzerinizdə saxlanılır (demo). Sonradan Supabase əlavə
              edə bilərsiniz.
            </p>
          </div>
          <Button type="button" variant="secondary" onClick={logout}>
            Çıxış
          </Button>
        </div>
        <div className="mt-12">
          <AdminPanel />
        </div>
      </div>
    </div>
  );
}
