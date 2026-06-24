import type { DayType, Meal, Targets } from "./types";

export const MEALS: Meal[] = ["Desayuno", "Colación", "Comida", "Pre", "Post", "Cena"];

export const DAY_TYPE_LABEL: Record<DayType, string> = {
  descanso: "Descanso",
  gym: "Gym",
  pesado: "Pesado",
};

export const DEFAULT_TARGETS: Record<DayType, Targets> = {
  descanso: { kcal: 2600, protein: 190, carbs: 250, fat: 78, sodium: 3000, water: 4000, fiber: 30, veg: 350 },
  gym: { kcal: 3050, protein: 190, carbs: 325, fat: 78, sodium: 3500, water: 4700, fiber: 30, veg: 350 },
  pesado: { kcal: 3500, protein: 190, carbs: 400, fat: 82, sodium: 4200, water: 5600, fiber: 35, veg: 350 },
};

type MealSplit = Record<DayType, Record<Meal, { protein: number; carbs: number; fat: number }>>;

export const MACRO_SPLIT: MealSplit = {
  descanso: {
    Desayuno: { protein: 0.24, carbs: 0.22, fat: 0.3 },
    Colación: { protein: 0.1, carbs: 0.1, fat: 0.1 },
    Comida: { protein: 0.3, carbs: 0.32, fat: 0.28 },
    Pre: { protein: 0, carbs: 0, fat: 0 },
    Post: { protein: 0, carbs: 0, fat: 0 },
    Cena: { protein: 0.36, carbs: 0.36, fat: 0.32 },
  },
  gym: {
    Desayuno: { protein: 0.22, carbs: 0.22, fat: 0.25 },
    Colación: { protein: 0.1, carbs: 0.1, fat: 0.08 },
    Comida: { protein: 0.26, carbs: 0.26, fat: 0.25 },
    Pre: { protein: 0.1, carbs: 0.16, fat: 0.07 },
    Post: { protein: 0.12, carbs: 0.14, fat: 0.05 },
    Cena: { protein: 0.2, carbs: 0.12, fat: 0.3 },
  },
  pesado: {
    Desayuno: { protein: 0.2, carbs: 0.2, fat: 0.22 },
    Colación: { protein: 0.1, carbs: 0.1, fat: 0.08 },
    Comida: { protein: 0.25, carbs: 0.25, fat: 0.24 },
    Pre: { protein: 0.1, carbs: 0.15, fat: 0.06 },
    Post: { protein: 0.12, carbs: 0.15, fat: 0.04 },
    Cena: { protein: 0.23, carbs: 0.15, fat: 0.36 },
  },
};

// Veg and water do not depend on training day type — they're consistent habits, not periodized.
export const VEG_SPLIT: Record<Meal, number> = {
  Desayuno: 0.15,
  Colación: 0.1,
  Comida: 0.35,
  Pre: 0,
  Post: 0,
  Cena: 0.4,
};

export const WATER_SPLIT: Record<Meal, number> = {
  Desayuno: 0.18,
  Colación: 0.1,
  Comida: 0.22,
  Pre: 0.12,
  Post: 0.12,
  Cena: 0.26,
};

export function mealTarget(dayType: DayType, meal: Meal, targets: Targets) {
  const split = MACRO_SPLIT[dayType][meal];
  return {
    protein: targets.protein * split.protein,
    carbs: targets.carbs * split.carbs,
    fat: targets.fat * split.fat,
    veg: targets.veg * VEG_SPLIT[meal],
    water: targets.water * WATER_SPLIT[meal],
  };
}
