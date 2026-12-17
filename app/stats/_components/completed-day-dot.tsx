"use client";

import dayjs from "dayjs";
import "dayjs/locale/pt-br";
import { Clock } from "lucide-react";

import type { GetStats200ConsistencyByDay } from "@/app/_lib/api/fetch-generated";
import { formatDuration } from "@/app/_lib/format-duration";
import { WORKOUT_FEELING_OPTIONS } from "@/app/workout-plans/[id]/days/[dayId]/_lib/workout-feeling";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type CompletedSession =
  GetStats200ConsistencyByDay[string]["completedSessions"][number];

interface CompletedDayDotProps {
  date: string;
  sessions: CompletedSession[];
}

export function CompletedDayDot({ date, sessions }: CompletedDayDotProps) {
  const formattedDate = dayjs(date).locale("pt-br").format("dddd, D [de] MMMM");
  const dateLabel =
    formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Ver treino de ${dateLabel}`}
          className="size-5 rounded-md bg-primary p-0 hover:bg-primary/80"
        />
      </DialogTrigger>
      <DialogContent className="max-h-[90svh] overflow-y-auto rounded-2xl">
        <DialogHeader className="text-left">
          <DialogTitle className="pr-6 font-heading">{dateLabel}</DialogTitle>
          <DialogDescription>Treino do dia</DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3">
          {sessions.map((session) => {
            const feeling = WORKOUT_FEELING_OPTIONS.find(
              (option) => option.value === session.feeling,
            );

            return (
              <div
                key={session.id}
                className="surface-card flex flex-col gap-4 rounded-xl border border-border p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-primary/8 p-2.5">
                    <Clock className="size-4 text-primary" />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <p className="font-heading text-xs text-muted-foreground">
                      Tempo total de treino
                    </p>
                    <p className="font-heading text-xl font-semibold leading-[1.15] text-foreground">
                      {formatDuration(session.durationInSeconds)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-0.5 rounded-lg bg-primary/8 px-3 py-2">
                  <p className="font-heading text-xs text-muted-foreground">
                    Como foi o treino
                  </p>
                  <p className="font-heading text-sm font-semibold text-foreground">
                    {feeling ? feeling.label : "Sem avaliação"}
                  </p>
                  {feeling && (
                    <p className="font-heading text-xs text-muted-foreground">
                      {feeling.description}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
