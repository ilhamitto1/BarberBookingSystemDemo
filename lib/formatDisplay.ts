/** Tarix göstərimi */
export function toISODateLocal(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function formatDateLong(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, (m ?? 1) - 1, d ?? 1);
  return date.toLocaleDateString("az-AZ", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

/** 24 saat formatı (məs. 14:00) */
export function formatTimeAz(time24: string): string {
  const [hStr, mStr] = time24.split(":");
  const h = Math.min(23, Math.max(0, parseInt(hStr ?? "0", 10)));
  const m = Math.min(59, Math.max(0, parseInt(mStr ?? "0", 10)));
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}
