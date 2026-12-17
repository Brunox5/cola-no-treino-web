interface CelebrationStatChipProps {
  value: string;
  label: string;
  delayInSeconds: number;
}

export function CelebrationStatChip({
  value,
  label,
  delayInSeconds,
}: CelebrationStatChipProps) {
  return (
    <div
      style={{ animationDelay: `${delayInSeconds}s` }}
      className="surface-card flex min-w-0 flex-1 animate-celebration-chip flex-col items-center gap-1.5 rounded-xl border border-border px-1 py-3 text-center"
    >
      <span className="font-heading text-sm font-semibold leading-none text-foreground">
        {value}
      </span>
      <span className="font-heading text-[10px] font-medium uppercase leading-none tracking-[0.12em] text-muted-foreground">
        {label}
      </span>
    </div>
  );
}
