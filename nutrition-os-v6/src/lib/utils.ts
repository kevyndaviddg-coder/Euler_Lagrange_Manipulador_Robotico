import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const round = (n: number, decimals = 0) => {
  const factor = 10 ** decimals;
  return Math.round(n * factor) / factor;
};

export const clampPct = (a: number, b: number) => (b > 0 ? Math.min(100, (a / b) * 100) : 0);
