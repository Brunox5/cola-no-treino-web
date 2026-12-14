import { redirect } from "next/navigation";
import { authClient } from "@/app/_lib/auth-client";
import { headers } from "next/headers";
import {
  getWorkoutDay,
  getHomeData,
  getUserTrainData,
} from "@/app/_lib/api/fetch-generated";
import dayjs from "dayjs";
import Image from "next/image";
import { Calendar, Timer, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BottomNav } from "@/app/_components/bottom-nav";
import { resolveWorkoutCoverImage } from "@/app/_lib/workout-cover-images";
import { BackButton } from "./_components/back-button";
import { ExerciseCard } from "./_components/exercise-card";
import { StartWorkoutButton } from "./_components/start-workout-button";
import { CompleteWorkoutButton } from "./_components/complete-workout-button";
import { formatWorkoutDuration } from "./_lib/format-workout-duration";
import { WORKOUT_FEELING_OPTIONS } from "./_lib/workout-feeling";

const WEEKDAY_LABELS: Record<string, string> = {
  MONDAY: "SEGUNDA",
  TUESDAY: "TERÇA",
  WEDNESDAY: "QUARTA",
  THURSDAY: "QUINTA",
  FRIDAY: "SEXTA",
  SATURDAY: "SÁBADO",
  SUNDAY: "DOMINGO",
};

const WEEKDAY_TITLE_LABELS: Record<string, string> = {
  MONDAY: "Segunda",
  TUESDAY: "Terça",
  WEDNESDAY: "Quarta",
  THURSDAY: "Quinta",
  FRIDAY: "Sexta",
  SATURDAY: "Sábado",
  SUNDAY: "Domingo",
};

export default async function WorkoutDayPage({
  params,
}: {
  params: Promise<{ id: string; dayId: string }>;
}) {
  const session = await authClient.getSession({
    fetchOptions: {
      headers: await headers(),
    },
  });

  if (!session.data?.user) redirect("/auth");

  const { id: workoutPlanId, dayId } = await params;
  const today = dayjs().format("YYYY-MM-DD");
  const [workoutDayData, homeData, trainData] = await Promise.all([
    getWorkoutDay(workoutPlanId, dayId, { date: today }),
    getHomeData(today),
    getUserTrainData(),
  ]);

  const needsOnboarding =
    (homeData.status === 200 && !homeData.data.activeWorkoutPlanId) ||
    (trainData.status === 200 && !trainData.data);
  if (needsOnboarding) redirect("/onboarding");

  if (workoutDayData.status !== 200) redirect("/");

  const {
    name,
    weekDay,
    isToday,
    estimatedDurationInSeconds,
    exercises,
    sessions,
    coverImageUrl,
  } = workoutDayData.data;

  const durationInMinutes = Math.round(estimatedDurationInSeconds / 60);
  const coverImageSrc = resolveWorkoutCoverImage(coverImageUrl);

  const inProgressSession = sessions.find((s) => s.startedAt && !s.completedAt);
  const completedSession = sessions.find((s) => s.completedAt);
  const hasInProgressSession = !!inProgressSession;
  const hasCompletedSession = !!completedSession;
  const completedFeelingLabel = WORKOUT_FEELING_OPTIONS.find(
    (option) => option.value === completedSession?.feeling,
  )?.label;

  return (
    <div className="flex min-h-svh flex-col pb-24">
      <div className="flex items-center justify-between px-5 py-4">
        <BackButton />
        <h1 className="font-heading text-lg font-semibold text-foreground">
          {hasInProgressSession || hasCompletedSession
            ? "Treino de Hoje"
            : WEEKDAY_TITLE_LABELS[weekDay]}
        </h1>
        <div className="size-6" />
      </div>

      <div className="px-5">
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

          <div className="relative">
            <div className="flex items-center gap-1 rounded-full bg-on-image/16 px-2.5 py-1.5 backdrop-blur-sm">
              <Calendar className="size-3.5 text-on-image" />
              <span className="font-heading text-xs font-semibold uppercase text-on-image">
                {WEEKDAY_LABELS[weekDay]}
              </span>
            </div>
          </div>

          <div className="relative flex w-full items-end justify-between">
            <div className="flex flex-col gap-2">
              <h2 className="font-heading text-2xl font-semibold leading-[1.05] text-on-image">
                {name}
              </h2>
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
                    {exercises.length} exercícios
                  </span>
                </div>
              </div>
            </div>

            {!hasInProgressSession && !hasCompletedSession && isToday && (
              <StartWorkoutButton
                workoutPlanId={workoutPlanId}
                workoutDayId={dayId}
              />
            )}
            {!hasInProgressSession && !hasCompletedSession && !isToday && (
              <Button
                variant="ghost"
                disabled
                className="rounded-full px-4 py-2 font-heading text-sm font-semibold text-on-image/70 hover:bg-transparent hover:text-on-image/70"
              >
                Disponível só no dia do treino
              </Button>
            )}
            {hasCompletedSession && (
              <Button
                variant="ghost"
                disabled
                className="rounded-full px-4 py-2 font-heading text-sm font-semibold text-on-image/70 hover:bg-transparent hover:text-on-image/70"
              >
                Concluído!
              </Button>
            )}
          </div>
        </div>
      </div>

      {completedSession?.durationInSeconds !== undefined && (
        <div className="flex flex-wrap items-center gap-2 px-5 pt-4">
          <span className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 font-heading text-xs font-semibold uppercase text-muted-foreground">
            <Timer className="size-3.5" />
            {formatWorkoutDuration(completedSession.durationInSeconds)}
          </span>
          {completedFeelingLabel && (
            <span className="rounded-full bg-primary/10 px-2.5 py-1 font-heading text-xs font-semibold uppercase text-primary">
              {completedFeelingLabel}
            </span>
          )}
        </div>
      )}

      <div className="flex flex-col gap-3 px-5 pt-5">
        {exercises
          .sort((a, b) => a.order - b.order)
          .map((exercise) => (
            <ExerciseCard
              key={exercise.id}
              exercise={exercise}
              canMarkStatus={hasInProgressSession}
            />
          ))}
      </div>

      {hasInProgressSession && inProgressSession && (
        <div className="px-5 pt-5">
          <CompleteWorkoutButton
            workoutPlanId={workoutPlanId}
            workoutDayId={dayId}
            sessionId={inProgressSession.id}
            startedAt={inProgressSession.startedAtDateTime}
            exerciseIds={exercises.map((exercise) => exercise.id)}
          />
        </div>
      )}

      <BottomNav activePage="calendar" />
    </div>
  );
}
