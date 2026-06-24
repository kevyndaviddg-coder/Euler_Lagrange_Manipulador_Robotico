import { useMemo, useState } from "react";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { Surface } from "@/components/ui/Surface";
import { MacroChip } from "@/components/MacroChip";
import { DayTypeSwitch } from "@/components/DayTypeSwitch";
import { SuggestionCard } from "@/components/SuggestionCard";
import { MealCard } from "@/components/MealCard";
import { useApp } from "@/lib/store";
import { MEALS } from "@/lib/targets";
import { dateKey, todayKey } from "@/lib/date";
import {
  currentMealKey,
  dayTypeFor,
  entriesForDate,
  mealTargetFor,
  mealTotals,
  nextMealSuggestion,
  nutritionScore,
  targetsFor,
  totalsForDate,
  trainedOn,
} from "@/lib/selectors";
import type { Meal } from "@/lib/types";
import { round } from "@/lib/utils";
import { subDays } from "date-fns";

interface TodayProps {
  onAdd: (meal: Meal, group?: string) => void;
}

export function Today({ onAdd }: TodayProps) {
  const { state, setDayType, toggleTrained, removeEntry, updateEntryQty, repeatMeal } = useApp();
  const date = todayKey();
  const yesterday = dateKey(subDays(new Date(), 1));
  const [openMeal, setOpenMeal] = useState<Meal | null>(() => currentMealKey(MEALS));

  const dayType = dayTypeFor(state, date);
  const trained = trainedOn(state, date);
  const targets = targetsFor(state, date);
  const totals = totalsForDate(state, date);
  const score = useMemo(() => nutritionScore(totals, targets), [totals, targets]);
  const remaining = Math.round(targets.kcal - totals.kcal);
  const suggestion = useMemo(() => nextMealSuggestion(state, date, MEALS), [state, date]);

  return (
    <div className="grid gap-4 pb-2">
      <header>
        <p className="text-[11px] font-black uppercase tracking-[0.22em] text-muted">Nutrition OS</p>
        <h1 className="-mt-0.5 text-[30px] font-black tracking-tighter">Hoy</h1>
      </header>

      <DayTypeSwitch
        value={dayType}
        trained={trained}
        onChange={(t) => setDayType(date, t)}
        onToggleTrained={() => toggleTrained(date)}
      />

      <Surface className="p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-muted">
              {remaining >= 0 ? "Calorías restantes" : "Excediste tu objetivo"}
            </p>
            <div className="-mt-1 flex items-baseline gap-1.5">
              <AnimatedNumber value={Math.abs(remaining)} className="text-[42px] font-black leading-none tracking-tighter" />
              <span className="text-[12px] font-bold text-muted">de {targets.kcal} kcal</span>
            </div>
          </div>
          <ProgressRing value={score} size={84} strokeWidth={9}>
            <div>
              <b className="text-[19px] font-black leading-none">{score}%</b>
              <span className="mt-0.5 block text-[8px] font-extrabold uppercase tracking-wider text-muted">adherencia</span>
            </div>
          </ProgressRing>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar">
          <MacroChip letter="P" label="Proteína" value={totals.protein} target={targets.protein} unit="g" color="var(--color-protein)" emphasis />
          <MacroChip letter="C" label="Carbos" value={totals.carbs} target={targets.carbs} unit="g" color="var(--color-carbs)" />
          <MacroChip letter="G" label="Grasa" value={totals.fat} target={targets.fat} unit="g" color="var(--color-fat)" />
          <MacroChip letter="V" label="Verdura" value={totals.veg} target={targets.veg} unit="g" color="var(--color-veg)" />
          <MacroChip letter="A" label="Agua" value={totals.water} target={targets.water} unit="ml" color="var(--color-water)" />
        </div>
      </Surface>

      {suggestion && <SuggestionCard meal={suggestion.meal} gapGroup={suggestion.gapGroup} onAdd={() => onAdd(suggestion.meal)} />}

      <div className="mt-1 flex items-center justify-between">
        <h2 className="text-[19px] font-extrabold tracking-tight">Comidas</h2>
      </div>

      <div className="grid gap-2.5">
        {MEALS.map((meal) => {
          const entries = entriesForDate(state, date).filter((e) => e.meal === meal);
          const totalsM = mealTotals(state, date, meal);
          const targetM = mealTargetFor(state, date, meal);
          const yesterdayHasMeal = entriesForDate(state, yesterday).some((e) => e.meal === meal);
          return (
            <MealCard
              key={meal}
              meal={meal}
              open={openMeal === meal}
              onToggle={() => setOpenMeal((m) => (m === meal ? null : meal))}
              entries={entries}
              totals={totalsM}
              target={targetM}
              onAdd={() => onAdd(meal)}
              onDelete={removeEntry}
              onQtyChange={updateEntryQty}
              canRepeatYesterday={yesterdayHasMeal}
              onRepeatYesterday={() => repeatMeal(yesterday, date, meal)}
            />
          );
        })}
      </div>
      <p className="px-1 text-[11px] font-semibold leading-relaxed text-muted">
        Hoy: {round(totals.kcal)} kcal registradas · Verdura y agua se miden por día completo, no por comida.
      </p>
    </div>
  );
}
