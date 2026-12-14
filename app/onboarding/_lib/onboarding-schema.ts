import { z } from "zod";

import type {
  CompleteOnboardingBodyExperienceLevel,
  CompleteOnboardingBodyInjuriesItem,
  CompleteOnboardingBodyTrainingGoal,
  CompleteOnboardingBodyTrainingLocation,
} from "@/app/_lib/api/fetch-generated";

const EXPERIENCE_LEVELS = [
  "BEGINNER",
  "INTERMEDIATE",
  "ADVANCED",
] as const satisfies readonly CompleteOnboardingBodyExperienceLevel[];

const TRAINING_GOALS = [
  "HYPERTROPHY",
  "MOBILITY",
  "WEIGHT_LOSS",
  "REHABILITATION",
  "PERFORMANCE",
] as const satisfies readonly CompleteOnboardingBodyTrainingGoal[];

const TRAINING_LOCATIONS = [
  "GYM",
  "HOME_EQUIPMENT",
  "BODYWEIGHT",
] as const satisfies readonly CompleteOnboardingBodyTrainingLocation[];

const BODY_REGIONS = [
  "NECK",
  "SHOULDER",
  "ELBOW",
  "WRIST",
  "LOWER_BACK",
  "HIP",
  "KNEE",
  "ANKLE",
] as const satisfies readonly CompleteOnboardingBodyInjuriesItem[];

const parseDecimal = (value: string) => Number(value.replace(",", "."));

const numberInRange = (min: number, max: number, message: string) =>
  z
    .string()
    .trim()
    .min(1, { message })
    .refine(
      (value) => {
        const parsed = parseDecimal(value);
        return Number.isFinite(parsed) && parsed >= min && parsed <= max;
      },
      { message },
    );

export const onboardingSchema = z.object({
  experienceLevel: z.enum(EXPERIENCE_LEVELS, {
    message: "Escolha seu nível de experiência.",
  }),
  trainingGoal: z.enum(TRAINING_GOALS, {
    message: "Escolha seu objetivo.",
  }),
  goalFocus: z.string().min(1, { message: "Escolha uma opção." }),
  trainingDaysPerWeek: z.number().int().min(2).max(6),
  sessionDurationInMinutes: z.number().int().min(20).max(120),
  trainingLocation: z.enum(TRAINING_LOCATIONS, {
    message: "Escolha onde você vai treinar.",
  }),
  injuries: z.array(z.enum(BODY_REGIONS)),
  weightInKg: numberInRange(25, 350, "Informe um peso entre 25 e 350 kg."),
  heightInCentimeters: numberInRange(
    100,
    250,
    "Informe uma altura entre 100 e 250 cm.",
  ),
  age: numberInRange(14, 100, "Informe uma idade entre 14 e 100 anos."),
  bodyFatPercentage: z
    .string()
    .trim()
    .refine(
      (value) => {
        if (value === "") return true;
        const parsed = parseDecimal(value);
        return Number.isFinite(parsed) && parsed >= 3 && parsed <= 70;
      },
      { message: "Informe um valor entre 3 e 70%, ou deixe em branco." },
    ),
});

export type OnboardingFormValues = z.infer<typeof onboardingSchema>;

export type OnboardingChoiceField =
  | "experienceLevel"
  | "trainingGoal"
  | "goalFocus"
  | "trainingLocation";

export const toCompleteOnboardingBody = (values: OnboardingFormValues) => ({
  experienceLevel: values.experienceLevel,
  trainingGoal: values.trainingGoal,
  goalFocus: values.goalFocus,
  trainingDaysPerWeek: values.trainingDaysPerWeek,
  sessionDurationInMinutes: values.sessionDurationInMinutes,
  trainingLocation: values.trainingLocation,
  injuries: values.injuries,
  weightInGrams: Math.round(parseDecimal(values.weightInKg) * 1000),
  heightInCentimeters: Math.round(parseDecimal(values.heightInCentimeters)),
  age: Math.round(parseDecimal(values.age)),
  bodyFatPercentage:
    values.bodyFatPercentage === ""
      ? undefined
      : Math.round(parseDecimal(values.bodyFatPercentage)),
});
