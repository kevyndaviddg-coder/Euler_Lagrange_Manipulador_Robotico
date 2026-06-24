import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import type { Meal } from "@/lib/types";

const GROUP_LABEL: Record<string, string> = {
  protein: "proteína",
  carbs: "carbohidratos",
  fat: "grasa",
  ninguno: "",
};

interface SuggestionCardProps {
  meal: Meal;
  gapGroup: string;
  onAdd: () => void;
}

export function SuggestionCard({ meal, gapGroup, onAdd }: SuggestionCardProps) {
  const isClear = gapGroup === "ninguno";
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-3 rounded-[22px] border border-accent/25 bg-gradient-to-br from-accent/14 via-surface to-surface p-4"
    >
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent/20 text-accent-2">
        <Sparkles size={18} />
      </div>
      <div className="flex-1">
        <p className="text-[11px] font-bold uppercase tracking-wider text-accent-2">Siguiente: {meal}</p>
        <p className="text-[13px] font-semibold text-text/90">
          {isClear ? "Vas bien — sin pendientes claros en esta comida." : `Te conviene priorizar ${GROUP_LABEL[gapGroup]} aquí.`}
        </p>
      </div>
      <button
        type="button"
        onClick={onAdd}
        className="shrink-0 rounded-full bg-accent px-4 py-2 text-[12px] font-extrabold text-[#1a0b00]"
      >
        Agregar
      </button>
    </motion.div>
  );
}
