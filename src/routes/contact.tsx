import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { SITE, SITE_URL } from "@/lib/site";
import { useCmsBootstrap } from "@/lib/cms";
import { useTrial } from "@/lib/trial-context";
import { SocialIcons } from "@/components/zeta/SocialIcons";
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
  "Custom Software",
  "Cloud & API Integration",
  "Mobile App Development",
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
      { label: "Zean Fitness", slug: "zean-fitness" },
      { label: "Zean School", slug: "zean-school" },
      { label: "Student Portal", slug: "student-portal" },
      { label: "Zean Member App", slug: "zean-member-app" },
    ]),
    ...EXTRA_TOPICS.map((label) => ({ label, slug: null as string | null })),
  ];

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [org, setOrg] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string>("General Inquiry");
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [submittedWhatsapp, setSubmittedWhatsapp] = useState<string | null>(null);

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
    if (!fullName) {
      toast.error("Please enter your name");
      return;
    }

    setSending(true);
    try {
      const saved = await apiFetch<PublicLeadResponse>("/public/leads", {
        method: "POST",
        body: JSON.stringify({
          source: "contact",
          topic: selectedTopic,
          product_slug: selectedSlug,
          plan_label: prefill.planLabel || null,
          organization: org.trim() || "Individual",
          contact_name: fullName,
          phone: phoneInput.trim(),
          email: emailInput.trim() || null,
          message: message.trim(),
        }),
      });
      setSubmittedWhatsapp(saved.whatsapp_url);
      toast.success("Message received! Our Kathmandu team will get back to you shortly.");
      setFirstName("");
      setLastName("");
      setOrg("");
      setPhoneInput("");
      setEmailInput("");
      setMessage("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not send message. Please check your phone number.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="min-h-[calc(100vh-78px)] bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Headline + Clean Editorial Form */}
          <div className="lg:col-span-7">
            <h1 className="font-heading text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-[#0D0E12] sm:text-5xl">
              Let us be your
              <br />
              <span className="text-[#0D9488]">engineering partner!</span>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              Fill out the form below and tell us about your project, challenge, or idea.
            </p>

            {submittedWhatsapp && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs text-emerald-900">
                <span className="inline-flex items-center gap-2 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Your inquiry has been saved. Want a faster response?
                </span>
                <a
                  href={submittedWhatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0E262B] px-3.5 py-1.5 text-[11px] font-semibold text-white hover:bg-[#143B41]"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> Continue on WhatsApp
                </a>
              </div>
            )}

            <form onSubmit={onSubmit} className="mt-8 space-y-6">
              {/* Full Name (2 inputs side-by-side) */}
              <div>
                <label className="block text-sm font-medium text-[#0D0E12]">Your full name *</label>
                <div className="mt-2 grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="e.g. Aarav"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-[#0D0E12] outline-none transition placeholder:text-slate-400 focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/15"
                  />
                  <input
                    type="text"
                    placeholder="e.g. Shrestha"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-[#0D0E12] outline-none transition placeholder:text-slate-400 focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/15"
                  />
                </div>
              </div>

              {/* Organization + Phone */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-org" className="block text-sm font-medium text-[#0D0E12]">
                    Organization *
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    required
                    placeholder="e.g. Himalayan Holdings"
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-[#0D0E12] outline-none transition placeholder:text-slate-400 focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/15"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-[#0D0E12]">
                    Phone number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    placeholder="+977 98XXXXXXXX"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-[#0D0E12] outline-none transition placeholder:text-slate-400 focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/15"
                  />
                </div>
              </div>

              {/* Work Email */}
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-[#0D0E12]">
                  Work email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="name@company.com"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-[#0D0E12] outline-none transition placeholder:text-slate-400 focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/15"
                />
              </div>

              {/* Interactive Pill Chips */}
              <div>
                <div className="text-sm font-medium text-[#0D0E12]">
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
                            ? "border-[#0E262B] bg-[#0E262B] text-white"
                            : "border-slate-200 bg-white text-slate-700 hover:border-[#0D9488] hover:text-[#0E262B]"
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
                <label htmlFor="contact-msg" className="block text-sm font-medium text-[#0D0E12]">
                  Tell us about your project *
                </label>
                <textarea
                  id="contact-msg"
                  required
                  rows={4}
                  placeholder="e.g., We're looking to deploy a management platform or build a custom web & mobile application…"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white p-3.5 text-sm text-[#0D0E12] outline-none transition placeholder:text-slate-400 focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/15"
                />
              </div>

              <div>
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#0E262B] px-8 text-sm font-semibold text-white shadow-xs transition hover:bg-[#143B41] disabled:opacity-60"
                >
                  {sending ? "Sending…" : "Send message"}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Clean Divided Direct Channels + CTA */}
          <div className="lg:col-span-5 lg:pt-28">
            <div className="divide-y divide-slate-200 text-sm leading-relaxed text-slate-700">
              <div className="pb-5">
                For product demos, partnerships, and general inquiries, email{" "}
                <a
                  href={`mailto:${emailDisplay}`}
                  className="font-medium text-[#0D9488] hover:underline"
                >
                  {emailDisplay}
                </a>{" "}
                or call{" "}
                <a
                  href={`tel:${phone}`}
                  className="font-medium text-[#0D9488] hover:underline"
                >
                  {phoneDisplay}
                </a>
                .
              </div>

              <div className="py-5">
                Prefer a quick chat? Message our Kathmandu engineering &amp; sales team directly on{" "}
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#0D9488] hover:underline"
                >
                  WhatsApp ({phoneDisplay})
                </a>
                .
              </div>

              <div className="py-5">
                Visit our office in person at{" "}
                <span className="font-medium text-[#0D0E12]">{address}</span>.
              </div>
            </div>

            <div className="mt-8">
              <div className="font-heading text-lg font-semibold text-[#0E262B]">
                Exploring our platforms?
              </div>
              <Link
                to="/products"
                className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0E262B] px-6 text-sm font-semibold text-white shadow-xs transition hover:bg-[#143B41]"
              >
                Explore Our Products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 border-t border-slate-100 pt-6">
              <div className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                Follow us
              </div>
              <SocialIcons />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
