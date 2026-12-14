import { Button } from "@/components/ui/button";

import { StepTitle } from "./step-title";

interface WelcomeStepProps {
  userName: string;
  onStart: () => void;
}

export function WelcomeStep({ userName, onStart }: WelcomeStepProps) {
  return (
    <div className="flex flex-1 flex-col justify-between gap-8">
      <StepTitle
        title={`Bora montar seu treino, ${userName}!`}
        description="São só algumas perguntas rápidas. Com elas a gente monta o seu treino do mês, com progressão semana a semana."
      />
      <Button
        type="button"
        size="lg"
        onClick={onStart}
        className="w-full rounded-full font-heading font-semibold"
      >
        Começar
      </Button>
    </div>
  );
}
