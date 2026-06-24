import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Minus, Plus, RotateCcw, Trash2 } from "lucide-react";
import type { ReactNode } from "react";
import { foodById } from "@/lib/foods";
import { entryTotals } from "@/lib/selectors";
import type { LogEntry, Meal, Totals } from "@/lib/types";
import { cn, round } from "@/lib/utils";

interface MealCardProps {
  meal: Meal;
  open: boolean;
  onToggle: () => void;
  entries: LogEntry[];
  totals: Totals;
  target: { protein: number; carbs: number; fat: number };
  onAdd: () => void;
  onDelete: (id: string) => void;
  onQtyChange: (id: string, qty: number) => void;
  canRepeatYesterday: boolean;
  onRepeatYesterday: () => void;
}

export function MealCard({
  meal,
  open,
  onToggle,
  entries,
  totals,
  target,
  onAdd,
  onDelete,
  onQtyChange,
  canRepeatYesterday,
  onRepeatYesterday,
}: MealCardProps) {
  const completeness =
    target.protein + target.carbs + target.fat > 0
      ? Math.round(
          ((Math.min(1, totals.protein / Math.max(1, target.protein)) +
            Math.min(1, totals.carbs / Math.max(1, target.carbs)) +
            Math.min(1, totals.fat / Math.max(1, target.fat))) /
            3) *
            100,
        )
      : 0;

  return (
    <div className="overflow-hidden rounded-[24px] border border-line bg-surface">
      <button type="button" onClick={onToggle} className="flex w-full items-center justify-between gap-3 p-4 text-left">
        <div>
          <b className="text-[16px] font-extrabold tracking-tight">{meal}</b>
          <span className="mt-0.5 block text-[12px] font-bold text-muted">
            {entries.length ? `${completeness}% · ${entries.length} alimento${entries.length > 1 ? "s" : ""}` : "Sin registros"}
          </span>
        </div>
        <div className="flex items-center gap-3">
          {target.protein + target.carbs + target.fat > 0 && (
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                completeness >= 80 ? "bg-good" : completeness > 0 ? "bg-warn" : "bg-white/15",
              )}
            />
          )}
          <ChevronDown size={18} className={cn("text-muted transition-transform", open && "rotate-180")} />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
          >
            <div className="px-4 pb-4">
              {target.protein + target.carbs + target.fat > 0 && (
                <div className="mb-3 grid grid-cols-3 gap-2">
                  <MiniBar label="P" value={totals.protein} target={target.protein} color="var(--color-protein)" />
                  <MiniBar label="C" value={totals.carbs} target={target.carbs} color="var(--color-carbs)" />
                  <MiniBar label="G" value={totals.fat} target={target.fat} color="var(--color-fat)" />
                </div>
              )}

              <div className="grid gap-2">
                {entries.map((e) => {
                  const food = foodById(e.foodId);
                  if (!food) return null;
                  const v = entryTotals(e);
                  return (
                    <div key={e.id} className="flex items-center gap-2 rounded-[15px] bg-white/[0.04] p-2.5">
                      <div className="min-w-0 flex-1">
                        <b className="block truncate text-[13px] font-bold">{food.name}</b>
                        <span className="block text-[11px] font-bold text-muted">
                          {round(v.kcal)} kcal · {round(v.protein)}P {round(v.carbs)}C {round(v.fat)}G
                        </span>
                      </div>
                      <div className="flex items-center gap-1 rounded-full bg-white/[0.06] p-1">
                        <StepButton onClick={() => onQtyChange(e.id, Math.max(1, e.qty - (food.unit === "piece" ? 1 : 10)))}>
                          <Minus size={12} />
                        </StepButton>
                        <span className="min-w-[34px] text-center text-[11px] font-extrabold">
                          {e.qty}
                          {food.unit === "piece" ? "x" : "g"}
                        </span>
                        <StepButton onClick={() => onQtyChange(e.id, e.qty + (food.unit === "piece" ? 1 : 10))}>
                          <Plus size={12} />
                        </StepButton>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDelete(e.id)}
                        aria-label="Eliminar"
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-bad/15 text-[#fecaca]"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  );
                })}
                {!entries.length && (
                  <p className="py-1 text-[12px] font-semibold text-muted">Aún no registras nada en {meal.toLowerCase()}.</p>
                )}
              </div>

              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={onAdd}
                  className="flex-1 rounded-[15px] bg-accent/15 py-2.5 text-[12px] font-extrabold text-accent-2"
                >
                  + Agregar a {meal}
                </button>
                {canRepeatYesterday && (
                  <button
                    type="button"
                    onClick={onRepeatYesterday}
                    aria-label="Repetir como ayer"
                    className="grid w-11 shrink-0 place-items-center rounded-[15px] bg-white/[0.06] text-muted"
                  >
                    <RotateCcw size={15} />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StepButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="grid h-6 w-6 place-items-center rounded-full text-muted active:bg-white/10">
      {children}
    </button>
  );
}

function MiniBar({ label, value, target, color }: { label: string; value: number; target: number; color: string }) {
  const pct = target > 0 ? Math.min(100, (value / target) * 100) : 0;
  return (
    <div className="rounded-[12px] bg-white/[0.04] p-2">
      <div className="flex items-center justify-between text-[10px] font-extrabold text-muted">
        <span>{label}</span>
        <span>
          {round(value)}/{round(target)}
        </span>
      </div>
      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}
