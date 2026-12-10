import { redirect } from "next/navigation";
import { authClient } from "@/app/_lib/auth-client";
import { headers } from "next/headers";
import { getHomeData, getUserTrainData } from "@/app/_lib/api/fetch-generated";
import dayjs from "dayjs";
import { OnboardingWizard } from "./_components/onboarding-wizard";

export default async function OnboardingPage() {
  const session = await authClient.getSession({
    fetchOptions: {
      headers: await headers(),
    },
  });

  if (!session.data?.user) redirect("/auth");

  const [homeData, trainData] = await Promise.all([
    getHomeData(dayjs().format("YYYY-MM-DD")),
    getUserTrainData(),
  ]);

  if (
    homeData.status === 200 &&
    trainData.status === 200 &&
    homeData.data.activeWorkoutPlanId &&
    trainData.data?.isOnboardingCompleted
  ) {
    redirect("/");
  }

  const savedTrainData = trainData.status === 200 ? trainData.data : null;
  const toInputValue = (value: number | null | undefined) =>
    value === null || value === undefined ? "" : String(value);

  return (
    <OnboardingWizard
      userName={session.data.user.name?.split(" ")[0] ?? ""}
      initialValues={{
        weightInKg: toInputValue(
          savedTrainData?.weightInGrams
            ? savedTrainData.weightInGrams / 1000
            : null,
        ),
        heightInCentimeters: toInputValue(savedTrainData?.heightInCentimeters),
        age: toInputValue(savedTrainData?.age),
        bodyFatPercentage: toInputValue(savedTrainData?.bodyFatPercentage),
      }}
    />
  );
}
