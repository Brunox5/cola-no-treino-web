import type { Control } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { FormControl, FormField, FormItem } from "@/components/ui/form";

import { INJURY_OPTIONS } from "../_lib/onboarding-options";
import type { OnboardingFormValues } from "../_lib/onboarding-schema";
import { OptionCard } from "./option-card";
import { StepTitle } from "./step-title";

interface InjuriesStepProps {
  control: Control<OnboardingFormValues>;
  onNext: () => void;
}

export function InjuriesStep({ control, onNext }: InjuriesStepProps) {
  return (
    <div className="flex flex-1 flex-col justify-between gap-8">
      <div className="flex flex-col gap-6">
        <StepTitle
          title="Tem alguma dor ou lesão?"
          description="Marque as regiões que incomodam. Vamos evitar exercícios que forcem esses pontos."
        />
        <FormField
          control={control}
          name="injuries"
          render={({ field }) => {
            const hasNoInjuries = field.value.length === 0;

            const toggleInjury = (
              injury: OnboardingFormValues["injuries"][number],
            ) => {
              const nextInjuries = field.value.includes(injury)
                ? field.value.filter((value) => value !== injury)
                : [...field.value, injury];
              field.onChange(nextInjuries);
            };

            return (
              <FormItem>
                <FormControl>
                  <div className="flex flex-col gap-3">
                    <OptionCard
                      label="Nenhuma"
                      isSelected={hasNoInjuries}
                      onSelect={() => field.onChange([])}
                    />
                    <div className="grid grid-cols-2 gap-3">
                      {INJURY_OPTIONS.map((option) => (
                        <OptionCard
                          key={option.value}
                          label={option.label}
                          isSelected={field.value.includes(option.value)}
                          onSelect={() => toggleInjury(option.value)}
                        />
                      ))}
                    </div>
                  </div>
                </FormControl>
              </FormItem>
            );
          }}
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
