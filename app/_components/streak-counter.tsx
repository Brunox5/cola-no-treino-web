interface StreakCounterProps {
  value: number;
}

export function StreakCounter({ value }: StreakCounterProps) {
  const label = value === 1 ? "dia seguido" : "dias seguidos";

  return (
    <div
      className="flex flex-col items-end gap-1.5"
      role="group"
      aria-label={`${value} ${label}`}
    >
      <span
        className="neon-outline-text font-display text-[64px] leading-[0.8]"
        aria-hidden="true"
      >
        {value}
      </span>
      <span className="text-sm font-semibold text-on-image" aria-hidden="true">
        {label}
      </span>
    </div>
  );
}
