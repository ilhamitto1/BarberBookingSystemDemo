export type SalonService = {
  id: string;
  name: string;
  durationMinutes: number;
  priceAzn: number;
  description: string;
};

export type WorkingHours = {
  /** "HH:mm" inclusive start */
  dayStart: string;
  /** "HH:mm" closing time — müştəri xidmətinin bitmə vaxtı (xidmət bu vaxta qədər bitməlidir) */
  dayEnd: string;
};
