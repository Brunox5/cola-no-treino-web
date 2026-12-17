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
import { Timer, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BottomNav } from "@/app/_components/bottom-nav";
import { resolveWorkoutCoverImage } from "@/app/_lib/workout-cover-images";
import { BackButton } from "./_components/back-button";
import { ExerciseCard } from "./_components/exercise-card";
import { StartWorkoutButton } from "./_components/start-workout-button";
import { CompleteWorkoutButton } from "./_components/complete-workout-button";
import { formatWorkoutDuration } from "./_lib/format-workout-duration";
import { WORKOUT_FEELING_OPTIONS } from "./_lib/workout-feeling";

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
    <div className="flex min-h-svh flex-col pb-28">
      <div className="flex items-center justify-between px-5 py-4">
        <BackButton />
        <h1 className="font-display text-xl text-foreground">
          {hasInProgressSession || hasCompletedSession
            ? "Treino de hoje"
            : WEEKDAY_TITLE_LABELS[weekDay]}
        </h1>
        <div className="size-9" />
      </div>

      <div className="px-5">
        <div className="relative flex min-h-[260px] w-full flex-col overflow-hidden rounded-lg p-4">
          {coverImageSrc && (
            <Image
              src={coverImageSrc}
              alt={name}
              fill
              className="pointer-events-none object-cover"
            />
          )}
          <div className="absolute inset-0 bg-linear-to-t from-scrim/95 via-scrim/60 to-scrim/10" />

          <div className="relative mt-auto flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <h2 className="font-display text-[26px] leading-[1.05] text-on-image">
                {name}
              </h2>
              <div className="flex items-center gap-4 text-sm font-medium text-on-image/80">
                <span className="flex items-center gap-1.5">
                  <Timer className="size-4" />
                  {durationInMinutes} min
                </span>
                <span className="flex items-center gap-1.5">
                  <Dumbbell className="size-4" />
                  {exercises.length} exercícios
                </span>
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
                variant="outline"
                disabled
                className="h-11 w-full bg-scrim/60 font-semibold text-on-image"
              >
                Disponível só no dia do treino
              </Button>
            )}
            {hasCompletedSession && (
              <Button
                variant="outline"
                disabled
                className="h-11 w-full bg-scrim/60 font-semibold text-on-image"
              >
                Treino concluído
              </Button>
            )}
          </div>
        </div>
      </div>

      {completedSession?.durationInSeconds !== undefined && (
        <div className="flex items-center gap-4 px-5 pt-4 text-sm font-semibold">
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Timer className="size-4" />
            {formatWorkoutDuration(completedSession.durationInSeconds)}
          </span>
          {completedFeelingLabel && (
            <span className="text-primary">{completedFeelingLabel}</span>
          )}
        </div>
      )}

      <ol className="flex flex-col px-5 pt-4">
        {exercises
          .sort((a, b) => a.order - b.order)
          .map((exercise, index) => (
            <ExerciseCard
              key={exercise.id}
              exercise={exercise}
              position={index + 1}
              canMarkStatus={hasInProgressSession}
            />
          ))}
      </ol>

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
