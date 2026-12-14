import { Dumbbell } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

interface BottomNavTodayButtonProps {
  href: string;
}

export function BottomNavTodayButton({ href }: BottomNavTodayButtonProps) {
  return (
    <Button
      asChild
      size="icon"
      className="size-14 rounded-full bg-highlight text-highlight-foreground shadow-md hover:bg-highlight/90 transition-transform duration-200 hover:scale-105 active:scale-90 [&:active_svg]:-rotate-45 [&_svg]:transition-transform [&_svg]:duration-200"
    >
      <Link href={href} aria-label="Treino de hoje">
        <Dumbbell className="size-6" />
      </Link>
    </Button>
  );
}
