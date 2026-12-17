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
      aria-current={isActive ? "page" : undefined}
      className="group relative flex flex-1 flex-col items-center gap-1 px-1 pt-3.5 pb-3 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      <span
        className={cn(
          "neon-line absolute inset-x-4 top-0 h-0.5 transition-opacity duration-200",
          isActive ? "opacity-100" : "opacity-0",
        )}
        aria-hidden="true"
      />
      <Icon
        className={cn(
          "size-6 transition-all duration-200 group-active:scale-75",
          isActive
            ? "animate-nav-pop text-primary"
            : "text-muted-foreground group-hover:text-foreground",
        )}
      />
      <span
        className={cn(
          "text-xs font-semibold",
          isActive ? "text-foreground" : "text-muted-foreground",
        )}
      >
        {label}
      </span>
    </Link>
  );
}
