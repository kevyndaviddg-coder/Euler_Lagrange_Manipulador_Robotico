import { useMemo, useState, type ReactNode } from "react";
import { Drawer } from "vaul";
import { ChevronLeft, Minus, Plus, Search, Star } from "lucide-react";
import { motion } from "framer-motion";
import { FOODS, foodById } from "@/lib/foods";
import { GROUPS, GROUP_META } from "@/lib/groups";
import { entryTotals } from "@/lib/selectors";
import { useApp } from "@/lib/store";
import type { FoodItem, Group, Meal } from "@/lib/types";
import { cn, round } from "@/lib/utils";

interface AddFoodSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  date: string;
  meal: Meal | null;
}

const QTY_STEPS_G = [50, 100, 150, 200];
const QTY_STEPS_PIECE = [1, 2, 3, 4];

export function AddFoodSheet({ open, onOpenChange, date, meal }: AddFoodSheetProps) {
  const { state, addEntry, toggleFavorite } = useApp();
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<Group | null>(null);
  const [picked, setPicked] = useState<FoodItem | null>(null);
  const [qty, setQty] = useState(100);

  const recentIds = useMemo(() => {
    const ids: string[] = [];
    for (let i = state.entries.length - 1; i >= 0 && ids.length < 6; i--) {
      const id = state.entries[i].foodId;
      if (!ids.includes(id)) ids.push(id);
    }
    return ids;
  }, [state.entries]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FOODS.filter((f) => (group ? f.group === group : true)).filter((f) =>
      q ? f.name.toLowerCase().includes(q) : true,
    );
  }, [query, group]);

  const showBrowse = !picked;

  const reset = () => {
    setQuery("");
    setGroup(null);
    setPicked(null);
    setQty(100);
  };

  const handleOpenChange = (next: boolean) => {
    if (!next) reset();
    onOpenChange(next);
  };

  const choose = (food: FoodItem) => {
    setPicked(food);
    setQty(food.unit === "piece" ? 1 : 100);
  };

  const confirm = () => {
    if (!picked || !meal) return;
    addEntry(date, meal, picked.id, qty);
    handleOpenChange(false);
  };

  const preview = picked ? entryTotals({ id: "preview", date, meal: meal ?? "Desayuno", foodId: picked.id, qty }) : null;
  const steps = picked?.unit === "piece" ? QTY_STEPS_PIECE : QTY_STEPS_G;
  const step = picked?.unit === "piece" ? 1 : 10;

  return (
    <Drawer.Root open={open} onOpenChange={handleOpenChange}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-40 bg-black/55 backdrop-blur-[2px]" />
        <Drawer.Content className="fixed inset-x-0 bottom-0 z-50 flex h-[86vh] flex-col rounded-t-[28px] border border-line bg-surface-2 outline-none">
          <div className="mx-auto mt-2.5 h-1.5 w-10 shrink-0 rounded-full bg-white/15" />

          <div className="flex items-center gap-3 px-4 pb-3 pt-3">
            {picked ? (
              <button
                type="button"
                onClick={() => setPicked(null)}
                aria-label="Volver"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/[0.06] text-muted"
              >
                <ChevronLeft size={18} />
              </button>
            ) : (
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent/20 text-accent-2">
                <Search size={16} />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <Drawer.Title className="text-[16px] font-extrabold tracking-tight">
                {picked ? picked.name : `Agregar a ${meal ?? ""}`}
              </Drawer.Title>
              <p className="text-[11px] font-bold text-muted">{picked ? picked.baseLabel : "Busca o elige un alimento"}</p>
            </div>
          </div>

          {showBrowse ? (
            <>
              <div className="px-4">
                <div className="flex items-center gap-2 rounded-[16px] bg-white/[0.06] px-3.5 py-2.5">
                  <Search size={16} className="text-muted" />
                  <input
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Buscar alimento..."
                    className="w-full bg-transparent text-[14px] font-semibold text-text outline-none placeholder:text-muted"
                  />
                </div>
                <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar pb-1">
                  <GroupChip active={group === null} onClick={() => setGroup(null)} label="Todo" />
                  {GROUPS.map((g) => (
                    <GroupChip
                      key={g}
                      active={group === g}
                      onClick={() => setGroup((cur) => (cur === g ? null : g))}
                      label={GROUP_META[g].label}
                      color={GROUP_META[g].color}
                    />
                  ))}
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-4 pb-6 pt-3">
                {!query && !group && recentIds.length > 0 && (
                  <Section title="Recientes">
                    {recentIds.map((id) => {
                      const food = foodById(id);
                      if (!food) return null;
                      return (
                        <FoodRow
                          key={id}
                          food={food}
                          favorite={state.favorites.includes(id)}
                          onSelect={() => choose(food)}
                          onToggleFavorite={() => toggleFavorite(id)}
                        />
                      );
                    })}
                  </Section>
                )}

                {!query && !group && state.favorites.length > 0 && (
                  <Section title="Favoritos">
                    {state.favorites.map((id) => {
                      const food = foodById(id);
                      if (!food) return null;
                      return (
                        <FoodRow
                          key={id}
                          food={food}
                          favorite
                          onSelect={() => choose(food)}
                          onToggleFavorite={() => toggleFavorite(id)}
                        />
                      );
                    })}
                  </Section>
                )}

                <Section title={query || group ? "Resultados" : "Todos"}>
                  {results.map((food) => (
                    <FoodRow
                      key={food.id}
                      food={food}
                      favorite={state.favorites.includes(food.id)}
                      onSelect={() => choose(food)}
                      onToggleFavorite={() => toggleFavorite(food.id)}
                    />
                  ))}
                  {!results.length && <p className="py-6 text-center text-[12px] font-semibold text-muted">Sin resultados.</p>}
                </Section>
              </div>
            </>
          ) : (
            <div className="flex-1 overflow-y-auto px-4 pb-6 pt-2">
              <div className="flex items-center justify-center gap-4 rounded-[20px] bg-white/[0.04] p-5">
                <StepButton onClick={() => setQty((q) => Math.max(step, q - step))}>
                  <Minus size={16} />
                </StepButton>
                <div className="min-w-[110px] text-center">
                  <b className="text-[34px] font-black leading-none tracking-tighter">{qty}</b>
                  <span className="ml-1 text-[13px] font-bold text-muted">{picked?.unit === "piece" ? "pz" : "g"}</span>
                </div>
                <StepButton onClick={() => setQty((q) => q + step)}>
                  <Plus size={16} />
                </StepButton>
              </div>

              <div className="mt-3 flex gap-2">
                {steps.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setQty(s)}
                    className={cn(
                      "flex-1 rounded-[13px] py-2 text-[12px] font-extrabold",
                      qty === s ? "bg-accent text-[#1a0b00]" : "bg-white/[0.06] text-muted",
                    )}
                  >
                    {s}
                    {picked?.unit === "piece" ? "x" : "g"}
                  </button>
                ))}
              </div>

              {preview && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 grid grid-cols-4 gap-2 rounded-[18px] bg-white/[0.04] p-3.5"
                >
                  <Stat label="Kcal" value={round(preview.kcal)} />
                  <Stat label="Prot" value={round(preview.protein)} color="var(--color-protein)" />
                  <Stat label="Carb" value={round(preview.carbs)} color="var(--color-carbs)" />
                  <Stat label="Grasa" value={round(preview.fat)} color="var(--color-fat)" />
                </motion.div>
              )}

              <button
                type="button"
                onClick={confirm}
                className="mt-5 w-full rounded-[18px] bg-accent py-3.5 text-[14px] font-extrabold text-[#1a0b00]"
              >
                Agregar a {meal}
              </button>
            </div>
          )}
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-4">
      <p className="mb-1.5 px-1 text-[11px] font-extrabold uppercase tracking-wider text-muted">{title}</p>
      <div className="grid gap-1.5">{children}</div>
    </div>
  );
}

function GroupChip({
  active,
  onClick,
  label,
  color,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  color?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[12px] font-bold transition-colors",
        active ? "border-transparent bg-accent text-[#1a0b00]" : "border-line bg-transparent text-muted",
      )}
    >
      {color && <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full" style={{ background: color }} />}
      {label}
    </button>
  );
}

function FoodRow({
  food,
  favorite,
  onSelect,
  onToggleFavorite,
}: {
  food: FoodItem;
  favorite: boolean;
  onSelect: () => void;
  onToggleFavorite: () => void;
}) {
  const meta = GROUP_META[food.group];
  return (
    <div className="flex items-center gap-2.5 rounded-[16px] bg-white/[0.04] p-2.5">
      <button type="button" onClick={onSelect} className="flex flex-1 items-center gap-2.5 text-left">
        <span
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[12px] font-black"
          style={{ background: `color-mix(in srgb, ${meta.color} 25%, transparent)`, color: meta.color }}
        >
          {meta.letter}
        </span>
        <div className="min-w-0">
          <b className="block truncate text-[13.5px] font-bold">{food.name}</b>
          <span className="block text-[11px] font-bold text-muted">
            {food.baseLabel} · {round(food.kcal)} kcal
          </span>
        </div>
      </button>
      <button
        type="button"
        onClick={onToggleFavorite}
        aria-label="Favorito"
        className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full", favorite ? "text-accent" : "text-muted")}
      >
        <Star size={15} fill={favorite ? "currentColor" : "none"} />
      </button>
    </div>
  );
}

function StepButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/[0.07] text-text active:bg-white/15"
    >
      {children}
    </button>
  );
}

function Stat({ label, value, color }: { label: string; value: number; color?: string }) {
  return (
    <div className="text-center">
      <b className="block text-[16px] font-black" style={{ color }}>
        {value}
      </b>
      <span className="block text-[9px] font-extrabold uppercase tracking-wider text-muted">{label}</span>
    </div>
  );
}
