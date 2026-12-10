import type { Control } from "react-hook-form";

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

import type { OnboardingFormValues } from "../_lib/onboarding-schema";

type BodyFieldName =
  | "weightInKg"
  | "heightInCentimeters"
  | "age"
  | "bodyFatPercentage";

interface BodyFieldProps {
  control: Control<OnboardingFormValues>;
  name: BodyFieldName;
  label: string;
  placeholder: string;
  description?: string;
}

export function BodyField({
  control,
  name,
  label,
  placeholder,
  description,
}: BodyFieldProps) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <Input
              inputMode="decimal"
              placeholder={placeholder}
              className="h-12 rounded-xl"
              {...field}
            />
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
