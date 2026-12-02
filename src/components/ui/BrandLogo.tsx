import Image from "next/image";
import { COMPANY } from "@/data/company";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  theme?: "dark" | "light";
  priority?: boolean;
  className?: string;
}

const IMAGE_SIZE_CLASSES: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  sm: "h-10 sm:h-11 w-auto",
  md: "h-14 sm:h-16 w-auto",
  lg: "h-18 sm:h-20 w-auto",
};

export function BrandLogo({
  size = "sm",
  showText = true,
  theme = "dark",
  priority = false,
  className,
}: BrandLogoProps) {
  const isDark = theme === "dark";

  return (
    <div className={cn("inline-flex items-center gap-3.5", className)}>
      <Image
        src="/images/grg-logo.png"
        alt={`${COMPANY.name} — ${COMPANY.tagline} official logo`}
        width={858}
        height={757}
        priority={priority}
        className={cn(
          "object-contain shrink-0 select-none",
          IMAGE_SIZE_CLASSES[size]
        )}
      />

      {showText && (
        <>
          <span
            className={cn(
              "h-7 w-px shrink-0 hidden sm:inline-block",
              isDark ? "bg-bronze/60" : "bg-bronze/75"
            )}
            aria-hidden="true"
          />
          <div className="flex flex-col leading-none">
            <span
              className={cn(
                "font-display font-semibold tracking-[0.22em] transition-colors",
                size === "lg"
                  ? "text-2xl sm:text-[26px]"
                  : "text-xl sm:text-[22px]",
                isDark
                  ? "text-ivory group-hover:text-bronze"
                  : "text-ink group-hover:text-bronze"
              )}
            >
              {COMPANY.name}
            </span>
            <span
              className={cn(
                "mt-1 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.26em] transition-colors",
                isDark
                  ? "text-concrete group-hover:text-ivory/85"
                  : "text-ink/65 group-hover:text-ink"
              )}
            >
              {COMPANY.subtitle}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
