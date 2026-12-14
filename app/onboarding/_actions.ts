"use server";

import { revalidatePath } from "next/cache";

import { completeOnboarding } from "@/app/_lib/api/fetch-generated";

import {
  onboardingSchema,
  toCompleteOnboardingBody,
  type OnboardingFormValues,
} from "./_lib/onboarding-schema";

interface CompleteOnboardingActionResult {
  errorMessage: string | null;
}

export async function completeOnboardingAction(
  values: OnboardingFormValues,
): Promise<CompleteOnboardingActionResult> {
  const parsedValues = onboardingSchema.safeParse(values);

  if (!parsedValues.success) {
    return { errorMessage: "Revise suas respostas e tente novamente." };
  }

  const response = await completeOnboarding(
    toCompleteOnboardingBody(parsedValues.data),
  );

  if (response.status !== 200) {
    return {
      errorMessage: "Não foi possível montar seu treino. Tente novamente.",
    };
  }

  revalidatePath("/", "layout");

  return { errorMessage: null };
}
