import type { Control } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";

import type { ChoiceQuestion } from "../_lib/onboarding-options";
import type {
  OnboardingChoiceField,
  OnboardingFormValues,
} from "../_lib/onboarding-schema";
import { OptionCard } from "./option-card";
import { StepTitle } from "./step-title";

interface ChoiceStepProps {
  control: Control<OnboardingFormValues>;
  name: OnboardingChoiceField;
  question: ChoiceQuestion;
  onSelect: (value: string) => void;
}

export function ChoiceStep({
  control,
  name,
  question,
  onSelect,
}: ChoiceStepProps) {
  return (
    <div className="flex flex-col gap-6">
      <StepTitle title={question.title} description={question.description} />
      <FormField
        control={control}
        name={name}
        render={({ field }) => (
          <FormItem>
            <FormControl>
              <div className="flex flex-col gap-3">
                {question.options.map((option) => (
                  <OptionCard
                    key={option.value}
                    label={option.label}
                    description={option.description}
                    icon={option.icon}
                    isSelected={field.value === option.value}
                    onSelect={() => onSelect(option.value)}
                  />
                ))}
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
