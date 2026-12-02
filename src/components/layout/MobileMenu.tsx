"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Phone, X } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { COMPANY, NAVIGATION_LINKS } from "@/data/company";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}

export function MobileMenu({ isOpen, onClose, pathname }: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 lg:hidden bg-charcoal/98 backdrop-blur-md flex flex-col justify-between px-6 pt-6 pb-10 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          {/* Header Row */}
          <div className="flex items-center justify-between border-b border-ivory/12 pb-5">
            <Link
              href="/"
              onClick={onClose}
              className="flex flex-col"
              aria-label="GRG Home"
            >
              <span className="font-display text-2xl font-semibold tracking-[0.18em] text-ivory leading-none">
                {COMPANY.name}
              </span>
              <span className="mt-1.5 text-[9px] tracking-[0.28em] text-bronze uppercase">
                {COMPANY.subtitle}
              </span>
            </Link>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="p-2.5 text-ivory/80 hover:text-bronze border border-ivory/15 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Primary Nav Links */}
          <nav className="my-auto py-8" aria-label="Mobile Primary">
            <ul className="space-y-4">
              {NAVIGATION_LINKS.map((item, idx) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx + 0.08, duration: 0.35 }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        "group flex items-center justify-between py-3 border-b border-ivory/10 font-display text-2xl sm:text-3xl font-medium tracking-tight transition-colors",
                        isActive ? "text-bronze" : "text-ivory hover:text-bronze"
                      )}
                    >
                      <span className="flex items-center gap-4">
                        <span className="text-xs font-mono tracking-[0.2em] text-concrete">
                          0{idx + 1}
                        </span>
                        {item.label}
                      </span>
                      <ArrowUpRight className="w-5 h-5 opacity-50 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            <div className="mt-8">
              <Link
                href="/contact"
                onClick={onClose}
                className="flex items-center justify-center gap-2 w-full bg-bronze text-charcoal py-4 px-6 text-xs font-medium uppercase tracking-[0.18em] hover:bg-bronze-light transition-colors"
              >
                Let&apos;s Discuss Your Project
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </nav>

          {/* Compact Contact Footer */}
          <div className="pt-6 border-t border-ivory/12 space-y-3 text-xs text-concrete">
            <p className="text-ivory font-medium tracking-wide">
              {COMPANY.principal.fullTitle} — {COMPANY.principal.designation}
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <a
                href={COMPANY.contact.phonePrimaryHref}
                className="inline-flex items-center gap-2 hover:text-bronze transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-bronze" />
                {COMPANY.contact.phonePrimary}
              </a>
              <a
                href={COMPANY.contact.emailHref}
                className="inline-flex items-center gap-2 hover:text-bronze transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-bronze" />
                {COMPANY.contact.email}
              </a>
            </div>
            <p className="inline-flex items-start gap-2 text-concrete/85">
              <MapPin className="w-3.5 h-3.5 text-bronze shrink-0 mt-0.5" />
              <span>{COMPANY.location.fullAddress}</span>
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
