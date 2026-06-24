export type DayType = "descanso" | "gym" | "pesado";
export type Group = "protein" | "carbs" | "fat" | "veg" | "water";
export type Unit = "g" | "piece";
export type Meal = "Desayuno" | "Colación" | "Comida" | "Pre" | "Post" | "Cena";

export interface FoodItem {
  id: string;
  name: string;
  category: string;
  group: Group;
  baseLabel: string;
  unit: Unit;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  sodium: number;
  fiber: number;
  isWater?: boolean;
}

export interface LogEntry {
  id: string;
  date: string; // ISO yyyy-MM-dd
  meal: Meal;
  foodId: string;
  qty: number;
}

export interface DayLog {
  date: string;
  dayType: DayType;
  trained: boolean;
}

export interface WeightEntry {
  date: string;
  kg: number;
}

export interface Profile {
  goal: "cut" | "maintain" | "bulk";
  weightHistory: WeightEntry[];
}

export interface Targets {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  sodium: number;
  water: number;
  fiber: number;
  veg: number;
}

export interface Totals {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  sodium: number;
  fiber: number;
  water: number;
  veg: number;
}

export interface AppState {
  entries: LogEntry[];
  dayLogs: Record<string, DayLog>;
  profile: Profile;
  targets: Record<DayType, Targets>;
  favorites: string[];
}
