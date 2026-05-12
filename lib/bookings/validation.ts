/** Azərbaycan mobil nömrəsi üçün minimum rəqəm sayı */
const PHONE_MIN_DIGITS = 9;

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= PHONE_MIN_DIGITS;
}
