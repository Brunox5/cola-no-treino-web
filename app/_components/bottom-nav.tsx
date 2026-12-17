import dayjs from "dayjs";
import { Calendar, ChartNoAxesColumn, House, UserRound } from "lucide-react";

import { getHomeData } from "@/app/_lib/api/fetch-generated";

import { BottomNavItem } from "./bottom-nav-item";
import { BottomNavTodayButton } from "./bottom-nav-today-button";

interface BottomNavProps {
  activePage?: "home" | "calendar" | "stats" | "profile";
}

export async function BottomNav({ activePage = "home" }: BottomNavProps) {
  const homeData = await getHomeData(dayjs().format("YYYY-MM-DD"));

  const activeWorkoutPlanId =
    homeData.status === 200 ? homeData.data.activeWorkoutPlanId : null;
  const todayWorkoutDay =
    homeData.status === 200 ? homeData.data.todayWorkoutDay : null;

  const planHref = activeWorkoutPlanId
    ? `/workout-plans/${activeWorkoutPlanId}`
    : "/";
  const todayHref =
    activeWorkoutPlanId && todayWorkoutDay && !todayWorkoutDay.isRest
      ? `${planHref}/days/${todayWorkoutDay.id}`
      : planHref;

  return (
    <nav
      data-slot="bottom-nav"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background"
    >
      <div className="mx-auto flex max-w-[480px] items-end justify-between px-2">
        <BottomNavItem
          href="/"
          label="Início"
          icon={House}
          isActive={activePage === "home"}
        />
        <BottomNavItem
          href={planHref}
          label="Plano"
          icon={Calendar}
          isActive={activePage === "calendar"}
        />
        <BottomNavTodayButton href={todayHref} />
        <BottomNavItem
          href="/stats"
          label="Evolução"
          icon={ChartNoAxesColumn}
          isActive={activePage === "stats"}
        />
        <BottomNavItem
          href="/profile"
          label="Perfil"
          icon={UserRound}
          isActive={activePage === "profile"}
        />
      </div>
    </nav>
  );
}
