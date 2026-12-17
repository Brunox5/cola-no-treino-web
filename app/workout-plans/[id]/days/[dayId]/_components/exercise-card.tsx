"use client";

import { Zap } from "lucide-react";

import type { GetWorkoutDay200ExercisesItem } from "@/app/_lib/api/fetch-generated";
import { cn } from "@/lib/utils";

import { useExerciseStatus } from "../_hooks/use-exercise-status";
import { ExerciseHowToDialog } from "./exercise-how-to-dialog";
import { ExerciseStatusButtons } from "./exercise-status-buttons";

interface ExerciseCardProps {
  exercise: GetWorkoutDay200ExercisesItem;
  position: number;
  canMarkStatus: boolean;
}

export function ExerciseCard({
  exercise,
  position,
  canMarkStatus,
}: ExerciseCardProps) {
  const hasDuration = exercise.durationInSeconds !== undefined;
  const { status, toggleStatus } = useExerciseStatus(exercise.id);
  const effort = hasDuration
    ? `${exercise.sets} × ${exercise.durationInSeconds}s`
    : `${exercise.sets} × ${exercise.reps}`;

  return (
    <li
      className={cn(
        "relative flex items-start gap-4 border-b border-border py-5 pl-4 transition-colors duration-300",
        status === "done" && "animate-exercise-done bg-success/10",
        status === "failed" && "animate-exercise-failed bg-destructive/10",
      )}
    >
      <span
        className={cn(
          "absolute inset-y-0 left-0 w-1 transition-colors duration-300",
          status === "done" && "bg-success",
          status === "failed" && "bg-destructive",
        )}
        aria-hidden="true"
      />
      <span
        className="w-6 shrink-0 pt-0.5 font-display text-xl leading-none text-muted-foreground"
        aria-hidden="true"
      >
        {position}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <span className="text-lg leading-[1.15] font-semibold text-foreground">
          {exercise.name}
        </span>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="font-display text-xl leading-none text-foreground">
            {effort}
          </span>
          <span className="flex items-center gap-1 text-sm font-medium text-muted-foreground">
            <Zap className="size-3.5" />
            {exercise.restTimeInSeconds}s de descanso
          </span>
        </div>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-2 pr-1">
        <ExerciseHowToDialog exercise={exercise} />
        <ExerciseStatusButtons
          status={status}
          exerciseName={exercise.name}
          isDisabled={!canMarkStatus}
          onToggle={toggleStatus}
        />
      </div>
    </li>
  );
}
