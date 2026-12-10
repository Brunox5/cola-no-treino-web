import type { Control } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";

import {
  DAYS_PER_WEEK_OPTIONS,
  SESSION_DURATION_OPTIONS,
} from "../_lib/onboarding-options";
import type { OnboardingFormValues } from "../_lib/onboarding-schema";
import { NumberChip } from "./number-chip";
import { StepTitle } from "./step-title";

interface RoutineStepProps {
  control: Control<OnboardingFormValues>;
  onNext: () => void;
}

export function RoutineStep({ control, onNext }: RoutineStepProps) {
  return (
    <div className="flex flex-1 flex-col justify-between gap-8">
      <div className="flex flex-col gap-6">
        <StepTitle
          title="Como é a sua rotina?"
          description="Seja realista: é melhor treinar menos dias e não falhar."
        />
        <FormField
          control={control}
          name="trainingDaysPerWeek"
          render={({ field }) => (
            <FormItem className="gap-3">
              <FormLabel>Quantos dias por semana?</FormLabel>
              <FormControl>
                <div className="flex gap-2">
                  {DAYS_PER_WEEK_OPTIONS.map((days) => (
                    <NumberChip
                      key={days}
                      label={`${days}x`}
                      isSelected={field.value === days}
                      onSelect={() => field.onChange(days)}
                    />
                  ))}
                </div>
              </FormControl>
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="sessionDurationInMinutes"
          render={({ field }) => (
            <FormItem className="gap-3">
              <FormLabel>Quanto tempo por treino?</FormLabel>
              <FormControl>
                <div className="flex gap-2">
                  {SESSION_DURATION_OPTIONS.map((minutes) => (
                    <NumberChip
                      key={minutes}
                      label={`${minutes} min`}
                      isSelected={field.value === minutes}
                      onSelect={() => field.onChange(minutes)}
                    />
                  ))}
                </div>
              </FormControl>
            </FormItem>
          )}
        />
      </div>
      <Button
        type="button"
        size="lg"
        onClick={onNext}
        className="w-full rounded-full font-heading font-semibold"
      >
        Continuar
      </Button>
    </div>
  );
}
