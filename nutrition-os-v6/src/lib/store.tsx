import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, type ReactNode } from "react";
import type { AppState, DayType, Meal, Targets } from "./types";
import { DEFAULT_TARGETS } from "./targets";
import { todayKey } from "./date";

const STORAGE_KEY = "nutrition_os_v6_state";

const defaultState: AppState = {
  entries: [],
  dayLogs: {},
  profile: { goal: "maintain", weightHistory: [] },
  targets: DEFAULT_TARGETS,
  favorites: [],
};

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    return { ...defaultState, ...parsed, targets: { ...DEFAULT_TARGETS, ...parsed.targets } };
  } catch {
    return defaultState;
  }
}

type Action =
  | { type: "ADD_ENTRY"; date: string; meal: Meal; foodId: string; qty: number }
  | { type: "UPDATE_ENTRY_QTY"; id: string; qty: number }
  | { type: "REMOVE_ENTRY"; id: string }
  | { type: "REPEAT_MEAL"; fromDate: string; toDate: string; meal: Meal }
  | { type: "SET_DAY_TYPE"; date: string; dayType: DayType }
  | { type: "TOGGLE_TRAINED"; date: string }
  | { type: "TOGGLE_FAVORITE"; foodId: string }
  | { type: "ADD_WEIGHT"; date: string; kg: number }
  | { type: "UPDATE_TARGETS"; dayType: DayType; targets: Targets }
  | { type: "SET_GOAL"; goal: AppState["profile"]["goal"] };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "ADD_ENTRY": {
      const entry = { id: crypto.randomUUID(), date: action.date, meal: action.meal, foodId: action.foodId, qty: action.qty };
      return { ...state, entries: [...state.entries, entry] };
    }
    case "UPDATE_ENTRY_QTY":
      return { ...state, entries: state.entries.map((e) => (e.id === action.id ? { ...e, qty: action.qty } : e)) };
    case "REMOVE_ENTRY":
      return { ...state, entries: state.entries.filter((e) => e.id !== action.id) };
    case "REPEAT_MEAL": {
      const source = state.entries.filter((e) => e.date === action.fromDate && e.meal === action.meal);
      const copies = source.map((e) => ({ ...e, id: crypto.randomUUID(), date: action.toDate }));
      return { ...state, entries: [...state.entries, ...copies] };
    }
    case "SET_DAY_TYPE": {
      const existing = state.dayLogs[action.date] ?? { date: action.date, dayType: "gym" as DayType, trained: false };
      return { ...state, dayLogs: { ...state.dayLogs, [action.date]: { ...existing, dayType: action.dayType } } };
    }
    case "TOGGLE_TRAINED": {
      const existing = state.dayLogs[action.date] ?? { date: action.date, dayType: "gym" as DayType, trained: false };
      return { ...state, dayLogs: { ...state.dayLogs, [action.date]: { ...existing, trained: !existing.trained } } };
    }
    case "TOGGLE_FAVORITE": {
      const has = state.favorites.includes(action.foodId);
      return { ...state, favorites: has ? state.favorites.filter((f) => f !== action.foodId) : [action.foodId, ...state.favorites] };
    }
    case "ADD_WEIGHT": {
      const rest = state.profile.weightHistory.filter((w) => w.date !== action.date);
      return { ...state, profile: { ...state.profile, weightHistory: [...rest, { date: action.date, kg: action.kg }].sort((a, b) => a.date.localeCompare(b.date)) } };
    }
    case "UPDATE_TARGETS":
      return { ...state, targets: { ...state.targets, [action.dayType]: action.targets } };
    case "SET_GOAL":
      return { ...state, profile: { ...state.profile, goal: action.goal } };
    default:
      return state;
  }
}

interface Ctx {
  state: AppState;
  addEntry: (date: string, meal: Meal, foodId: string, qty: number) => void;
  updateEntryQty: (id: string, qty: number) => void;
  removeEntry: (id: string) => void;
  repeatMeal: (fromDate: string, toDate: string, meal: Meal) => void;
  setDayType: (date: string, dayType: DayType) => void;
  toggleTrained: (date: string) => void;
  toggleFavorite: (foodId: string) => void;
  addWeight: (date: string, kg: number) => void;
  updateTargets: (dayType: DayType, targets: Targets) => void;
  setGoal: (goal: AppState["profile"]["goal"]) => void;
}

const AppContext = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addEntry = useCallback((date: string, meal: Meal, foodId: string, qty: number) => dispatch({ type: "ADD_ENTRY", date, meal, foodId, qty }), []);
  const updateEntryQty = useCallback((id: string, qty: number) => dispatch({ type: "UPDATE_ENTRY_QTY", id, qty }), []);
  const removeEntry = useCallback((id: string) => dispatch({ type: "REMOVE_ENTRY", id }), []);
  const repeatMeal = useCallback((fromDate: string, toDate: string, meal: Meal) => dispatch({ type: "REPEAT_MEAL", fromDate, toDate, meal }), []);
  const setDayType = useCallback((date: string, dayType: DayType) => dispatch({ type: "SET_DAY_TYPE", date, dayType }), []);
  const toggleTrained = useCallback((date: string) => dispatch({ type: "TOGGLE_TRAINED", date }), []);
  const toggleFavorite = useCallback((foodId: string) => dispatch({ type: "TOGGLE_FAVORITE", foodId }), []);
  const addWeight = useCallback((date: string, kg: number) => dispatch({ type: "ADD_WEIGHT", date, kg }), []);
  const updateTargets = useCallback((dayType: DayType, targets: Targets) => dispatch({ type: "UPDATE_TARGETS", dayType, targets }), []);
  const setGoal = useCallback((goal: AppState["profile"]["goal"]) => dispatch({ type: "SET_GOAL", goal }), []);

  const value = useMemo<Ctx>(
    () => ({ state, addEntry, updateEntryQty, removeEntry, repeatMeal, setDayType, toggleTrained, toggleFavorite, addWeight, updateTargets, setGoal }),
    [state, addEntry, updateEntryQty, removeEntry, repeatMeal, setDayType, toggleTrained, toggleFavorite, addWeight, updateTargets, setGoal],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): Ctx {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

export { todayKey };
