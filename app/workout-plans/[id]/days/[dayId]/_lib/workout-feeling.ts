import type { UpdateWorkoutSessionBodyFeeling } from "@/app/_lib/api/fetch-generated";

export const WORKOUT_FEELING_VALUES = [
  "HEAVY",
  "JUST_RIGHT",
  "LIGHT",
] as const satisfies readonly UpdateWorkoutSessionBodyFeeling[];

export type WorkoutFeelingValue = (typeof WORKOUT_FEELING_VALUES)[number];

export const WORKOUT_FEELING_OPTIONS: Array<{
  value: WorkoutFeelingValue;
  label: string;
  description: string;
}> = [
  {
    value: "HEAVY",
    label: "Pesado",
    description: "Foi difícil terminar",
  },
  {
    value: "JUST_RIGHT",
    label: "Na medida",
    description: "Cansou, mas deu conta",
  },
  {
    value: "LIGHT",
    label: "Leve",
    description: "Dava para fazer mais",
  },
];
