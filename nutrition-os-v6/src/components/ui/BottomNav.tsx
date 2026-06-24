import { motion } from "framer-motion";
import { Home, TrendingUp, Plus, NotebookTabs } from "lucide-react";
import { cn } from "@/lib/utils";

export type NavKey = "hoy" | "progreso" | "plan";

const TABS: { key: NavKey; label: string; icon: typeof Home }[] = [
  { key: "hoy", label: "Hoy", icon: Home },
  { key: "progreso", label: "Progreso", icon: TrendingUp },
  { key: "plan", label: "Plan", icon: NotebookTabs },
];

interface BottomNavProps {
  active: NavKey;
  onChange: (key: NavKey) => void;
  onAdd: () => void;
}

export function BottomNav({ active, onChange, onAdd }: BottomNavProps) {
  const activeIndex = TABS.findIndex((t) => t.key === active);

  return (
    <nav
      className="fixed bottom-[max(14px,env(safe-area-inset-bottom))] left-1/2 z-40 flex w-[calc(100%-28px)] max-w-[400px] -translate-x-1/2 items-center justify-around rounded-[26px] border border-line bg-surface/85 p-2 shadow-float backdrop-blur-2xl"
    >
      {TABS.slice(0, 2).map((tab) => (
        <NavButton key={tab.key} tab={tab} active={active === tab.key} onClick={() => onChange(tab.key)} />
      ))}

      <button
        type="button"
        onClick={onAdd}
        aria-label="Agregar alimento"
        className="-mt-8 grid h-[62px] w-[62px] shrink-0 place-items-center rounded-full bg-accent text-[#1a0b00] shadow-glow-accent active:scale-95 transition-transform"
      >
        <Plus size={28} strokeWidth={2.5} />
      </button>

      {TABS.slice(2).map((tab) => (
        <NavButton key={tab.key} tab={tab} active={active === tab.key} onClick={() => onChange(tab.key)} />
      ))}

      <span className="sr-only">{TABS[activeIndex]?.label}</span>
    </nav>
  );
}

function NavButton({
  tab,
  active,
  onClick,
}: {
  tab: { key: NavKey; label: string; icon: typeof Home };
  active: boolean;
  onClick: () => void;
}) {
  const Icon = tab.icon;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={tab.label}
      className={cn("relative grid h-[46px] w-[46px] place-items-center rounded-[17px] text-muted transition-colors")}
    >
      {active && (
        <motion.span
          layoutId="nav-pill"
          className="absolute inset-0 rounded-[17px] bg-accent"
          transition={{ type: "spring", stiffness: 350, damping: 30 }}
        />
      )}
      <Icon size={20} className={cn("relative z-10", active && "text-[#1a0b00]")} strokeWidth={2.25} />
    </button>
  );
}
