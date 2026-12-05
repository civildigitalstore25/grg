"use client";

import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { COMPANY, NAVIGATION_LINKS } from "@/data/company";
import { SERVICES } from "@/data/services";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-charcoal text-ivory border-t border-ivory/12">
      <div className="architectural-container py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Column 1: Brand & Principal Identity */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <Link
                href="/"
                className="group inline-flex items-center"
                aria-label="GRG Home"
              >
                <BrandLogo size="md" theme="dark" />
              </Link>
            </div>

            <div className="pt-2 space-y-1.5">
              <p className="font-display text-lg font-medium text-ivory">
                {COMPANY.principal.fullTitle}
              </p>
              <p className="text-sm text-concrete">
                {COMPANY.principal.designation}
              </p>
            </div>

            <p className="font-serif italic text-base text-bronze-light pt-1">
              {COMPANY.tagline}.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-bronze mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {NAVIGATION_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-concrete hover:text-ivory transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-bronze mb-5">
              Our Services
            </h3>
            <ul className="space-y-3">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-sm text-concrete hover:text-ivory transition-colors inline-flex items-center gap-2.5"
                  >
                    <span className="text-[11px] font-mono text-bronze/80">
                      {service.number}
                    </span>
                    <span>{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-bronze mb-5">
              Contact Details
            </h3>
            <ul className="space-y-4 text-sm text-concrete">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-bronze shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-concrete/70 block">
                      Phone
                    </span>
                    <a
                      href={COMPANY.contact.phonePrimaryHref}
                      className="text-ivory/90 hover:text-bronze transition-colors"
                    >
                      {COMPANY.contact.phonePrimary}
                    </a>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-concrete/70 block">
                      Alternative Phone
                    </span>
                    <a
                      href={COMPANY.contact.phoneSecondaryHref}
                      className="text-ivory/90 hover:text-bronze transition-colors"
                    >
                      {COMPANY.contact.phoneSecondary}
                    </a>
                  </div>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-bronze shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs uppercase tracking-wider text-concrete/70 block">
                    Email
                  </span>
                  <a
                    href={COMPANY.contact.emailHref}
                    className="text-ivory/90 hover:text-bronze transition-colors break-all"
                  >
                    {COMPANY.contact.email}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-bronze shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs uppercase tracking-wider text-concrete/70 block">
                    Office Address
                  </span>
                  <a
                    href={COMPANY.location.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ivory/90 hover:text-bronze transition-colors leading-relaxed block"
                  >
                    {COMPANY.location.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Back to Top Bar */}
      <div className="border-t border-ivory/10">
        <div className="architectural-container py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-concrete">
          <div className="flex flex-col items-center sm:items-start gap-1">
            <p>
              © {new Date().getFullYear()} {COMPANY.name} —{" "}
              {COMPANY.principal.fullTitle}. All rights reserved.
            </p>
            <p>
              Design and development by{" "}
              <a
                href="https://tomscope.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ivory/85 hover:text-bronze transition-colors"
              >
                Tom Scope Digital Marketing
              </a>
            </p>
          </div>

          <div className="flex items-center gap-6">
            <span className="hidden md:inline text-concrete/75 tracking-wider uppercase text-[11px]">
              {COMPANY.location.shortLabel}
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-ivory/85 hover:text-bronze transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              Back to Top
              <ArrowUp className="w-3.5 h-3.5 text-bronze" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
