import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

interface ConsistencySquareProps {
  completed: boolean;
  started: boolean;
  isToday: boolean;
}

export function ConsistencySquare({
  completed,
  started,
  isToday,
}: ConsistencySquareProps) {
  return (
    <div
      className={cn(
        "flex aspect-square w-full items-center justify-center rounded-sm border",
        completed && "border-primary bg-primary text-primary-foreground",
        !completed && started && "border-primary/40 bg-primary/20",
        !completed && !started && isToday && "border-2 border-primary",
        !completed && !started && !isToday && "border-border bg-card",
      )}
    >
      {completed && <Check className="size-5" strokeWidth={3.5} aria-hidden />}
    </div>
  );
}
