import type { LucideIcon } from "lucide-react";
import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface OptionCardProps {
  label: string;
  description?: string;
  icon?: LucideIcon;
  isSelected: boolean;
  onSelect: () => void;
}

export function OptionCard({
  label,
  description,
  icon: Icon,
  isSelected,
  onSelect,
}: OptionCardProps) {
  return (
    <Button
      type="button"
      variant="outline"
      aria-pressed={isSelected}
      onClick={onSelect}
      className={cn(
        "h-auto w-full justify-start gap-3 whitespace-normal rounded-xl px-4 py-3 text-left",
        isSelected && "border-primary bg-primary/10 hover:bg-primary/15",
      )}
    >
      {Icon && (
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
          <Icon className="size-5" />
        </span>
      )}
      <span className="flex flex-1 flex-col gap-0.5">
        <span className="font-heading text-sm font-semibold text-foreground">
          {label}
        </span>
        {description && (
          <span className="text-xs font-normal text-muted-foreground">
            {description}
          </span>
        )}
      </span>
      {isSelected && <Check className="size-5 shrink-0 text-primary" />}
    </Button>
  );
}
