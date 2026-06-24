import NumberFlow from "@number-flow/react";
import { cn } from "@/lib/utils";

interface AnimatedNumberProps {
  value: number;
  className?: string;
  suffix?: string;
}

export function AnimatedNumber({ value, className, suffix }: AnimatedNumberProps) {
  return (
    <NumberFlow
      value={Math.round(value)}
      suffix={suffix}
      className={cn("tabular-nums", className)}
      transformTiming={{ duration: 500, easing: "ease-out" }}
    />
  );
}
