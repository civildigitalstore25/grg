"use client";

import { ArrowUpRight, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { COMPANY, NAVIGATION_LINKS } from "@/data/company";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-40 transition-all duration-500",
          scrolled
            ? "bg-charcoal/95 backdrop-blur-md border-b border-ivory/12 py-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.28)]"
            : "bg-gradient-to-b from-charcoal/80 via-charcoal/35 to-transparent border-b border-transparent py-5 sm:py-6"
        )}
      >
        <div className="architectural-container flex items-center justify-between gap-6">
          {/* Typographic Wordmark */}
          <Link
            href="/"
            className="group inline-flex flex-col focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-bronze"
            aria-label="GRG — Engineering & Design Home"
          >
            <div className="flex items-center gap-2.5">
              <span className="font-display text-2xl sm:text-[26px] font-semibold tracking-[0.22em] text-ivory leading-none transition-colors group-hover:text-bronze">
                {COMPANY.name}
              </span>
              <span
                className="h-4 w-px bg-bronze/70 hidden sm:inline-block"
                aria-hidden="true"
              />
            </div>
            <span className="mt-1 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.26em] text-concrete group-hover:text-ivory/85 transition-colors">
              {COMPANY.subtitle}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-9"
            aria-label="Primary Navigation"
          >
            {NAVIGATION_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative py-1.5 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-300",
                    isActive
                      ? "text-bronze"
                      : "text-ivory/85 hover:text-ivory"
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute left-0 -bottom-0.5 h-px bg-bronze transition-all duration-300",
                      isActive ? "w-full" : "w-0"
                    )}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="hidden md:inline-flex items-center gap-2 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-charcoal bg-bronze hover:bg-bronze-light transition-colors duration-300 whitespace-nowrap"
            >
              Let&apos;s Discuss Your Project
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center p-2.5 text-ivory border border-ivory/20 hover:border-bronze hover:text-bronze transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
