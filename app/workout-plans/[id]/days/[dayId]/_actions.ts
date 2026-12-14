"use server";

import dayjs from "dayjs";
import { revalidatePath } from "next/cache";
import {
  startWorkoutSession,
  updateWorkoutSession,
  type UpdateWorkoutSessionBody,
} from "@/app/_lib/api/fetch-generated";

export async function startWorkoutAction(
  workoutPlanId: string,
  workoutDayId: string,
) {
  await startWorkoutSession(workoutPlanId, workoutDayId, {
    date: dayjs().format("YYYY-MM-DD"),
  });
  revalidatePath(`/workout-plans/${workoutPlanId}/days/${workoutDayId}`);
}

export async function completeWorkoutAction(
  workoutPlanId: string,
  workoutDayId: string,
  sessionId: string,
  summary: Omit<UpdateWorkoutSessionBody, "completedAt">,
) {
  const response = await updateWorkoutSession(
    workoutPlanId,
    workoutDayId,
    sessionId,
    {
      completedAt: dayjs().toISOString(),
      ...summary,
    },
  );

  if (response.status !== 200) {
    return { hasError: true };
  }

  return { hasError: false };
}
