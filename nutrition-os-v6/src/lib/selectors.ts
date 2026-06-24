import { foodById } from "./foods";
import { mealTarget } from "./targets";
import type { AppState, DayType, LogEntry, Meal, Targets, Totals } from "./types";
import { lastNDays, todayKey } from "./date";

export const DEFAULT_DAY_TYPE: DayType = "gym";

export const emptyTotals = (): Totals => ({ kcal: 0, protein: 0, carbs: 0, fat: 0, sodium: 0, fiber: 0, water: 0, veg: 0 });

export function entryTotals(entry: LogEntry): Totals {
  const food = foodById(entry.foodId);
  if (!food) return emptyTotals();
  const factor = food.unit === "piece" ? entry.qty : entry.qty / 100;
  return {
    kcal: food.kcal * factor,
    protein: food.protein * factor,
    carbs: food.carbs * factor,
    fat: food.fat * factor,
    sodium: food.sodium * factor,
    fiber: food.fiber * factor,
    water: food.isWater ? entry.qty : 0,
    veg: food.group === "veg" ? entry.qty : 0,
  };
}

export function sumTotals(entries: LogEntry[]): Totals {
  return entries.reduce<Totals>((acc, e) => {
    const v = entryTotals(e);
    (Object.keys(acc) as (keyof Totals)[]).forEach((k) => (acc[k] += v[k]));
    return acc;
  }, emptyTotals());
}

export function entriesForDate(state: AppState, date: string): LogEntry[] {
  return state.entries.filter((e) => e.date === date);
}

export function totalsForDate(state: AppState, date: string): Totals {
  return sumTotals(entriesForDate(state, date));
}

export function dayTypeFor(state: AppState, date: string): DayType {
  return state.dayLogs[date]?.dayType ?? DEFAULT_DAY_TYPE;
}

export function trainedOn(state: AppState, date: string): boolean {
  return state.dayLogs[date]?.trained ?? false;
}

export function targetsFor(state: AppState, date: string): Targets {
  return state.targets[dayTypeFor(state, date)];
}

const ratio = (value: number, target: number): number => (target > 0 ? Math.min(1, value / target) : 0);

export function nutritionScore(totals: Totals, targets: Targets): number {
  const parts = [
    ratio(totals.protein, targets.protein),
    ratio(totals.carbs, targets.carbs),
    ratio(totals.fat, targets.fat),
    ratio(totals.water, targets.water),
    ratio(totals.veg, targets.veg),
  ];
  return Math.round((parts.reduce((a, b) => a + b, 0) / parts.length) * 100);
}

export function mealTotals(state: AppState, date: string, meal: Meal): Totals {
  return sumTotals(entriesForDate(state, date).filter((e) => e.meal === meal));
}

export function mealTargetFor(state: AppState, date: string, meal: Meal) {
  return mealTarget(dayTypeFor(state, date), meal, targetsFor(state, date));
}

export interface DayHistoryPoint {
  date: string;
  score: number;
  trained: boolean;
  hasEntries: boolean;
}

export function history(state: AppState, days: number): DayHistoryPoint[] {
  return lastNDays(days).map((date) => {
    const entries = entriesForDate(state, date);
    const totals = sumTotals(entries);
    const targets = targetsFor(state, date);
    return {
      date,
      score: entries.length ? nutritionScore(totals, targets) : 0,
      trained: trainedOn(state, date),
      hasEntries: entries.length > 0,
    };
  });
}

export function currentStreak(state: AppState): number {
  let streak = 0;
  let cursor = todayKey();
  const days = lastNDays(60).reverse(); // newest first
  for (const date of days) {
    if (date > cursor) continue;
    const entries = entriesForDate(state, date);
    if (!entries.length) break;
    const score = nutritionScore(sumTotals(entries), targetsFor(state, date));
    if (score >= 80) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

export function trainingCountLast7(state: AppState): number {
  return lastNDays(7).filter((d) => trainedOn(state, d)).length;
}

export const MEAL_HOURS: Record<Meal, number> = { Desayuno: 7, Colación: 11, Comida: 14, Pre: 17, Post: 19, Cena: 21 };

export function currentMealKey(meals: Meal[]): Meal {
  const hour = new Date().getHours();
  const upcoming = meals.filter((m) => MEAL_HOURS[m] >= hour - 1).sort((a, b) => MEAL_HOURS[a] - MEAL_HOURS[b]);
  return upcoming[0] ?? meals[meals.length - 1];
}

export function nextMealSuggestion(state: AppState, date: string, meals: Meal[]): { meal: Meal; gapGroup: string } | null {
  const meal = currentMealKey(meals);
  const totals = mealTotals(state, date, meal);
  const target = mealTargetFor(state, date, meal);
  const gaps: [string, number][] = [
    ["protein", target.protein - totals.protein],
    ["carbs", target.carbs - totals.carbs],
    ["fat", target.fat - totals.fat],
  ];
  gaps.sort((a, b) => b[1] - a[1]);
  return { meal, gapGroup: gaps[0][1] > 0 ? gaps[0][0] : "ninguno" };
}
