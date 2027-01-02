import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE, SITE_URL } from "@/lib/site";
import { useCmsBootstrap } from "@/lib/cms";
import { useTrial } from "@/lib/trial-context";
import { SocialIcons } from "@/components/zeta/SocialIcons";
import { NepalDotMap } from "@/components/zeta/NepalDotMap";
import { apiFetch, type PublicLeadResponse } from "@/lib/api";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact — Zetabytes Nepal" },
      {
        name: "description",
        content: `Get in touch with Zetabytes Nepal. Call ${SITE.phoneDisplay} or email ${SITE.email}.`,
      },
      { property: "og:title", content: "Contact Zetabytes Nepal" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/contact` }],
  }),
});

const EXTRA_TOPICS = [
  "School Data Migration",
  "Custom Software",
  "Cloud & API Integration",
  "General Inquiry",
];

function ContactPage() {
  const { prefill } = useTrial();
  const { data: cms } = useCmsBootstrap();
  const s = cms?.settings;

  const emailDisplay = s?.email || SITE.email;
  const phone = s?.phone || SITE.phone;
  const phoneDisplay = s?.phone_display || SITE.phoneDisplay;
  const whatsapp = s?.whatsapp || SITE.whatsapp;
  const address = s?.address || SITE.address;

  const topicOptions = [
    ...(cms?.products?.map((p) => ({ label: p.name, slug: p.slug })) ?? [
      { label: "Shaurya Software", slug: "zean-school" },
      { label: "Student/Parent Portal", slug: "student-portal" },
    ]),
    ...EXTRA_TOPICS.map((label) => ({ label, slug: null as string | null })),
  ];

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [org, setOrg] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string>("General Inquiry");
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [sending, setSending] = useState(false);
  const [submittedWhatsapp, setSubmittedWhatsapp] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{
    firstName?: string;
    org?: string;
    email?: string;
    message?: string;
    general?: string;
  }>({});

  const clearError = (key: keyof typeof fieldErrors) => {
    setFieldErrors((prev) =>
      prev[key] ? { ...prev, [key]: undefined, general: undefined } : prev,
    );
  };

  useEffect(() => {
    if (prefill.productSlug) {
      const match = topicOptions.find((t) => t.slug === prefill.productSlug);
      if (match) {
        setSelectedTopic(match.label);
        setSelectedSlug(match.slug);
      }
    }
    if (prefill.planLabel) {
      setMessage((prev) => prev || `Interested in ${prefill.planLabel}.`);
    }
  }, [prefill.productSlug, prefill.planLabel]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
    const nextErrors: typeof fieldErrors = {};

    if (fullName.length < 2) {
      nextErrors.firstName = "Please enter your name";
    }
    if (org.trim().length < 2) {
      nextErrors.org = "Please enter your organization name";
    }
    if (!emailInput.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.trim())) {
      nextErrors.email = "Enter a valid email address";
    }
    if (!message.trim()) {
      nextErrors.message = "Please tell us a little about your project";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setSending(true);
    try {
      const saved = await apiFetch<PublicLeadResponse>("/public/leads", {
        method: "POST",
        body: JSON.stringify({
          source: "contact",
          topic: selectedTopic,
          product_slug: selectedSlug,
          plan_label: prefill.planLabel || null,
          organization: org.trim(),
          contact_name: fullName,
          phone: "",
          email: emailInput.trim(),
          message: message.trim(),
          website,
        }),
      });
      setSubmittedWhatsapp(saved.whatsapp_url);
      toast.success("Message received! Our Kathmandu team will get back to you shortly.");
      setFirstName("");
      setLastName("");
      setOrg("");
      setEmailInput("");
      setMessage("");
    } catch (err) {
      const msg = (err instanceof Error ? err.message : "Could not send message.").replace(
        /^Value error,\s*/i,
        "",
      );
      const lower = msg.toLowerCase();
      if (lower.includes("email")) {
        setFieldErrors({ email: msg });
      } else {
        setFieldErrors({ general: msg });
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-white text-[#0B1324] dark:bg-[#05070C] dark:text-slate-100">
      {/* 1. ATMOSPHERIC DARK MIDNIGHT NAVY BANNER WITH FLOWING LUMINOUS SILK RIBBON */}
      <section
        data-header-theme="dark"
        className="relative overflow-hidden bg-[#040A18] py-20 text-white sm:py-24"
      >
        {/* Flowing Luminous Silk Light Ribbons (Clearly Visible, GPU-Smooth) */}
        <motion.svg
          viewBox="0 0 1200 420"
          fill="none"
          preserveAspectRatio="none"
          animate={{ x: [0, -28, 16, 0], y: [0, -14, 10, 0], scale: [1, 1.04, 0.98, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-0 h-full w-[112%] -left-[6%] opacity-90 will-change-transform"
          aria-hidden
        >
          <defs>
            <linearGradient id="contactRibbonA" x1="25%" y1="0%" x2="95%" y2="100%">
              <stop offset="0%" stopColor="#0A192F" stopOpacity="0" />
              <stop offset="35%" stopColor="#1D4ED8" stopOpacity="0.45" />
              <stop offset="65%" stopColor="#38BDF8" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#040A18" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="contactRibbonB" x1="40%" y1="100%" x2="90%" y2="0%">
              <stop offset="0%" stopColor="#040A18" stopOpacity="0" />
              <stop offset="45%" stopColor="#2563EB" stopOpacity="0.55" />
              <stop offset="72%" stopColor="#7DD3FC" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#040A18" stopOpacity="0" />
            </linearGradient>
            <filter id="silkBlur" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="14" />
            </filter>
          </defs>

          {/* Broad Flowing Aurora Silk Fold */}
          <path
            d="M420 440 C 560 300, 680 180, 820 40 C 900 -40, 1040 -20, 1180 60 L 1220 220 C 1020 130, 880 220, 740 360 C 660 440, 520 460, 420 440 Z"
            fill="url(#contactRibbonA)"
            filter="url(#silkBlur)"
          />

          {/* Crisp Sweeping Light Edge Ribbon */}
          <path
            d="M520 430 C 680 260, 790 120, 1080 -20"
            stroke="url(#contactRibbonB)"
            strokeWidth="36"
            strokeLinecap="round"
            filter="url(#silkBlur)"
          />
          <path
            d="M540 420 C 700 250, 810 115, 1090 -10"
            stroke="#93C5FD"
            strokeOpacity="0.45"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </motion.svg>

        {/* Secondary Slow Ambient Glow Pulse */}
        <motion.div
          animate={{ opacity: [0.35, 0.65, 0.35], scale: [1, 1.12, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-16 top-1/2 h-[340px] w-[480px] -translate-y-1/2 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(56,189,248,0.38) 0%, rgba(37,99,235,0.22) 50%, rgba(4,10,24,0) 75%)",
          }}
          aria-hidden
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#38BDF8]">
              CONTACT US
            </div>
            <h1 className="mt-4 font-heading text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-white sm:text-5xl lg:text-[56px]">
              Let&apos;s build better
              <br />
              <span className="text-[#38BDF8]">school operations</span>
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Interested in <strong className="font-semibold text-white">Shaurya School</strong>?
              Have questions about features, pricing, implementation, or support? Get in touch with
              our team. We&apos;ll help you understand how{" "}
              <strong className="font-semibold text-[#38BDF8]">SHAURYA</strong> can support your
              institution.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. CLEAN 2-COLUMN FORM + ELEVATED GET IN TOUCH CARD */}
      <section data-header-theme="light" className="bg-white py-14 dark:bg-[#05070C] sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Spacious Form */}
            <div className="lg:col-span-7">
              {submittedWhatsapp && (
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200">
                  <span className="inline-flex items-center gap-2 font-medium">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    Your inquiry has been saved. Want a faster response?
                  </span>
                  <a
                    href={submittedWhatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0A192F] px-3.5 py-1.5 text-[11px] font-semibold text-white hover:bg-[#112240] dark:bg-[#2563EB] dark:hover:bg-[#38BDF8] dark:hover:text-[#060D1A]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" /> Continue on WhatsApp
                  </a>
                </div>
              )}

              <form onSubmit={onSubmit} noValidate className="space-y-6">
                {/* Invisible anti-spam honeypot field */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>
                {fieldErrors.general && (
                  <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-600 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-300">
                    {fieldErrors.general}
                  </div>
                )}

                {/* First Name + Last Name */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-first"
                      className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-300"
                    >
                      First Name *
                    </label>
                    <input
                      id="contact-first"
                      type="text"
                      required
                      placeholder="First name"
                      value={firstName}
                      onChange={(e) => {
                        setFirstName(e.target.value);
                        clearError("firstName");
                      }}
                      className={`mt-2 h-11 w-full rounded-lg border px-3.5 text-sm text-[#0B1324] outline-none transition placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500 ${
                        fieldErrors.firstName
                          ? "border-red-500 bg-white ring-2 ring-red-500/15 dark:bg-[#081326]"
                          : "border-slate-200/90 bg-[#F6F8FB] focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/15 dark:border-white/15 dark:bg-[#081326] dark:focus:border-[#38BDF8] dark:focus:bg-[#0E1C33]"
                      }`}
                    />
                    {fieldErrors.firstName && (
                      <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                        {fieldErrors.firstName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-last"
                      className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-300"
                    >
                      Last Name
                    </label>
                    <input
                      id="contact-last"
                      type="text"
                      placeholder="Last name"
                      value={lastName}
                      onChange={(e) => {
                        setLastName(e.target.value);
                        clearError("firstName");
                      }}
                      className="mt-2 h-11 w-full rounded-lg border border-slate-200/90 bg-[#F6F8FB] px-3.5 text-sm text-[#0B1324] outline-none transition placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/15 dark:border-white/15 dark:bg-[#081326] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#38BDF8] dark:focus:bg-[#0E1C33]"
                    />
                  </div>
                </div>

                {/* Organization + Work Email */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-300"
                    >
                      School / Organization *
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      required
                      placeholder="e.g. Himalaya Public School"
                      value={org}
                      onChange={(e) => {
                        setOrg(e.target.value);
                        clearError("org");
                      }}
                      className={`mt-2 h-11 w-full rounded-lg border px-3.5 text-sm text-[#0B1324] outline-none transition placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500 ${
                        fieldErrors.org
                          ? "border-red-500 bg-white ring-2 ring-red-500/15 dark:bg-[#081326]"
                          : "border-slate-200/90 bg-[#F6F8FB] focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/15 dark:border-white/15 dark:bg-[#081326] dark:focus:border-[#38BDF8] dark:focus:bg-[#0E1C33]"
                      }`}
                    />
                    {fieldErrors.org && (
                      <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                        {fieldErrors.org}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-300"
                    >
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@school.edu.np"
                      value={emailInput}
                      onChange={(e) => {
                        setEmailInput(e.target.value);
                        clearError("email");
                      }}
                      className={`mt-2 h-11 w-full rounded-lg border px-3.5 text-sm text-[#0B1324] outline-none transition placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500 ${
                        fieldErrors.email
                          ? "border-red-500 bg-white ring-2 ring-red-500/15 dark:bg-[#081326]"
                          : "border-slate-200/90 bg-[#F6F8FB] focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/15 dark:border-white/15 dark:bg-[#081326] dark:focus:border-[#38BDF8] dark:focus:bg-[#0E1C33]"
                      }`}
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Interactive Pill Chips */}
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-300">
                    How would you like to connect with us?
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {topicOptions.map((opt) => {
                      const active = selectedTopic === opt.label;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => {
                            setSelectedTopic(opt.label);
                            setSelectedSlug(opt.slug);
                          }}
                          className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                            active
                              ? "border-[#0A192F] bg-[#0A192F] text-white dark:border-[#2563EB] dark:bg-[#2563EB]"
                              : "border-slate-200 bg-white text-slate-700 hover:border-[#2563EB] hover:text-[#0A192F] dark:border-white/15 dark:bg-[#101622] dark:text-slate-300 dark:hover:border-[#38BDF8] dark:hover:text-white"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Project Details */}
                <div>
                  <label
                    htmlFor="contact-msg"
                    className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-300"
                  >
                    Tell us about your project *
                  </label>
                  <textarea
                    id="contact-msg"
                    required
                    rows={4}
                    placeholder="Tell us about your school size, current workflow, or what you'd like to build…"
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      clearError("message");
                    }}
                    className={`mt-2 w-full rounded-lg border p-3.5 text-sm text-[#0B1324] outline-none transition placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500 ${
                      fieldErrors.message
                        ? "border-red-500 bg-white ring-2 ring-red-500/15 dark:bg-[#081326]"
                        : "border-slate-200/90 bg-[#F6F8FB] focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/15 dark:border-white/15 dark:bg-[#081326] dark:focus:border-[#38BDF8] dark:focus:bg-[#0E1C33]"
                    }`}
                  />
                  {fieldErrors.message && (
                    <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={sending}
                    className="group inline-flex h-12 items-center gap-2 rounded-lg bg-[#0A192F] px-8 text-sm font-semibold text-white shadow-xs transition hover:bg-[#2563EB] disabled:opacity-60 dark:bg-[#2563EB] dark:hover:bg-[#38BDF8] dark:hover:text-[#060D1A]"
                  >
                    {sending ? "Sending…" : "Send message"}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </form>
            </div>

            {/* Right Column: Elevated GET IN TOUCH Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200/85 bg-[#F8FAFC] p-7 shadow-2xs dark:border-white/10 dark:bg-[#101622]">
                <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0A192F] dark:text-[#38BDF8]">
                  GET IN TOUCH
                </div>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#2563EB] shadow-2xs ring-1 ring-slate-200/80 dark:bg-white/5 dark:text-[#38BDF8] dark:ring-white/10">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-[#0B1324] dark:text-white">
                        General Inquiries
                      </div>
                      <a
                        href={`mailto:${emailDisplay}`}
                        className="mt-0.5 block text-sm font-medium text-[#2563EB] hover:underline dark:text-[#38BDF8]"
                      >
                        {emailDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#2563EB] shadow-2xs ring-1 ring-slate-200/80 dark:bg-white/5 dark:text-[#38BDF8] dark:ring-white/10">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-[#0B1324] dark:text-white">
                        Phone
                      </div>
                      <a
                        href={`tel:${phone}`}
                        className="mt-0.5 block text-sm font-medium text-slate-700 hover:text-[#2563EB] dark:text-slate-300 dark:hover:text-[#38BDF8]"
                      >
                        {phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-2xs ring-1 ring-slate-200/80 dark:bg-white/5 dark:text-emerald-400 dark:ring-white/10">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-[#0B1324] dark:text-white">
                        WhatsApp Direct
                      </div>
                      <a
                        href={`https://wa.me/${whatsapp}`}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-0.5 block text-sm font-medium text-slate-700 hover:text-[#2563EB] dark:text-slate-300 dark:hover:text-[#38BDF8]"
                      >
                        Chat with Kathmandu Team →
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#2563EB] shadow-2xs ring-1 ring-slate-200/80 dark:bg-white/5 dark:text-[#38BDF8] dark:ring-white/10">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-[#0B1324] dark:text-white">
                        Office
                      </div>
                      <div className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                        {address}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-7 border-t border-slate-200/80 pt-6 dark:border-white/10">
                  <Link
                    to="/products"
                    className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0A192F] px-5 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#38BDF8] dark:hover:text-[#060D1A]"
                  >
                    Explore Shaurya Software
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>

                <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-white/10">
                  <div className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                    Follow Us
                  </div>
                  <SocialIcons />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. NEPAL DOT-MATRIX FOOTPRINT MAP (Kathmandu Head Office) */}
      <NepalDotMap address={address} />
    </div>
  );
}
