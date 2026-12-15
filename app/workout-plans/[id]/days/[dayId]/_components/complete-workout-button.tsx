"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import dayjs from "dayjs";
import { Check, Clock, Minus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import type { UpdateWorkoutSessionBodyExerciseResultsItem } from "@/app/_lib/api/fetch-generated";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { cn } from "@/lib/utils";

import { completeWorkoutAction } from "../_actions";
import { readExerciseStatus } from "../_hooks/use-exercise-status";
import { formatWorkoutDuration } from "../_lib/format-workout-duration";
import {
  WORKOUT_FEELING_OPTIONS,
  WORKOUT_FEELING_VALUES,
} from "../_lib/workout-feeling";
import { WorkoutCelebration } from "./workout-celebration";

const formSchema = z.object({
  feeling: z.enum(WORKOUT_FEELING_VALUES, {
    message: "Escolha como foi o treino.",
  }),
});

type FormValues = z.infer<typeof formSchema>;

interface WorkoutSummary {
  durationInSeconds: number;
  finishedAtLabel: string;
  exerciseResults: UpdateWorkoutSessionBodyExerciseResultsItem[];
}

interface CelebrationData {
  durationLabel?: string;
  doneCount: number;
  feelingLabel?: string;
}

interface CompleteWorkoutButtonProps {
  workoutPlanId: string;
  workoutDayId: string;
  sessionId: string;
  startedAt?: string;
  exerciseIds: string[];
}

export function CompleteWorkoutButton({
  workoutPlanId,
  workoutDayId,
  sessionId,
  startedAt,
  exerciseIds,
}: CompleteWorkoutButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [summary, setSummary] = useState<WorkoutSummary | null>(null);
  const [hasError, setHasError] = useState(false);
  const [celebration, setCelebration] = useState<CelebrationData | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const buildSummary = (): WorkoutSummary => {
    const finishedAt = dayjs();
    const exerciseResults = exerciseIds.flatMap((workoutExerciseId) => {
      const status = readExerciseStatus(workoutExerciseId);
      if (status === "pending") return [];
      return [
        {
          workoutExerciseId,
          status: status === "done" ? ("DONE" as const) : ("FAILED" as const),
        },
      ];
    });

    return {
      durationInSeconds: startedAt
        ? finishedAt.diff(dayjs(startedAt), "second")
        : 0,
      finishedAtLabel: finishedAt.format("HH:mm"),
      exerciseResults,
    };
  };

  const handleOpenChange = (nextIsOpen: boolean) => {
    if (nextIsOpen) {
      setSummary(buildSummary());
      setHasError(false);
      form.reset();
    }
    setIsOpen(nextIsOpen);
  };

  const onSubmit = (values: FormValues) => {
    if (!summary) return;
    startTransition(async () => {
      const result = await completeWorkoutAction(
        workoutPlanId,
        workoutDayId,
        sessionId,
        {
          feeling: values.feeling,
          exerciseResults: summary.exerciseResults,
        },
      );
      if (result.hasError) {
        setHasError(true);
        return;
      }
      setIsOpen(false);
      setCelebration({
        durationLabel: startedAt
          ? formatWorkoutDuration(summary.durationInSeconds)
          : undefined,
        doneCount: summary.exerciseResults.filter(
          (exerciseResult) => exerciseResult.status === "DONE",
        ).length,
        feelingLabel: WORKOUT_FEELING_OPTIONS.find(
          (option) => option.value === values.feeling,
        )?.label,
      });
    });
  };

  const handleContinue = () => {
    router.push("/");
  };

  const doneCount =
    summary?.exerciseResults.filter((result) => result.status === "DONE")
      .length ?? 0;
  const failedCount =
    summary?.exerciseResults.filter((result) => result.status === "FAILED")
      .length ?? 0;
  const pendingCount = exerciseIds.length - doneCount - failedCount;

  return (
    <>
      <Dialog open={isOpen} onOpenChange={handleOpenChange}>
        <DialogTrigger asChild>
          <Button
            variant="outline"
            className="w-full rounded-full py-3 font-heading text-sm font-semibold"
          >
            Marcar como concluído
          </Button>
        </DialogTrigger>
        <DialogContent className="rounded-2xl">
          <DialogHeader className="text-left">
            <DialogTitle className="font-heading">
              Treino finalizado!
            </DialogTitle>
            <DialogDescription>
              Confira o resumo e diga como foi para acompanharmos sua evolução.
            </DialogDescription>
          </DialogHeader>

          {summary && (
            <div className="flex flex-col gap-3">
              {startedAt && (
                <div className="flex items-center gap-3 rounded-xl bg-muted p-4">
                  <Clock className="size-5 text-primary" />
                  <div className="flex flex-col">
                    <span className="font-heading text-2xl font-semibold text-foreground">
                      {formatWorkoutDuration(summary.durationInSeconds)}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Terminou às {summary.finishedAtLabel}
                    </span>
                  </div>
                </div>
              )}
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-1 text-success">
                  <Check className="size-3.5" />
                  {doneCount} feitos
                </span>
                <span className="flex items-center gap-1 rounded-full bg-destructive/10 px-2.5 py-1 text-destructive">
                  <Minus className="size-3.5" />
                  {failedCount} não conseguiu
                </span>
                {pendingCount > 0 && (
                  <span className="rounded-full bg-muted px-2.5 py-1 text-muted-foreground">
                    {pendingCount} sem marcação
                  </span>
                )}
              </div>
            </div>
          )}

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="flex flex-col gap-5"
            >
              <FormField
                control={form.control}
                name="feeling"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-heading">
                      Como foi o treino?
                    </FormLabel>
                    <FormControl>
                      <div role="radiogroup" className="grid grid-cols-3 gap-2">
                        {WORKOUT_FEELING_OPTIONS.map((option) => {
                          const isSelected = field.value === option.value;
                          return (
                            <Button
                              key={option.value}
                              type="button"
                              variant={isSelected ? "default" : "outline"}
                              role="radio"
                              aria-checked={isSelected}
                              onClick={() => field.onChange(option.value)}
                              className="flex h-auto flex-col gap-1 whitespace-normal rounded-xl px-2 py-3"
                            >
                              <span className="flex items-center gap-1 font-heading text-sm font-semibold">
                                {isSelected && <Check className="size-3.5" />}
                                {option.label}
                              </span>
                              <span
                                className={cn(
                                  "text-[11px] font-normal leading-tight",
                                  isSelected
                                    ? "text-foreground/80"
                                    : "text-muted-foreground",
                                )}
                              >
                                {option.description}
                              </span>
                            </Button>
                          );
                        })}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {hasError && (
                <p className="text-sm text-destructive">
                  Não foi possível salvar. Tente novamente.
                </p>
              )}

              <DialogFooter className="gap-2 sm:flex-col">
                <Button
                  type="submit"
                  disabled={isPending}
                  className="w-full rounded-full font-heading font-semibold"
                >
                  {isPending ? "Salvando..." : "Salvar e concluir"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
      {celebration && (
        <WorkoutCelebration
          durationLabel={celebration.durationLabel}
          doneCount={celebration.doneCount}
          totalCount={exerciseIds.length}
          feelingLabel={celebration.feelingLabel}
          onContinue={handleContinue}
        />
      )}
    </>
  );
}
