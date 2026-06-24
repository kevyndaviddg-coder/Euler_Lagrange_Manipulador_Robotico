import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AppProvider } from "@/lib/store";
import { BottomNav, type NavKey } from "@/components/ui/BottomNav";
import { AddFoodSheet } from "@/components/AddFoodSheet";
import { Today } from "@/screens/Today";
import { Progreso } from "@/screens/Progreso";
import { Plan } from "@/screens/Plan";
import { currentMealKey } from "@/lib/selectors";
import { MEALS } from "@/lib/targets";
import { todayKey } from "@/lib/date";
import type { Meal } from "@/lib/types";

function Shell() {
  const date = todayKey();
  const [tab, setTab] = useState<NavKey>("hoy");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetMeal, setSheetMeal] = useState<Meal | null>(null);

  const openSheet = (meal?: Meal) => {
    setSheetMeal(meal ?? currentMealKey(MEALS));
    setSheetOpen(true);
  };

  return (
    <div className="mx-auto min-h-screen max-w-[480px] px-3.5 pb-32 pt-5">
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
        >
          {tab === "hoy" && <Today onAdd={(meal) => openSheet(meal)} />}
          {tab === "progreso" && <Progreso />}
          {tab === "plan" && <Plan />}
        </motion.div>
      </AnimatePresence>

      <BottomNav active={tab} onChange={setTab} onAdd={() => openSheet()} />

      <AddFoodSheet open={sheetOpen} onOpenChange={setSheetOpen} date={date} meal={sheetMeal} />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
