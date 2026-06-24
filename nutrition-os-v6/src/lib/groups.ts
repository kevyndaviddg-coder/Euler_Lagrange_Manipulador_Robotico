import type { Group } from "./types";

export const GROUP_META: Record<Group, { label: string; letter: string; color: string }> = {
  protein: { label: "Proteína", letter: "P", color: "var(--color-protein)" },
  carbs: { label: "Carbos", letter: "C", color: "var(--color-carbs)" },
  fat: { label: "Grasa", letter: "G", color: "var(--color-fat)" },
  veg: { label: "Verdura", letter: "V", color: "var(--color-veg)" },
  water: { label: "Agua/Sal", letter: "A", color: "var(--color-water)" },
};

export const GROUPS: Group[] = ["protein", "carbs", "fat", "veg", "water"];
