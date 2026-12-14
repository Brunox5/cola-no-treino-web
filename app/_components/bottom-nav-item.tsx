import type { LucideIcon } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

interface BottomNavItemProps {
  href: string;
  label: string;
  icon: LucideIcon;
  isActive: boolean;
}

export function BottomNavItem({
  href,
  label,
  icon: Icon,
  isActive,
}: BottomNavItemProps) {
  return (
    <Link
      href={href}
      aria-label={label}
      aria-current={isActive ? "page" : undefined}
      className="group relative flex flex-col items-center rounded-full p-3 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      <Icon
        className={cn(
          "size-6 transition-all duration-200 group-active:scale-75",
          isActive
            ? "animate-nav-pop text-foreground"
            : "text-muted-foreground group-hover:text-foreground",
        )}
      />
      <span
        className={cn(
          "absolute bottom-1 size-1 rounded-full bg-highlight transition-opacity duration-200",
          isActive ? "opacity-100" : "opacity-0",
        )}
      />
    </Link>
  );
}
