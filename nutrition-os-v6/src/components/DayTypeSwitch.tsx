import { motion } from "framer-motion";
import { Dumbbell } from "lucide-react";
import { DAY_TYPE_LABEL } from "@/lib/targets";
import type { DayType } from "@/lib/types";
import { cn } from "@/lib/utils";

const TYPES: DayType[] = ["descanso", "gym", "pesado"];

interface DayTypeSwitchProps {
  value: DayType;
  trained: boolean;
  onChange: (t: DayType) => void;
  onToggleTrained: () => void;
}

export function DayTypeSwitch({ value, trained, onChange, onToggleTrained }: DayTypeSwitchProps) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex flex-1 gap-1 rounded-[19px] border border-line bg-surface p-1">
        {TYPES.map((t) => {
          const active = value === t;
          return (
            <button
              key={t}
              type="button"
              onClick={() => onChange(t)}
              className="relative flex-1 rounded-[15px] px-2 py-2.5 text-[12px] font-extrabold text-muted"
            >
              {active && (
                <motion.span
                  layoutId="daytype-pill"
                  className="absolute inset-0 rounded-[15px] bg-text"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className={cn("relative z-10", active && "text-bg")}>{DAY_TYPE_LABEL[t]}</span>
            </button>
          );
        })}
      </div>
      <button
        type="button"
        onClick={onToggleTrained}
        aria-pressed={trained}
        aria-label="Marcar entrenamiento de hoy"
        className={cn(
          "grid h-[46px] w-[46px] shrink-0 place-items-center rounded-[17px] border border-line bg-surface-2 text-text transition-colors",
          trained && "border-transparent bg-accent text-[#1a0b00] shadow-glow-accent",
        )}
      >
        <Dumbbell size={19} />
      </button>
    </div>
  );
}
