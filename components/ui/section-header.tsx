import { cn } from "./motion";
import { FadeInUp } from "./motion";
import type { LucideIcon } from "lucide-react";

interface SectionHeaderProps {
  label?: string;
  icon?: LucideIcon;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

/**
 * Consistent, compact section heading used across all public pages.
 */
export function SectionHeader({
  label,
  icon: Icon,
  title,
  description,
  align = "center",
  dark = false,
  className,
}: SectionHeaderProps) {
  return (
    <FadeInUp className={cn(align === "center" ? "text-center" : "text-left", "mb-10 sm:mb-14", className)}>
      {label && (
        <span
          className={cn(
            "section-label",
            dark && "text-blue-300"
          )}
        >
          {Icon && <Icon className="w-3.5 h-3.5" />}
          {label}
        </span>
      )}
      <h2
        className={cn(
          "text-2xl sm:text-3xl font-semibold tracking-tight leading-snug",
          dark ? "text-white" : "text-foreground"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-3 text-sm sm:text-base leading-relaxed max-w-2xl",
            align === "center" && "mx-auto",
            dark ? "text-blue-100/80" : "text-muted-foreground"
          )}
        >
          {description}
        </p>
      )}
    </FadeInUp>
  );
}
