import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant =
  | "bronze"
  | "charcoal"
  | "outline-light"
  | "outline-dark"
  | "ghost-light"
  | "ghost-dark";

type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  bronze:
    "bg-bronze text-charcoal border border-bronze hover:bg-bronze-light hover:border-bronze-light",
  charcoal:
    "bg-charcoal text-ivory border border-charcoal hover:bg-ink hover:border-ink",
  "outline-light":
    "bg-transparent text-ivory border border-ivory/30 hover:border-bronze hover:text-bronze",
  "outline-dark":
    "bg-transparent text-ink border border-ink/25 hover:border-bronze hover:text-bronze",
  "ghost-light":
    "bg-transparent text-ivory/90 border border-transparent hover:text-bronze",
  "ghost-dark":
    "bg-transparent text-ink/90 border border-transparent hover:text-bronze",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-4 py-2.5 text-xs tracking-[0.16em]",
  md: "px-6 py-3.5 text-xs tracking-[0.16em]",
  lg: "px-8 py-4 text-xs tracking-[0.18em]",
};

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = BaseProps & {
  href: string;
  external?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;

type NativeButtonProps = BaseProps & {
  href?: undefined;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export type ButtonProps = LinkButtonProps | NativeButtonProps;

export function Button(props: ButtonProps) {
  const {
    variant = "bronze",
    size = "md",
    className,
    children,
    ...rest
  } = props;

  const classes = cn(
    "inline-flex items-center justify-center gap-2.5 uppercase font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal cursor-pointer select-none whitespace-nowrap",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  if ("href" in props && props.href !== undefined) {
    const { href, external, ...anchorRest } = rest as Omit<
      LinkButtonProps,
      "variant" | "size" | "className" | "children"
    >;

    if (
      external ||
      href.startsWith("http") ||
      href.startsWith("tel:") ||
      href.startsWith("mailto:")
    ) {
      return (
        <a
          href={href}
          className={classes}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          {...anchorRest}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorRest}>
        {children}
      </Link>
    );
  }

  const buttonRest = rest as Omit<
    NativeButtonProps,
    "variant" | "size" | "className" | "children"
  >;

  return (
    <button className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
