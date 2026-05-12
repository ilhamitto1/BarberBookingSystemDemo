import type { SalonService, WorkingHours } from "./types";

export const DEFAULT_WORKING_HOURS: WorkingHours = {
  dayStart: "10:00",
  dayEnd: "20:00",
};

export const DEFAULT_SERVICES: SalonService[] = [
  {
    id: "sac-kesimi",
    name: "Saç kəsimi",
    durationMinutes: 30,
    priceAzn: 15,
    description: "Peşəkar saç kəsimi və formalaşdırma.",
  },
  {
    id: "saqqal-duzelmesi",
    name: "Saqqal düzəltmə",
    durationMinutes: 20,
    priceAzn: 10,
    description: "Saqqalın dəqiq konturları və bərpası.",
  },
  {
    id: "sac-saqqal",
    name: "Saç + Saqqal",
    durationMinutes: 50,
    priceAzn: 25,
    description: "Saç və saqqal üçün tam görüş paketi.",
  },
];
