import { ChevronLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface WizardHeaderProps {
  progressValue: number;
  canGoBack: boolean;
  onBack: () => void;
}

export function WizardHeader({
  progressValue,
  canGoBack,
  onBack,
}: WizardHeaderProps) {
  return (
    <div className="flex items-center gap-3">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={onBack}
        disabled={!canGoBack}
        aria-label="Voltar"
      >
        <ChevronLeft className="size-5" />
      </Button>
      <Progress value={progressValue} className="flex-1" />
    </div>
  );
}
