"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm, useWatch } from "react-hook-form";

import { Form } from "@/components/ui/form";

import { completeOnboardingAction } from "../_actions";
import {
  EXPERIENCE_QUESTION,
  GOAL_FOCUS_QUESTIONS,
  GOAL_QUESTION,
  LOCATION_QUESTION,
} from "../_lib/onboarding-options";
import {
  onboardingSchema,
  type OnboardingChoiceField,
  type OnboardingFormValues,
} from "../_lib/onboarding-schema";
import { BodyStep } from "./body-step";
import { ChoiceStep } from "./choice-step";
import { GeneratingStep } from "./generating-step";
import { InjuriesStep } from "./injuries-step";
import { RoutineStep } from "./routine-step";
import { WelcomeStep } from "./welcome-step";
import { WizardHeader } from "./wizard-header";

const WIZARD_STEPS = [
  "welcome",
  "experience",
  "goal",
  "goalFocus",
  "routine",
  "location",
  "injuries",
  "body",
] as const;

type WizardStep = (typeof WIZARD_STEPS)[number];

export interface OnboardingInitialValues {
  weightInKg: string;
  heightInCentimeters: string;
  age: string;
  bodyFatPercentage: string;
}

interface OnboardingWizardProps {
  userName: string;
  initialValues: OnboardingInitialValues;
}

export function OnboardingWizard({
  userName,
  initialValues,
}: OnboardingWizardProps) {
  const router = useRouter();
  const [stepIndex, setStepIndex] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [hasFinished, setHasFinished] = useState(false);
  const [isSubmitting, startSubmitTransition] = useTransition();

  const form = useForm<OnboardingFormValues>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      goalFocus: "",
      trainingDaysPerWeek: 3,
      sessionDurationInMinutes: 60,
      injuries: [],
      ...initialValues,
    },
  });

  const currentStep: WizardStep = WIZARD_STEPS[stepIndex];
  const selectedGoal = useWatch({
    control: form.control,
    name: "trainingGoal",
  });
  const progressValue = (stepIndex / (WIZARD_STEPS.length - 1)) * 100;

  const goToNextStep = () =>
    setStepIndex((index) => Math.min(index + 1, WIZARD_STEPS.length - 1));

  const goToPreviousStep = () => {
    setErrorMessage(null);
    setStepIndex((index) => Math.max(index - 1, 0));
  };

  const selectChoice = (name: OnboardingChoiceField, value: string) => {
    if (name === "trainingGoal" && value !== selectedGoal) {
      form.setValue("goalFocus", "");
    }
    form.setValue(name, value as never, { shouldValidate: true });
    goToNextStep();
  };

  const onSubmit = (values: OnboardingFormValues) => {
    setErrorMessage(null);
    startSubmitTransition(async () => {
      const result = await completeOnboardingAction(values);

      if (result.errorMessage) {
        setErrorMessage(result.errorMessage);
        return;
      }

      setHasFinished(true);
      router.replace("/");
      router.refresh();
    });
  };

  const isGenerating = isSubmitting || hasFinished;

  return (
    <div className="flex min-h-svh flex-col gap-8 bg-background px-5 pb-10 pt-5">
      {isGenerating ? (
        <GeneratingStep />
      ) : (
        <>
          <WizardHeader
            progressValue={progressValue}
            canGoBack={stepIndex > 0}
            onBack={goToPreviousStep}
          />
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="flex flex-1 flex-col"
            >
              {currentStep === "welcome" && (
                <WelcomeStep userName={userName} onStart={goToNextStep} />
              )}
              {currentStep === "experience" && (
                <ChoiceStep
                  control={form.control}
                  name="experienceLevel"
                  question={EXPERIENCE_QUESTION}
                  onSelect={(value) => selectChoice("experienceLevel", value)}
                />
              )}
              {currentStep === "goal" && (
                <ChoiceStep
                  control={form.control}
                  name="trainingGoal"
                  question={GOAL_QUESTION}
                  onSelect={(value) => selectChoice("trainingGoal", value)}
                />
              )}
              {currentStep === "goalFocus" && selectedGoal && (
                <ChoiceStep
                  control={form.control}
                  name="goalFocus"
                  question={GOAL_FOCUS_QUESTIONS[selectedGoal]}
                  onSelect={(value) => selectChoice("goalFocus", value)}
                />
              )}
              {currentStep === "routine" && (
                <RoutineStep control={form.control} onNext={goToNextStep} />
              )}
              {currentStep === "location" && (
                <ChoiceStep
                  control={form.control}
                  name="trainingLocation"
                  question={LOCATION_QUESTION}
                  onSelect={(value) => selectChoice("trainingLocation", value)}
                />
              )}
              {currentStep === "injuries" && (
                <InjuriesStep control={form.control} onNext={goToNextStep} />
              )}
              {currentStep === "body" && (
                <BodyStep
                  control={form.control}
                  isSubmitting={isSubmitting}
                  errorMessage={errorMessage}
                />
              )}
            </form>
          </Form>
        </>
      )}
    </div>
  );
}
