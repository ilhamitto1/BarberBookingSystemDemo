/**
 * Xidmətlər `localStorage`-dan oxunur (admin redaktə edə bilər).
 * Köhnə importlar üçün nazik üzlük.
 */
export type { SalonService as Service } from "@/lib/barber-settings/types";
export {
  formatAzn,
  formatAzn as formatPrice,
  getServiceById,
  getServices,
} from "@/lib/barber-settings/store";
export { DEFAULT_SERVICES } from "@/lib/barber-settings/defaults";
