import { format, subDays } from "date-fns";

export const todayKey = (): string => format(new Date(), "yyyy-MM-dd");

export const dateKey = (d: Date): string => format(d, "yyyy-MM-dd");

export const lastNDays = (n: number): string[] => {
  const days: string[] = [];
  for (let i = n - 1; i >= 0; i--) days.push(dateKey(subDays(new Date(), i)));
  return days;
};

const WEEKDAY_SHORT = ["L", "M", "X", "J", "V", "S", "D"];

export const weekdayLabel = (isoDate: string): string => {
  const d = new Date(isoDate + "T00:00:00");
  const jsDay = d.getDay(); // 0=Sun..6=Sat
  return WEEKDAY_SHORT[(jsDay + 6) % 7];
};

export const isToday = (isoDate: string): boolean => isoDate === todayKey();

export const friendlyDay = (isoDate: string): string => {
  if (isToday(isoDate)) return "Hoy";
  const d = new Date(isoDate + "T00:00:00");
  return d.toLocaleDateString("es-MX", { weekday: "short", day: "numeric", month: "short" });
};
