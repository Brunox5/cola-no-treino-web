import { LoaderCircle } from "lucide-react";

import { StepTitle } from "./step-title";

export function GeneratingStep() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
      <LoaderCircle className="size-10 animate-spin text-primary" />
      <StepTitle
        title="Montando seu treino do mês..."
        description="Escolhendo os exercícios e a progressão das próximas 4 semanas."
      />
    </div>
  );
}
