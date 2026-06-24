import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Surface } from "@/components/ui/Surface";
import { useApp } from "@/lib/store";
import { DAY_TYPE_LABEL } from "@/lib/targets";
import { FOODS } from "@/lib/foods";
import { GROUPS, GROUP_META } from "@/lib/groups";
import type { DayType, Group, Targets } from "@/lib/types";
import { cn, round } from "@/lib/utils";

const DAY_TYPES: DayType[] = ["descanso", "gym", "pesado"];
const GOALS: { key: "cut" | "maintain" | "bulk"; label: string }[] = [
  { key: "cut", label: "Bajar grasa" },
  { key: "maintain", label: "Mantener" },
  { key: "bulk", label: "Subir músculo" },
];

const FIELDS: { key: keyof Targets; label: string; unit: string }[] = [
  { key: "kcal", label: "Calorías", unit: "kcal" },
  { key: "protein", label: "Proteína", unit: "g" },
  { key: "carbs", label: "Carbos", unit: "g" },
  { key: "fat", label: "Grasa", unit: "g" },
  { key: "veg", label: "Verdura", unit: "g" },
  { key: "water", label: "Agua", unit: "ml" },
];

export function Plan() {
  const { state, setGoal, updateTargets } = useApp();
  const [dayType, setDayType] = useState<DayType>("gym");
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<Group | null>(null);

  const targets = state.targets[dayType];

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FOODS.filter((f) => (group ? f.group === group : true)).filter((f) =>
      q ? f.name.toLowerCase().includes(q) : true,
    );
  }, [query, group]);

  const setField = (key: keyof Targets, value: string) => {
    const n = Number(value);
    if (!Number.isFinite(n) || n < 0) return;
    updateTargets(dayType, { ...targets, [key]: n });
  };

  return (
    <div className="grid gap-4 pb-2">
      <header>
        <p className="text-[11px] font-black uppercase tracking-[0.22em] text-muted">Nutrition OS</p>
        <h1 className="-mt-0.5 text-[30px] font-black tracking-tighter">Plan</h1>
      </header>

      <Surface className="p-4">
        <h2 className="text-[15px] font-extrabold tracking-tight">Objetivo</h2>
        <div className="relative mt-2.5 flex gap-1.5 rounded-[16px] bg-white/[0.05] p-1.5">
          {GOALS.map((g) => (
            <button
              key={g.key}
              type="button"
              onClick={() => setGoal(g.key)}
              className="relative flex-1 rounded-[12px] py-2 text-[11.5px] font-extrabold transition-colors"
            >
              {state.profile.goal === g.key && (
                <motion.span
                  layoutId="goal-pill"
                  className="absolute inset-0 rounded-[12px] bg-accent"
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                />
              )}
              <span className={cn("relative z-10", state.profile.goal === g.key ? "text-[#1a0b00]" : "text-muted")}>
                {g.label}
              </span>
            </button>
          ))}
        </div>
      </Surface>

      <Surface className="p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-extrabold tracking-tight">Objetivos diarios</h2>
          <div className="relative flex gap-1 rounded-full bg-white/[0.05] p-1">
            {DAY_TYPES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setDayType(t)}
                className="relative rounded-full px-3 py-1.5 text-[11px] font-extrabold transition-colors"
              >
                {dayType === t && (
                  <motion.span
                    layoutId="plan-daytype-pill"
                    className="absolute inset-0 rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  />
                )}
                <span className={cn("relative z-10", dayType === t ? "text-[#1a0b00]" : "text-muted")}>
                  {DAY_TYPE_LABEL[t]}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {FIELDS.map((f) => (
            <label key={f.key} className="rounded-[15px] bg-white/[0.04] p-3">
              <span className="block text-[10.5px] font-extrabold uppercase tracking-wider text-muted">{f.label}</span>
              <div className="mt-1 flex items-baseline gap-1">
                <input
                  type="number"
                  value={Math.round(targets[f.key])}
                  onChange={(e) => setField(f.key, e.target.value)}
                  className="w-full bg-transparent text-[18px] font-black tracking-tight text-text outline-none"
                />
                <span className="text-[11px] font-bold text-muted">{f.unit}</span>
              </div>
            </label>
          ))}
        </div>
      </Surface>

      <Surface className="p-4">
        <h2 className="text-[15px] font-extrabold tracking-tight">Base de alimentos</h2>
        <p className="mt-0.5 text-[11.5px] font-semibold text-muted">Equivalencias por porción base.</p>

        <div className="mt-3 flex items-center gap-2 rounded-[16px] bg-white/[0.06] px-3.5 py-2.5">
          <Search size={16} className="text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar alimento..."
            className="w-full bg-transparent text-[14px] font-semibold text-text outline-none placeholder:text-muted"
          />
        </div>

        <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => setGroup(null)}
            className={cn(
              "shrink-0 rounded-full border px-3.5 py-1.5 text-[12px] font-bold",
              group === null ? "border-transparent bg-accent text-[#1a0b00]" : "border-line text-muted",
            )}
          >
            Todo
          </button>
          {GROUPS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGroup((cur) => (cur === g ? null : g))}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-1.5 text-[12px] font-bold",
                group === g ? "border-transparent bg-accent text-[#1a0b00]" : "border-line text-muted",
              )}
            >
              {GROUP_META[g].label}
            </button>
          ))}
        </div>

        <div className="mt-3 grid gap-1.5">
          {results.map((food) => {
            const meta = GROUP_META[food.group];
            return (
              <div key={food.id} className="flex items-center gap-2.5 rounded-[15px] bg-white/[0.04] p-2.5">
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[12px] font-black"
                  style={{ background: `color-mix(in srgb, ${meta.color} 25%, transparent)`, color: meta.color }}
                >
                  {meta.letter}
                </span>
                <div className="min-w-0 flex-1">
                  <b className="block truncate text-[13.5px] font-bold">{food.name}</b>
                  <span className="block text-[11px] font-bold text-muted">{food.baseLabel}</span>
                </div>
                <span className="shrink-0 text-right text-[11px] font-bold text-muted">
                  {round(food.kcal)} kcal
                  <br />
                  {round(food.protein)}P {round(food.carbs)}C {round(food.fat)}G
                </span>
              </div>
            );
          })}
          {!results.length && <p className="py-4 text-center text-[12px] font-semibold text-muted">Sin resultados.</p>}
        </div>
      </Surface>
    </div>
  );
}
