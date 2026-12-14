import { Button } from "@/components/ui/button";

interface NumberChipProps {
  label: string;
  isSelected: boolean;
  onSelect: () => void;
}

export function NumberChip({ label, isSelected, onSelect }: NumberChipProps) {
  return (
    <Button
      type="button"
      variant={isSelected ? "default" : "outline"}
      aria-pressed={isSelected}
      onClick={onSelect}
      className="h-12 flex-1 rounded-xl font-heading font-semibold"
    >
      {label}
    </Button>
  );
}
