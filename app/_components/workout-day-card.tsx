import Image from "next/image";
import { Calendar, Check, Timer, Dumbbell } from "lucide-react";
import type { GetHomeData200TodayWorkoutDayWeekDay } from "@/app/_lib/api/fetch-generated";
import { resolveWorkoutCoverImage } from "@/app/_lib/workout-cover-images";

const WEEKDAY_LABELS: Record<string, string> = {
  MONDAY: "SEGUNDA",
  TUESDAY: "TERÇA",
  WEDNESDAY: "QUARTA",
  THURSDAY: "QUINTA",
  FRIDAY: "SEXTA",
  SATURDAY: "SÁBADO",
  SUNDAY: "DOMINGO",
};

interface WorkoutDayCardProps {
  name: string;
  weekDay: GetHomeData200TodayWorkoutDayWeekDay;
  estimatedDurationInSeconds: number;
  exercisesCount: number;
  coverImageUrl?: string;
  isCompleted?: boolean;
}

export function WorkoutDayCard({
  name,
  weekDay,
  estimatedDurationInSeconds,
  exercisesCount,
  coverImageUrl,
  isCompleted = false,
}: WorkoutDayCardProps) {
  const durationInMinutes = Math.round(estimatedDurationInSeconds / 60);
  const coverImageSrc = resolveWorkoutCoverImage(coverImageUrl);

  return (
    <div className="relative flex h-[200px] w-full flex-col items-start justify-between overflow-hidden rounded-xl p-5">
      {coverImageSrc && (
        <Image
          src={coverImageSrc}
          alt={name}
          fill
          className="pointer-events-none object-cover"
        />
      )}
      <div className="absolute inset-0 bg-scrim/40" />
      <div className="relative flex w-full items-start justify-between">
        <div className="flex items-center gap-1 rounded-full bg-on-image/16 px-2.5 py-1.5 backdrop-blur-sm">
          <Calendar className="size-3.5 text-on-image" />
          <span className="font-heading text-xs font-semibold uppercase text-on-image">
            {WEEKDAY_LABELS[weekDay]}
          </span>
        </div>
        {isCompleted && (
          <div className="flex animate-celebration-chip items-center gap-1.5 rounded-full bg-primary py-1.5 pr-3 pl-2 [animation-delay:0.5s]">
            <span className="flex size-4 items-center justify-center rounded-full bg-primary-foreground">
              <Check
                className="size-3 text-primary"
                strokeWidth={3.5}
                aria-hidden
              />
            </span>
            <span className="font-heading text-xs font-semibold uppercase text-primary-foreground">
              Finalizado
            </span>
          </div>
        )}
      </div>
      <div className="relative flex flex-col gap-2">
        <h3 className="font-heading text-2xl font-semibold leading-[1.05] text-on-image">
          {name}
        </h3>
        <div className="flex items-start gap-2">
          <div className="flex items-center gap-1">
            <Timer className="size-3.5 text-on-image/70" />
            <span className="font-heading text-xs text-on-image/70">
              {durationInMinutes}min
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Dumbbell className="size-3.5 text-on-image/70" />
            <span className="font-heading text-xs text-on-image/70">
              {exercisesCount} exercícios
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
