"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  Building2,
  MessageSquare,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MapPin,
  Award,
  Clock,
} from "lucide-react";
import { FadeIn, EASE_SMOOTH } from "./MotionPrimitives";

const RECIPIENT_EMAIL = "primeplatefoodsllp@gmail.com";
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;

interface FormState {
  name: string;
  email: string;
  phone: string;
  organization: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    organization: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    const digits = form.phone.replace(/\D/g, "");
    if (!digits || digits.length < 10 || digits.length > 15) {
      next.phone = "Please enter a valid phone number (at least 10 digits).";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          organization: form.organization.trim() || "Not specified",
          message: form.message.trim() || "No additional message provided.",
          _subject: `New BenchBox Inquiry from ${form.name.trim()}`,
          _template: "table",
          _captcha: "false",
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === "false") {
        throw new Error(
          data.message || "Unable to send your inquiry right now."
        );
      }

      setSubmitted(true);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Network error while sending inquiry.";
      setSubmitError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm({
      name: "",
      email: "",
      phone: "",
      organization: "",
      message: "",
    });
    setErrors({});
    setSubmitError(null);
    setSubmitted(false);
  };

  const mailtoHref = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(
    `BenchBox Inquiry from ${form.name || "Website Visitor"}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nSchool/Role: ${form.organization}\n\nMessage:\n${form.message}`
  )}`;

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 bg-cream relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -right-24 w-[420px] h-[420px] rounded-full bg-maroon-900/[0.04] blur-3xl pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
          {/* Left Info Panel */}
          <FadeIn className="lg:col-span-5" x={-20} y={0}>
            <div className="h-full p-7 sm:p-9 rounded-3xl bg-maroon-900 text-cream shadow-xl flex flex-col justify-between relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute -top-20 -right-20 w-56 h-56 rounded-full border border-gold-300/15"
              />
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold">
                  BenchBox
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-gold-300 font-semibold mt-1">
                  Better Breaks, Bold Beginnings.
                </p>
                <p className="mt-5 font-display text-lg italic text-cream/90 leading-relaxed">
                  &ldquo;You get them ready for school. BenchBox gets their
                  lunch ready.&rdquo;
                </p>

                <div className="mt-8 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-cream/10 text-gold-300 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-gold-300">
                        Direct Email
                      </p>
                      <a
                        href={`mailto:${RECIPIENT_EMAIL}`}
                        className="text-sm text-cream/95 hover:text-gold-300 transition-colors mt-0.5 block break-all"
                      >
                        {RECIPIENT_EMAIL}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-cream/10 text-gold-300 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-gold-300">
                        Service Region
                      </p>
                      <p className="text-sm text-cream/90 mt-0.5">
                        New Delhi &amp; Delhi NCR Institutional Corridors
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-cream/10 text-gold-300 flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-gold-300">
                        Credentials
                      </p>
                      <p className="text-sm text-cream/90 mt-0.5">
                        Startup India Recognized • FSSAI Certified Central
                        Kitchen
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-cream/10 text-gold-300 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-gold-300">
                        Kitchen Tour &amp; Tasting
                      </p>
                      <p className="text-sm text-cream/90 mt-0.5">
                        Book a live central facility walkthrough &amp; sample
                        tiffin tasting for your school committee.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-5 border-t border-cream/15 text-xs text-cream/70">
                100% Pure Vegetarian • Dedicated Jain Preparation Stream •
                SS304 Food-Grade Steel
              </div>
            </div>
          </FadeIn>

          {/* Right Contact Form */}
          <FadeIn className="lg:col-span-7" x={20} y={0}>
            <div className="h-full p-7 sm:p-9 rounded-3xl bg-sand/70 border border-warm-border shadow-[0_14px_40px_rgba(88,17,26,0.06)]">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: EASE_SMOOTH }}
                    className="h-full flex flex-col items-center justify-center text-center py-10 px-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-maroon-900 text-gold-300 flex items-center justify-center mb-5 shadow-lg">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-maroon-900">
                      Inquiry Sent, {form.name}!
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-ink/80 max-w-md leading-relaxed">
                      Your query has been emailed to our team at{" "}
                      <span className="font-semibold text-maroon-900">
                        {RECIPIENT_EMAIL}
                      </span>
                      . We&apos;ll get back to you at{" "}
                      <span className="font-semibold text-maroon-900">
                        {form.email}
                      </span>{" "}
                      or{" "}
                      <span className="font-semibold text-maroon-900">
                        {form.phone}
                      </span>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-7 px-6 py-3 rounded-full bg-maroon-900 text-cream text-sm font-semibold hover:bg-maroon-800 transition-colors cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div>
                      <h2 className="font-display text-2xl font-bold text-maroon-900">
                        Send Us a Message
                      </h2>
                      <p className="text-sm text-ink/75 mt-1">
                        Fill in your details below to request a partnership
                        deck, sample menu, or central kitchen visit.
                      </p>
                    </div>

                    {submitError && (
                      <div className="p-4 rounded-2xl bg-maroon-900/10 border border-maroon-600/30 text-sm text-maroon-900 flex flex-col gap-2">
                        <div className="flex items-start gap-2.5">
                          <AlertCircle className="w-4 h-4 text-maroon-600 shrink-0 mt-0.5" />
                          <span>
                            {submitError} You can also send it directly via your
                            email app:
                          </span>
                        </div>
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-1.5 font-semibold underline text-maroon-900 ml-6"
                        >
                          Email {RECIPIENT_EMAIL} directly
                        </a>
                      </div>
                    )}

                    {/* Name (Required) */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-maroon-900 mb-1.5"
                      >
                        Full Name <span className="text-maroon-600">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-maroon-900/50 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          disabled={submitting}
                          value={form.name}
                          onChange={(e) => {
                            setForm({ ...form, name: e.target.value });
                            if (errors.name)
                              setErrors({ ...errors, name: undefined });
                          }}
                          placeholder="e.g., Ananya Sharma"
                          className={`w-full pl-11 pr-4 py-3 rounded-xl bg-cream border text-sm text-ink placeholder:text-ink/40 focus:outline-none focus:ring-2 focus:ring-maroon-900/25 transition-all disabled:opacity-60 ${
                            errors.name
                              ? "border-maroon-600"
                              : "border-warm-border focus:border-maroon-900"
                          }`}
                        />
                      </div>
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-maroon-600">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email & Phone Number (Required) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-semibold text-maroon-900 mb-1.5"
                        >
                          Email Address{" "}
                          <span className="text-maroon-600">*</span>
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-maroon-900/50 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            required
                            disabled={submitting}
                            value={form.email}
                            onChange={(e) => {
                              setForm({ ...form, email: e.target.value });
                              if (errors.email)
                                setErrors({ ...errors, email: undefined });
                            }}
                            placeholder="you@school.edu.in"
                            className={`w-full pl-11 pr-4 py-3 rounded-xl bg-cream border text-sm text-ink placeholder:text-ink/40 focus:outline-none focus:ring-2 focus:ring-maroon-900/25 transition-all disabled:opacity-60 ${
                              errors.email
                                ? "border-maroon-600"
                                : "border-warm-border focus:border-maroon-900"
                            }`}
                          />
                        </div>
                        {errors.email && (
                          <p className="mt-1.5 text-xs font-medium text-maroon-600">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-sm font-semibold text-maroon-900 mb-1.5"
                        >
                          Phone Number{" "}
                          <span className="text-maroon-600">*</span>
                        </label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-maroon-900/50 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            id="contact-phone"
                            name="phone"
                            type="tel"
                            required
                            disabled={submitting}
                            value={form.phone}
                            onChange={(e) => {
                              setForm({ ...form, phone: e.target.value });
                              if (errors.phone)
                                setErrors({ ...errors, phone: undefined });
                            }}
                            placeholder="+91 98765 43210"
                            className={`w-full pl-11 pr-4 py-3 rounded-xl bg-cream border text-sm text-ink placeholder:text-ink/40 focus:outline-none focus:ring-2 focus:ring-maroon-900/25 transition-all disabled:opacity-60 ${
                              errors.phone
                                ? "border-maroon-600"
                                : "border-warm-border focus:border-maroon-900"
                            }`}
                          />
                        </div>
                        {errors.phone && (
                          <p className="mt-1.5 text-xs font-medium text-maroon-600">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Optional School / Role */}
                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-sm font-semibold text-maroon-900 mb-1.5"
                      >
                        School / Role{" "}
                        <span className="text-ink/45 font-normal">
                          (Optional)
                        </span>
                      </label>
                      <div className="relative">
                        <Building2 className="w-4 h-4 text-maroon-900/50 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="contact-org"
                          name="organization"
                          type="text"
                          disabled={submitting}
                          value={form.organization}
                          onChange={(e) =>
                            setForm({ ...form, organization: e.target.value })
                          }
                          placeholder="e.g., Principal / Parent Representative, Delhi Public School"
                          className="w-full pl-11 pr-4 py-3 rounded-xl bg-cream border border-warm-border text-sm text-ink placeholder:text-ink/40 focus:outline-none focus:border-maroon-900 focus:ring-2 focus:ring-maroon-900/25 transition-all disabled:opacity-60"
                        />
                      </div>
                    </div>

                    {/* Optional Message */}
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-maroon-900 mb-1.5"
                      >
                        Message{" "}
                        <span className="text-ink/45 font-normal">
                          (Optional)
                        </span>
                      </label>
                      <div className="relative">
                        <MessageSquare className="w-4 h-4 text-maroon-900/50 absolute left-4 top-3.5 pointer-events-none" />
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={3}
                          disabled={submitting}
                          value={form.message}
                          onChange={(e) =>
                            setForm({ ...form, message: e.target.value })
                          }
                          placeholder="Tell us about your school, student strength, or preferred tasting date..."
                          className="w-full pl-11 pr-4 py-3 rounded-xl bg-cream border border-warm-border text-sm text-ink placeholder:text-ink/40 focus:outline-none focus:border-maroon-900 focus:ring-2 focus:ring-maroon-900/25 transition-all resize-none disabled:opacity-60"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-maroon-900 text-cream font-semibold text-base shadow-[0_10px_28px_rgba(88,17,26,0.22)] hover:bg-maroon-800 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending Inquiry...
                        </>
                      ) : (
                        <>
                          Submit Inquiry
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
