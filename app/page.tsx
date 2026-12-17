import { redirect } from "next/navigation";
import { authClient } from "@/app/_lib/auth-client";
import { APP_NAME } from "@/app/_lib/brand";
import { headers } from "next/headers";
import { getHomeData, getUserTrainData } from "./_lib/api/fetch-generated";
import dayjs from "dayjs";
import Image from "next/image";
import Link from "next/link";
import { BottomNav } from "./_components/bottom-nav";
import { ConsistencyTracker } from "./_components/consistency-tracker";
import { StreakCounter } from "./_components/streak-counter";
import { WorkoutDayCard } from "./_components/workout-day-card";

export default async function Home() {
  const session = await authClient.getSession({
    fetchOptions: {
      headers: await headers(),
    },
  });

  if (!session.data?.user) redirect("/auth");

  const today = dayjs();
  const [homeData, trainData] = await Promise.all([
    getHomeData(today.format("YYYY-MM-DD")),
    getUserTrainData(),
  ]);

  if (homeData.status !== 200) {
    redirect("/onboarding");
  }

  const needsOnboarding =
    !homeData.data.activeWorkoutPlanId ||
    (trainData.status === 200 && !trainData.data?.isOnboardingCompleted);
  if (needsOnboarding) redirect("/onboarding");

  const { todayWorkoutDay, workoutStreak, consistencyByDay } = homeData.data;
  const isTodayWorkoutCompleted =
    consistencyByDay[today.format("YYYY-MM-DD")]?.workoutDayCompleted ?? false;
  const userName = session.data.user.name?.split(" ")[0] ?? "";

  return (
    <div className="flex min-h-svh animate-in flex-col pb-28 duration-500 fade-in">
      <div className="relative flex h-[320px] shrink-0 flex-col justify-between overflow-hidden px-5 pb-6 pt-5">
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src="/covers/banner-home.jpg"
            alt=""
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-t from-scrim/95 via-scrim/25 to-scrim/10" />
        </div>

        <p className="relative font-display text-xl leading-[1.15] text-on-image">
          {APP_NAME}
        </p>

        <div className="relative flex items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <p className="text-sm text-on-image/80">Bora treinar hoje?</p>
            <h1 className="font-display text-[32px] leading-none text-on-image">
              Olá, {userName}
            </h1>
          </div>
          <StreakCounter value={workoutStreak} />
        </div>

        <div
          className="neon-line absolute inset-x-0 bottom-0 h-0.5"
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-col gap-4 px-5 pt-7">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-xl text-foreground">Consistência</h2>
          <Link
            href="/stats"
            className="text-sm font-semibold text-primary hover:underline"
          >
            Ver histórico
          </Link>
        </div>

        <ConsistencyTracker consistencyByDay={consistencyByDay} today={today} />
      </div>

      {todayWorkoutDay && (
        <div className="flex flex-col gap-4 px-5 pt-8">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-xl text-foreground">
              Treino de hoje
            </h2>
            <Link
              href={`/workout-plans/${homeData.data.activeWorkoutPlanId}`}
              className="text-sm font-semibold text-primary hover:underline"
            >
              Ver treinos
            </Link>
          </div>

          <Link
            href={`/workout-plans/${todayWorkoutDay.workoutPlanId}/days/${todayWorkoutDay.id}`}
          >
            <WorkoutDayCard
              name={todayWorkoutDay.name}
              weekDay={todayWorkoutDay.weekDay}
              estimatedDurationInSeconds={
                todayWorkoutDay.estimatedDurationInSeconds
              }
              exercisesCount={todayWorkoutDay.exercisesCount}
              coverImageUrl={todayWorkoutDay.coverImageUrl}
              isCompleted={isTodayWorkoutCompleted}
            />
          </Link>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
