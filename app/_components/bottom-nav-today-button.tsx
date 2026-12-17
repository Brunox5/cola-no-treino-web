import { Dumbbell } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

interface BottomNavTodayButtonProps {
  href: string;
}

export function BottomNavTodayButton({ href }: BottomNavTodayButtonProps) {
  return (
    <div className="flex flex-1 justify-center">
      <Button
        asChild
        size="icon"
        className="-mt-5 mb-3 size-14 rounded-md bg-primary text-primary-foreground transition-transform duration-200 hover:scale-105 active:scale-90 [&:active_svg]:-rotate-45 [&_svg]:transition-transform [&_svg]:duration-200"
      >
        <Link href={href} aria-label="Treino de hoje">
          <Dumbbell className="size-6" />
        </Link>
      </Button>
    </div>
  );
}
