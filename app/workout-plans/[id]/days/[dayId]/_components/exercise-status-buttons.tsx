import { Check, Minus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import type {
  ExerciseResult,
  ExerciseStatus,
} from "../_hooks/use-exercise-status";

interface ExerciseStatusButtonsProps {
  status: ExerciseStatus;
  exerciseName: string;
  isDisabled: boolean;
  onToggle: (result: ExerciseResult) => void;
}

export function ExerciseStatusButtons({
  status,
  exerciseName,
  isDisabled,
  onToggle,
}: ExerciseStatusButtonsProps) {
  const isDone = status === "done";
  const isFailed = status === "failed";

  return (
    <div className="flex items-center gap-2">
      <Button
        type="button"
        variant="outline"
        size="icon-sm"
        aria-label={`Marcar ${exerciseName} como feito`}
        aria-pressed={isDone}
        disabled={isDisabled}
        onClick={() => onToggle("done")}
        className={cn(
          "rounded-full border-success text-success hover:bg-success/10 hover:text-success dark:border-success",
          isDone &&
            "bg-success text-success-foreground hover:bg-success/90 hover:text-success-foreground dark:bg-success dark:hover:bg-success/90",
        )}
      >
        <Check className={cn(isDone && "animate-in zoom-in-50 spin-in-45")} />
      </Button>
      <Button
        type="button"
        variant="outline"
        size="icon-sm"
        aria-label={`Marcar ${exerciseName} como não concluído`}
        aria-pressed={isFailed}
        disabled={isDisabled}
        onClick={() => onToggle("failed")}
        className={cn(
          "rounded-full border-destructive text-destructive hover:bg-destructive/10 hover:text-destructive dark:border-destructive",
          isFailed &&
            "bg-destructive text-destructive-foreground hover:bg-destructive/90 hover:text-destructive-foreground dark:bg-destructive dark:hover:bg-destructive/90",
        )}
      >
        <Minus className={cn(isFailed && "animate-in zoom-in-50")} />
      </Button>
    </div>
  );
}
