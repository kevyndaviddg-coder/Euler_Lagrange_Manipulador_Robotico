import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Surface({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-line bg-gradient-to-b from-surface-2 to-surface shadow-float",
        className,
      )}
      {...props}
    />
  );
}
