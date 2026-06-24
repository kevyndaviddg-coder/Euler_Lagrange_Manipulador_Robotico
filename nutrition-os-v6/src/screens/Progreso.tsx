import { useMemo, useState } from "react";
import { Flame, Scale, TrendingDown, TrendingUp } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Surface } from "@/components/ui/Surface";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { useApp } from "@/lib/store";
import { currentStreak, history, trainingCountLast7 } from "@/lib/selectors";
import { friendlyDay, todayKey, weekdayLabel } from "@/lib/date";
import { cn, round } from "@/lib/utils";

export function Progreso() {
  const { state, addWeight } = useApp();
  const days = useMemo(() => history(state, 14).slice(-7), [state]);
  const streak = useMemo(() => currentStreak(state), [state]);
  const trainedDays = useMemo(() => trainingCountLast7(state), [state]);
  const [weightInput, setWeightInput] = useState("");

  const weightSeries = state.profile.weightHistory.slice(-14).map((w) => ({
    date: w.date,
    kg: w.kg,
    label: weekdayLabel(w.date),
  }));
  const lastWeight = weightSeries.at(-1)?.kg;
  const prevWeight = weightSeries.length > 1 ? weightSeries.at(-2)?.kg : undefined;
  const weightDelta = lastWeight !== undefined && prevWeight !== undefined ? lastWeight - prevWeight : 0;

  const activeDays = days.filter((d) => d.hasEntries);
  const avgScore = activeDays.length ? Math.round(activeDays.reduce((a, d) => a + d.score, 0) / activeDays.length) : 0;
  const best = days.reduce((a, d) => (d.score > a.score ? d : a), days[0]);

  const submitWeight = () => {
    const kg = Number(weightInput.replace(",", "."));
    if (!Number.isFinite(kg) || kg <= 0) return;
    addWeight(todayKey(), kg);
    setWeightInput("");
  };

  return (
    <div className="grid gap-4 pb-2">
      <header>
        <p className="text-[11px] font-black uppercase tracking-[0.22em] text-muted">Nutrition OS</p>
        <h1 className="-mt-0.5 text-[30px] font-black tracking-tighter">Progreso</h1>
      </header>

      <div className="grid grid-cols-2 gap-3">
        <Surface className="p-4">
          <div className="flex items-center gap-2 text-accent-2">
            <Flame size={16} />
            <span className="text-[11px] font-extrabold uppercase tracking-wider">Racha</span>
          </div>
          <div className="mt-1 flex items-baseline gap-1">
            <AnimatedNumber value={streak} className="text-[30px] font-black tracking-tighter" />
            <span className="text-[12px] font-bold text-muted">días</span>
          </div>
          <p className="mt-0.5 text-[11px] font-semibold text-muted">
            {streak > 0 ? "No la rompas hoy." : "Empieza una racha hoy."}
          </p>
        </Surface>

        <Surface className="p-4">
          <div className="flex items-center gap-2 text-good">
            <TrendingUp size={16} />
            <span className="text-[11px] font-extrabold uppercase tracking-wider">Entrenos</span>
          </div>
          <div className="mt-1 flex items-baseline gap-1">
            <AnimatedNumber value={trainedDays} className="text-[30px] font-black tracking-tighter" />
            <span className="text-[12px] font-bold text-muted">/ 7 días</span>
          </div>
          <p className="mt-0.5 text-[11px] font-semibold text-muted">Últimos 7 días.</p>
        </Surface>
      </div>

      <Surface className="p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-extrabold tracking-tight">Adherencia semanal</h2>
          <span className="text-[12px] font-bold text-muted">Prom. {avgScore}%</span>
        </div>
        <div className="mt-2 h-[160px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={days} margin={{ top: 8, right: 4, left: -22, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.06)" />
              <XAxis
                dataKey="date"
                tickFormatter={(d: string) => weekdayLabel(d)}
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--color-muted)", fontSize: 11, fontWeight: 700 }}
              />
              <YAxis hide domain={[0, 100]} />
              <Tooltip
                cursor={{ fill: "rgba(255,255,255,0.05)" }}
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const p = payload[0].payload as (typeof days)[number];
                  return (
                    <div className="rounded-[12px] border border-line bg-surface-2 px-3 py-2 text-[12px] font-bold shadow-float">
                      <p className="text-muted">{friendlyDay(p.date)}</p>
                      <p>{p.hasEntries ? `${p.score}% adherencia` : "Sin registros"}</p>
                    </div>
                  );
                }}
              />
              <Bar dataKey="score" radius={[8, 8, 8, 8]} maxBarSize={26}>
                {days.map((d) => (
                  <Cell
                    key={d.date}
                    fill={
                      !d.hasEntries
                        ? "rgba(255,255,255,0.08)"
                        : d.date === best?.date
                          ? "var(--color-accent)"
                          : "var(--color-accent-2)"
                    }
                    opacity={d.hasEntries ? (d.date === best?.date ? 1 : 0.55) : 1}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Surface>

      <Surface className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Scale size={16} className="text-accent-2" />
            <h2 className="text-[15px] font-extrabold tracking-tight">Peso corporal</h2>
          </div>
          {lastWeight !== undefined && (
            <span
              className={cn(
                "flex items-center gap-1 text-[12px] font-bold",
                weightDelta > 0 ? "text-bad" : weightDelta < 0 ? "text-good" : "text-muted",
              )}
            >
              {weightDelta !== 0 && (weightDelta > 0 ? <TrendingUp size={13} /> : <TrendingDown size={13} />)}
              {weightDelta !== 0 ? `${weightDelta > 0 ? "+" : ""}${round(weightDelta, 1)} kg` : "Sin cambio"}
            </span>
          )}
        </div>

        {weightSeries.length >= 2 ? (
          <div className="mt-2 h-[120px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weightSeries} margin={{ top: 8, right: 4, left: -28, bottom: 0 }}>
                <defs>
                  <linearGradient id="weightFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-accent)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--color-accent)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="date"
                  tickFormatter={(d: string) => weekdayLabel(d)}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--color-muted)", fontSize: 11, fontWeight: 700 }}
                />
                <YAxis hide domain={["dataMin - 1", "dataMax + 1"]} />
                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const p = payload[0].payload as (typeof weightSeries)[number];
                    return (
                      <div className="rounded-[12px] border border-line bg-surface-2 px-3 py-2 text-[12px] font-bold shadow-float">
                        <p className="text-muted">{friendlyDay(p.date)}</p>
                        <p>{p.kg} kg</p>
                      </div>
                    );
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="kg"
                  stroke="var(--color-accent)"
                  strokeWidth={2.5}
                  fill="url(#weightFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="mt-2 text-[12px] font-semibold text-muted">Registra al menos 2 pesos para ver la tendencia.</p>
        )}

        <div className="mt-3 flex gap-2">
          <input
            value={weightInput}
            onChange={(e) => setWeightInput(e.target.value)}
            inputMode="decimal"
            placeholder="Peso de hoy (kg)"
            className="flex-1 rounded-[14px] bg-white/[0.06] px-3.5 py-2.5 text-[13px] font-bold text-text outline-none placeholder:text-muted"
          />
          <button
            type="button"
            onClick={submitWeight}
            className="rounded-[14px] bg-accent px-4 py-2.5 text-[12px] font-extrabold text-[#1a0b00]"
          >
            Guardar
          </button>
        </div>
      </Surface>

      <Surface className="p-4">
        <h2 className="text-[15px] font-extrabold tracking-tight">Lo que dicen tus números</h2>
        <ul className="mt-2 grid gap-1.5 text-[12.5px] font-semibold leading-relaxed text-muted">
          <li>
            {activeDays.length
              ? `Registraste ${activeDays.length} de los últimos 7 días — tu adherencia promedio fue ${avgScore}%.`
              : "Aún no registras nada esta semana."}
          </li>
          {best?.hasEntries && (
            <li>
              Tu mejor día fue {friendlyDay(best.date)} con {best.score}% de adherencia.
            </li>
          )}
          <li>{trainedDays >= 3 ? `Entrenaste ${trainedDays} veces esta semana — buen ritmo.` : "Pocos entrenos esta semana — considera ajustar tu plan."}</li>
        </ul>
      </Surface>
    </div>
  );
}
