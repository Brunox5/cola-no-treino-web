import Image from "next/image";
import { Check, Timer, Dumbbell } from "lucide-react";
import type { GetHomeData200TodayWorkoutDayWeekDay } from "@/app/_lib/api/fetch-generated";
import { resolveWorkoutCoverImage } from "@/app/_lib/workout-cover-images";

const WEEKDAY_LABELS: Record<string, string> = {
  MONDAY: "Segunda",
  TUESDAY: "Terça",
  WEDNESDAY: "Quarta",
  THURSDAY: "Quinta",
  FRIDAY: "Sexta",
  SATURDAY: "Sábado",
  SUNDAY: "Domingo",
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
    <div className="relative flex h-[220px] w-full flex-col items-start justify-between overflow-hidden rounded-lg p-4">
      {coverImageSrc && (
        <Image
          src={coverImageSrc}
          alt={name}
          fill
          className="pointer-events-none object-cover"
        />
      )}
      <div className="absolute inset-0 bg-linear-to-t from-scrim/90 via-scrim/30 to-scrim/10" />
      <div className="relative flex w-full items-start justify-between">
        <span className="rounded-sm bg-scrim/80 px-2.5 py-1 text-sm font-semibold text-on-image">
          {WEEKDAY_LABELS[weekDay]}
        </span>
        {isCompleted && (
          <span className="flex animate-celebration-chip items-center gap-1.5 rounded-sm border border-primary bg-scrim/80 py-1 pr-2.5 pl-2 text-sm font-semibold text-primary [animation-delay:0.5s]">
            <Check className="size-4" strokeWidth={3.5} aria-hidden />
            Finalizado
          </span>
        )}
      </div>
      <div className="relative flex flex-col gap-2">
        <h3 className="font-display text-[26px] leading-[1.05] text-on-image">
          {name}
        </h3>
        <div className="flex items-center gap-4 text-sm font-medium text-on-image/80">
          <span className="flex items-center gap-1.5">
            <Timer className="size-4" />
            {durationInMinutes} min
          </span>
          <span className="flex items-center gap-1.5">
            <Dumbbell className="size-4" />
            {exercisesCount} exercícios
          </span>
        </div>
      </div>
    </div>
  );
}
