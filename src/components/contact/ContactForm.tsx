"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";
import { cn } from "@/lib/utils";

interface ContactFormValues {
  fullName: string;
  phone: string;
  email: string;
  serviceRequired: string;
  projectDetails: string;
}

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  "General Consultation",
];

export function ContactFormSection() {
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(
    null
  );

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      serviceRequired: SERVICES[0].title,
      projectDetails: "",
    },
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const preselected = params.get("service");
    if (preselected && SERVICE_OPTIONS.includes(preselected)) {
      setValue("serviceRequired", preselected);
    }
  }, [setValue]);

  const onSubmit = (data: ContactFormValues) => {
    setSubmittedData(data);
  };

  const handleReset = () => {
    setSubmittedData(null);
    reset();
  };

  const buildMailtoHref = (data: ContactFormValues) => {
    const subject = encodeURIComponent(
      `GRG Project Inquiry: ${data.serviceRequired} — ${data.fullName}`
    );
    const body = encodeURIComponent(
      `Name: ${data.fullName}\nPhone: ${data.phone}\nEmail: ${data.email}\nService Required: ${data.serviceRequired}\n\nProject Details:\n${data.projectDetails}`
    );
    return `${COMPANY.contact.emailHref}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="bg-ivory text-ink py-20 sm:py-28 lg:py-32">
      <div className="architectural-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Official Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <div className="mb-5">
                <BrandLogo size="md" theme="light" />
              </div>
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-bronze" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-bronze">
                  Direct Channels
                </span>
              </div>
              <h2 className="heading-subsection text-ink">
                {COMPANY.name} – {COMPANY.principal.name}
              </h2>
              <p className="mt-1 text-sm text-ink/70">
                {COMPANY.principal.qualification} —{" "}
                {COMPANY.principal.designation}
              </p>
            </div>

            <div className="border-t border-ink/15 divide-y divide-ink/12">
              {/* Primary & Alternative Phone */}
              <div className="py-5 flex items-start gap-4">
                <Phone className="w-5 h-5 text-bronze shrink-0 mt-0.5" />
                <div className="space-y-2">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-ink/55 block">
                    Telephone
                  </span>
                  <div className="flex flex-col gap-1">
                    <a
                      href={COMPANY.contact.phonePrimaryHref}
                      className="font-display text-lg font-medium text-ink hover:text-bronze transition-colors"
                    >
                      {COMPANY.contact.phonePrimary}
                      <span className="ml-2 text-xs font-sans text-ink/55">
                        (Primary)
                      </span>
                    </a>
                    <a
                      href={COMPANY.contact.phoneSecondaryHref}
                      className="font-display text-lg font-medium text-ink hover:text-bronze transition-colors"
                    >
                      {COMPANY.contact.phoneSecondary}
                      <span className="ml-2 text-xs font-sans text-ink/55">
                        (Alternative)
                      </span>
                    </a>
                  </div>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="py-5 flex items-start gap-4">
                <MessageCircle className="w-5 h-5 text-bronze shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-ink/55 block">
                    WhatsApp
                  </span>
                  <a
                    href={COMPANY.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-lg font-medium text-ink hover:text-bronze transition-colors inline-block"
                  >
                    {COMPANY.contact.whatsappNumber}
                  </a>
                  <p className="text-xs text-ink/60">
                    Direct message via WhatsApp
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="py-5 flex items-start gap-4">
                <Mail className="w-5 h-5 text-bronze shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-ink/55 block">
                    Email
                  </span>
                  <a
                    href={COMPANY.contact.emailHref}
                    className="font-display text-base sm:text-lg font-medium text-ink hover:text-bronze transition-colors break-all"
                  >
                    {COMPANY.contact.email}
                  </a>
                </div>
              </div>

              {/* Address & Directions */}
              <div className="py-5 flex items-start gap-4">
                <MapPin className="w-5 h-5 text-bronze shrink-0 mt-0.5" />
                <div className="space-y-3">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-ink/55 block">
                    Office Address
                  </span>
                  <address className="not-italic text-sm sm:text-base text-ink/85 leading-relaxed">
                    {COMPANY.location.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <a
                    href={COMPANY.location.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-bronze hover:text-ink transition-colors"
                  >
                    Get Directions on Google Maps
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                href={COMPANY.contact.phonePrimaryHref}
                variant="charcoal"
                size="md"
              >
                <Phone className="w-4 h-4" />
                Call {COMPANY.contact.phonePrimary}
              </Button>
              <Button
                href={COMPANY.contact.whatsappHref}
                variant="outline-dark"
                size="md"
                external
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </Button>
            </div>
          </motion.div>

          {/* Right Column: Frontend Demonstration Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-7 bg-charcoal text-ivory p-8 sm:p-10 lg:p-12 border border-ivory/10"
          >
            <div className="mb-8">
              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-bronze">
                Project Brief
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-ivory">
                Share Your Project Details
              </h2>
              <p className="mt-2 text-sm text-concrete leading-relaxed">
                Complete the fields below to structure your inquiry. Note that
                this form operates as a frontend-only demonstration.
              </p>
            </div>

            {submittedData ? (
              <div
                className="border border-bronze/40 bg-charcoal-elevated p-6 sm:p-8 space-y-6"
                role="status"
                aria-live="polite"
              >
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-6 h-6 text-bronze shrink-0 mt-0.5" />
                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl font-semibold text-ivory">
                      Local UI Confirmation — Inquiry Prepared
                    </h3>
                    <p className="text-sm text-concrete leading-relaxed">
                      Your inquiry details passed client-side validation and are
                      previewed below. Because this website runs purely on the
                      frontend without a backend or form service,{" "}
                      <strong className="text-ivory font-medium">
                        no message has been transmitted automatically.
                      </strong>
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-ivory/12 text-sm">
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-concrete">
                      Full Name
                    </dt>
                    <dd className="text-ivory mt-0.5">{submittedData.fullName}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-concrete">
                      Phone Number
                    </dt>
                    <dd className="text-ivory mt-0.5">{submittedData.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-concrete">
                      Email Address
                    </dt>
                    <dd className="text-ivory mt-0.5 break-all">
                      {submittedData.email}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-concrete">
                      Service Required
                    </dt>
                    <dd className="text-bronze mt-0.5">
                      {submittedData.serviceRequired}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-[11px] uppercase tracking-wider text-concrete">
                      Project Details
                    </dt>
                    <dd className="text-ivory/90 mt-1 whitespace-pre-line">
                      {submittedData.projectDetails}
                    </dd>
                  </div>
                </dl>

                <div className="pt-4 border-t border-ivory/12 flex flex-wrap gap-3">
                  <Button
                    href={buildMailtoHref(submittedData)}
                    variant="bronze"
                    size="md"
                  >
                    <Mail className="w-4 h-4" />
                    Send via Email Client
                  </Button>
                  <Button
                    href={COMPANY.contact.whatsappHref}
                    variant="outline-light"
                    size="md"
                    external
                  >
                    <MessageCircle className="w-4 h-4" />
                    Message on WhatsApp
                  </Button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 px-4 py-3 text-xs uppercase tracking-[0.16em] text-concrete hover:text-ivory transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Edit / New Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-[11px] font-medium uppercase tracking-[0.2em] text-ivory/80 mb-2"
                    >
                      Full Name <span className="text-bronze">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      placeholder="Your full name"
                      aria-invalid={errors.fullName ? "true" : "false"}
                      className={cn(
                        "w-full bg-charcoal-elevated border px-4 py-3.5 text-sm text-ivory placeholder:text-concrete/45 focus:outline-none focus:border-bronze transition-colors",
                        errors.fullName ? "border-red-400/80" : "border-ivory/18"
                      )}
                      {...register("fullName", {
                        required: "Please enter your full name.",
                        minLength: {
                          value: 2,
                          message: "Name must be at least 2 characters.",
                        },
                      })}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-red-400" role="alert">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-[11px] font-medium uppercase tracking-[0.2em] text-ivory/80 mb-2"
                    >
                      Phone Number <span className="text-bronze">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="e.g. 9092857650"
                      aria-invalid={errors.phone ? "true" : "false"}
                      className={cn(
                        "w-full bg-charcoal-elevated border px-4 py-3.5 text-sm text-ivory placeholder:text-concrete/45 focus:outline-none focus:border-bronze transition-colors",
                        errors.phone ? "border-red-400/80" : "border-ivory/18"
                      )}
                      {...register("phone", {
                        required: "Please provide a contact phone number.",
                        pattern: {
                          value: /^[0-9+\-\s()]{7,18}$/,
                          message: "Please enter a valid phone number.",
                        },
                      })}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-400" role="alert">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[11px] font-medium uppercase tracking-[0.2em] text-ivory/80 mb-2"
                    >
                      Email Address <span className="text-bronze">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="name@example.com"
                      aria-invalid={errors.email ? "true" : "false"}
                      className={cn(
                        "w-full bg-charcoal-elevated border px-4 py-3.5 text-sm text-ivory placeholder:text-concrete/45 focus:outline-none focus:border-bronze transition-colors",
                        errors.email ? "border-red-400/80" : "border-ivory/18"
                      )}
                      {...register("email", {
                        required: "Please enter your email address.",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Please enter a valid email address.",
                        },
                      })}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-400" role="alert">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  {/* Service Required */}
                  <div>
                    <label
                      htmlFor="serviceRequired"
                      className="block text-[11px] font-medium uppercase tracking-[0.2em] text-ivory/80 mb-2"
                    >
                      Service Required <span className="text-bronze">*</span>
                    </label>
                    <select
                      id="serviceRequired"
                      className="w-full bg-charcoal-elevated border border-ivory/18 px-4 py-3.5 text-sm text-ivory focus:outline-none focus:border-bronze transition-colors"
                      {...register("serviceRequired", {
                        required: "Please select a service.",
                      })}
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Project Details */}
                <div>
                  <label
                    htmlFor="projectDetails"
                    className="block text-[11px] font-medium uppercase tracking-[0.2em] text-ivory/80 mb-2"
                  >
                    Project Details <span className="text-bronze">*</span>
                  </label>
                  <textarea
                    id="projectDetails"
                    rows={5}
                    placeholder="Briefly describe your site location, project scope, or inquiry..."
                    aria-invalid={errors.projectDetails ? "true" : "false"}
                    className={cn(
                      "w-full bg-charcoal-elevated border px-4 py-3.5 text-sm text-ivory placeholder:text-concrete/45 focus:outline-none focus:border-bronze transition-colors resize-y",
                      errors.projectDetails
                        ? "border-red-400/80"
                        : "border-ivory/18"
                    )}
                    {...register("projectDetails", {
                      required: "Please share brief details about your project.",
                      minLength: {
                        value: 10,
                        message:
                          "Please provide at least 10 characters of project details.",
                      },
                    })}
                  />
                  {errors.projectDetails && (
                    <p className="mt-1.5 text-xs text-red-400" role="alert">
                      {errors.projectDetails.message}
                    </p>
                  )}
                </div>

                {/* Frontend-Only Notice */}
                <div className="flex items-start gap-3 p-4 border border-ivory/12 bg-charcoal-elevated/60 text-xs text-concrete leading-relaxed">
                  <Info className="w-4 h-4 text-bronze shrink-0 mt-0.5" />
                  <p>
                    Frontend Demonstration Notice: This form validates entries
                    locally in your browser and displays a local confirmation
                    preview. To send a live message directly to GRG, please use
                    the Call, WhatsApp, or Email links on this page.
                  </p>
                </div>

                <Button type="submit" variant="bronze" size="lg" className="w-full sm:w-auto">
                  Submit Inquiry Preview
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
