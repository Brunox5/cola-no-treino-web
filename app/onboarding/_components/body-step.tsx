import type { Control } from "react-hook-form";

import { Button } from "@/components/ui/button";

import type { OnboardingFormValues } from "../_lib/onboarding-schema";
import { BodyField } from "./body-field";
import { StepTitle } from "./step-title";

interface BodyStepProps {
  control: Control<OnboardingFormValues>;
  isSubmitting: boolean;
  errorMessage: string | null;
}

export function BodyStep({
  control,
  isSubmitting,
  errorMessage,
}: BodyStepProps) {
  return (
    <div className="flex flex-1 flex-col justify-between gap-8">
      <div className="flex flex-col gap-6">
        <StepTitle
          title="Por último, seus dados"
          description="Usamos isso para ajustar cargas, cardio e acompanhar sua evolução."
        />
        <div className="grid grid-cols-2 gap-4">
          <BodyField
            control={control}
            name="weightInKg"
            label="Peso (kg)"
            placeholder="75"
          />
          <BodyField
            control={control}
            name="heightInCentimeters"
            label="Altura (cm)"
            placeholder="175"
          />
          <BodyField
            control={control}
            name="age"
            label="Idade"
            placeholder="30"
          />
          <BodyField
            control={control}
            name="bodyFatPercentage"
            label="% de gordura"
            placeholder="Opcional"
            description="Pode deixar em branco."
          />
        </div>
        {errorMessage && (
          <p className="text-sm text-destructive">{errorMessage}</p>
        )}
      </div>
      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="w-full rounded-full font-heading font-semibold"
      >
        Montar meu treino
      </Button>
    </div>
  );
}
