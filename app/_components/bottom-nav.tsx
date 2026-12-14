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
      className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-center gap-6 rounded-t-[20px] border border-border bg-background px-6 py-4"
    >
      <BottomNavItem
        href="/"
        label="Início"
        icon={House}
        isActive={activePage === "home"}
      />
      <BottomNavItem
        href={planHref}
        label="Calendário"
        icon={Calendar}
        isActive={activePage === "calendar"}
      />
      <BottomNavTodayButton href={todayHref} />
      <BottomNavItem
        href="/stats"
        label="Estatísticas"
        icon={ChartNoAxesColumn}
        isActive={activePage === "stats"}
      />
      <BottomNavItem
        href="/profile"
        label="Perfil"
        icon={UserRound}
        isActive={activePage === "profile"}
      />
    </nav>
  );
}
