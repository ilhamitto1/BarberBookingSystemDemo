import type { BookingStatus } from "@/lib/bookings/types";

const styles: Record<BookingStatus, string> = {
  new: "bg-amber-500/15 text-amber-200 ring-1 ring-inset ring-amber-500/30",
  confirmed:
    "bg-emerald-500/15 text-emerald-200 ring-1 ring-inset ring-emerald-500/30",
  completed:
    "bg-sky-500/15 text-sky-200 ring-1 ring-inset ring-sky-500/30",
  cancelled:
    "bg-rose-500/15 text-rose-200 ring-1 ring-inset ring-rose-500/30",
};

const labels: Record<BookingStatus, string> = {
  new: "Yeni",
  confirmed: "Təsdiqləndi",
  completed: "Tamamlandı",
  cancelled: "Ləğv edildi",
};

export function StatusBadge({ status }: { status: BookingStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}
