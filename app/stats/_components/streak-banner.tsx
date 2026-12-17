import { Flame } from "lucide-react";

import { cn } from "@/lib/utils";

interface StreakBannerProps {
  workoutStreak: number;
}

export function StreakBanner({ workoutStreak }: StreakBannerProps) {
  const hasStreak = workoutStreak > 0;
  const dayLabel = workoutStreak === 1 ? "dia" : "dias";

  return (
    <div className="surface-card relative flex flex-col items-center justify-center gap-6 overflow-hidden rounded-xl border border-border px-5 py-10">
      {hasStreak && (
        <div
          className="pointer-events-none absolute inset-0 bg-linear-to-b from-primary/25 via-transparent to-transparent"
          aria-hidden="true"
        />
      )}
      <div className="relative flex flex-col items-center gap-3">
        <div
          className={cn(
            "rounded-full border p-3",
            hasStreak
              ? "border-primary/40 bg-primary/15"
              : "border-border bg-muted/40",
          )}
        >
          <Flame
            className={cn(
              "size-8",
              hasStreak
                ? "fill-primary/30 text-primary"
                : "text-muted-foreground",
            )}
          />
        </div>
        <div className="flex flex-col items-center gap-1">
          <p
            className={cn(
              "font-heading text-5xl font-semibold leading-[0.95]",
              hasStreak ? "text-foreground" : "text-muted-foreground",
            )}
          >
            {workoutStreak} {dayLabel}
          </p>
          <p className="font-heading text-base leading-[1.15] text-muted-foreground">
            Sequência Atual
          </p>
          {!hasStreak && (
            <p className="pt-2 text-center font-heading text-xs text-muted-foreground">
              Conclua o treino de hoje para começar sua sequência
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
