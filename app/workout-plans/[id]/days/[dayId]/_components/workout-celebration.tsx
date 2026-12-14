import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { CelebrationStatChip } from "./celebration-stat-chip";

const CONTROLS_FALLBACK_DELAY_IN_MS = 4800;

interface WorkoutCelebrationProps {
  durationLabel?: string;
  doneCount: number;
  totalCount: number;
  feelingLabel?: string;
  onContinue: () => void;
}

const resolveVideoBasePath = () => {
  const isFemaleTheme = document.documentElement.dataset.theme === "female";
  return `/celebration/treino-check-${isFemaleTheme ? "female" : "male"}`;
};

export function WorkoutCelebration({
  durationLabel,
  doneCount,
  totalCount,
  feelingLabel,
  onContinue,
}: WorkoutCelebrationProps) {
  const [videoBasePath] = useState(resolveVideoBasePath);
  const [hasIntroEnded, setHasIntroEnded] = useState(false);
  const [areControlsVisible, setAreControlsVisible] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const loopVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const timeout = setTimeout(
      () => setAreControlsVisible(true),
      CONTROLS_FALLBACK_DELAY_IN_MS,
    );
    return () => clearTimeout(timeout);
  }, []);

  const handleIntroEnded = () => {
    setHasIntroEnded(true);
    setAreControlsVisible(true);
    void loopVideoRef.current?.play();
  };

  const handleContinue = () => {
    setIsLeaving(true);
    onContinue();
  };

  const stats = [
    ...(durationLabel ? [{ value: durationLabel, label: "Duração" }] : []),
    { value: `${doneCount} de ${totalCount}`, label: "Feitos" },
    ...(feelingLabel ? [{ value: feelingLabel, label: "Sensação" }] : []),
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Treino concluído"
      data-slot="celebration"
      className="fixed inset-0 z-[70] flex animate-in justify-center overflow-hidden overscroll-contain bg-background duration-300 fade-in"
    >
      <div
        className={cn(
          "relative h-full w-full max-w-md overflow-hidden transition-opacity duration-500",
          isLeaving && "opacity-0",
        )}
      >
        <video
          ref={loopVideoRef}
          src={`${videoBasePath}-loop.mp4`}
          aria-hidden
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 size-full object-cover"
        />
        <video
          src={`${videoBasePath}.mp4`}
          aria-hidden
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={handleIntroEnded}
          onError={handleIntroEnded}
          className={cn(
            "absolute inset-0 size-full object-cover transition-opacity duration-500",
            hasIntroEnded && "opacity-0",
          )}
        />

        {areControlsVisible && (
          <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-3 px-8 pb-8">
            <div className="flex w-full gap-2">
              {stats.map((stat, index) => (
                <CelebrationStatChip
                  key={stat.label}
                  value={stat.value}
                  label={stat.label}
                  delayInSeconds={index * 0.12}
                />
              ))}
            </div>
            <Button
              onClick={handleContinue}
              disabled={isLeaving}
              className="h-[54px] w-full animate-celebration-rise rounded-2xl font-heading text-base font-semibold [animation-delay:0.4s]"
            >
              Continuar
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
