"use client";

import { Timer, Zap } from "lucide-react";

import type { GetWorkoutDay200ExercisesItem } from "@/app/_lib/api/fetch-generated";
import { cn } from "@/lib/utils";

import { useExerciseStatus } from "../_hooks/use-exercise-status";
import { ExerciseHowToDialog } from "./exercise-how-to-dialog";
import { ExerciseStatusButtons } from "./exercise-status-buttons";

interface ExerciseCardProps {
  exercise: GetWorkoutDay200ExercisesItem;
  canMarkStatus: boolean;
}

export function ExerciseCard({ exercise, canMarkStatus }: ExerciseCardProps) {
  const hasDuration = exercise.durationInSeconds !== undefined;
  const { status, toggleStatus } = useExerciseStatus(exercise.id);

  return (
    <div
      className={cn(
        "glass-card flex items-start justify-between gap-3 rounded-xl border border-border p-5 transition-colors duration-300",
        status === "done" &&
          "animate-exercise-done border-success bg-success/10",
        status === "failed" &&
          "animate-exercise-failed border-destructive bg-destructive/10",
      )}
    >
      <div className="flex min-w-0 flex-col gap-3">
        <span className="font-heading text-base font-semibold text-foreground">
          {exercise.name}
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-full bg-muted px-2.5 py-1 font-heading text-xs font-semibold uppercase text-muted-foreground">
            {exercise.sets} séries
          </span>
          {hasDuration ? (
            <span className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 font-heading text-xs font-semibold uppercase text-muted-foreground">
              <Timer className="size-3.5" />
              {exercise.durationInSeconds}s
            </span>
          ) : (
            <span className="rounded-full bg-muted px-2.5 py-1 font-heading text-xs font-semibold uppercase text-muted-foreground">
              {exercise.reps} reps
            </span>
          )}
          <span className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 font-heading text-xs font-semibold uppercase text-muted-foreground">
            <Zap className="size-3.5" />
            {exercise.restTimeInSeconds}s
          </span>
        </div>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-2">
        <ExerciseHowToDialog exercise={exercise} />
        <ExerciseStatusButtons
          status={status}
          exerciseName={exercise.name}
          isDisabled={!canMarkStatus}
          onToggle={toggleStatus}
        />
      </div>
    </div>
  );
}
