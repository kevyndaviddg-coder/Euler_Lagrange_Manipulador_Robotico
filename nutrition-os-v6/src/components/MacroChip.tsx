import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MacroChipProps {
  letter: string;
  label: string;
  value: number;
  target: number;
  unit: string;
  color: string;
  emphasis?: boolean;
}

export function MacroChip({ letter, label, value, target, unit, color, emphasis }: MacroChipProps) {
  const pct = target > 0 ? Math.min(100, (value / target) * 100) : 0;
  return (
    <div
      className={cn(
        "flex min-w-[84px] flex-1 flex-col gap-2 rounded-2xl border border-line bg-surface-2 p-3",
        emphasis && "border-accent/30 bg-gradient-to-b from-accent/10 to-surface-2",
      )}
    >
      <div className="flex items-center justify-between">
        <span
          className="grid h-6 w-6 place-items-center rounded-full text-[11px] font-black text-bg"
          style={{ background: color }}
        >
          {letter}
        </span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-muted">{label}</span>
      </div>
      <div className="leading-none">
        <span className="text-xl font-extrabold tracking-tight">{Math.round(value)}</span>
        <span className="ml-1 text-[11px] font-bold text-muted">/{Math.round(target)}{unit}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
