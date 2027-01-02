import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, Mail, MapPin, Phone } from "lucide-react";
import { SITE, SITE_URL } from "@/lib/site";
import { useCmsBootstrap } from "@/lib/cms";
import { Reveal } from "@/components/zeta/Reveal";

export const Route = createFileRoute("/terms-and-conditions")({
  component: TermsAndConditionsPage,
  head: () => ({
    meta: [
      { title: "Terms and Conditions — Zetabytes Nepal" },
      {
        name: "description",
        content:
          "Read the Terms and Conditions governing the use of Zetabytes Nepal Pvt. Ltd. websites, SaaS platforms, and software engineering services.",
      },
      { property: "og:title", content: "Terms and Conditions — Zetabytes Nepal" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/terms-and-conditions` }],
  }),
});

const SECTIONS = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    paragraphs: [
      "By accessing or using the website, SaaS platforms, mobile applications, or software engineering services provided by Zetabytes Nepal Pvt. Ltd. (“Zetabytes Nepal”, “we”, “us”, or “our”), you agree to be bound by these Terms and Conditions.",
      "If you are entering into these Terms on behalf of a company, school, fitness club, or other legal entity, you represent that you have the authority to bind that organization to these Terms. If you do not agree, you must not access or use our services.",
    ],
  },
  {
    id: "services",
    title: "2. Services & Platforms",
    paragraphs: [
      "Zetabytes Nepal designs, develops, hosts, and maintains cloud-based SaaS products, companion mobile applications, web portals, and custom software systems tailored for organizations in Nepal and beyond.",
      "Specific deliverables, onboarding timelines, custom integrations, and service levels for enterprise or custom engineering engagements may be governed by a separate written agreement or Service Level Agreement (SLA), which will take precedence in the event of a conflict.",
    ],
  },
  {
    id: "accounts",
    title: "3. Accounts & Security",
    paragraphs: [
      "To use certain platforms or administrative portals, you must maintain accurate organization and user account details. You are responsible for safeguarding login credentials, role permissions, and all activity performed under your accounts.",
      "You agree to notify us promptly if you suspect any unauthorized access, compromised password, or security incident affecting your account.",
    ],
  },
  {
    id: "billing",
    title: "4. Pricing, NPR Billing & Payments",
    paragraphs: [
      "Subscription plans and service fees are billed in Nepalese Rupees (NPR) unless explicitly agreed otherwise in writing. Payments may be made via direct bank transfer or mutually agreed payment methods, with VAT-compliant invoicing where applicable.",
      "Recurring subscriptions renew according to the billing cycle selected (monthly or annually) unless canceled prior to the next renewal date. Fees paid for active billing periods or completed custom engineering milestones are non-refundable except where required by law or explicitly stated in a written agreement.",
    ],
  },
  {
    id: "acceptable-use",
    title: "5. Acceptable Use",
    paragraphs: [
      "You agree not to misuse our platforms or infrastructure. Prohibited activities include attempting to bypass authentication or access controls, reverse-engineering or scraping protected services, transmitting malicious code, or using our systems for unlawful, fraudulent, or abusive purposes.",
      "We reserve the right to suspend or restrict access if an account poses a security risk, disrupts service availability for other customers, or violates applicable law.",
    ],
  },
  {
    id: "intellectual-property",
    title: "6. Intellectual Property",
    paragraphs: [
      "All software source code, interfaces, designs, trademarks, logos, documentation, and underlying architecture of Zetabytes Nepal’s SaaS products remain the exclusive intellectual property of Zetabytes Nepal Pvt. Ltd. We grant you a limited, non-exclusive, non-transferable license to use the subscribed software during your active subscription term.",
      "Ownership of bespoke software deliverables created under a custom development contract is governed by the terms of that signed project agreement upon full payment.",
    ],
  },
  {
    id: "data-ownership",
    title: "7. Customer Data & Confidentiality",
    paragraphs: [
      "You retain full ownership of all operational records, member/student profiles, billing ledgers, and content you upload or generate within our platforms (“Customer Data”).",
      "We treat Customer Data as confidential, maintain encrypted backups, and access it only as necessary to provide support, perform requested data migrations, maintain system reliability, or comply with legal obligations.",
    ],
  },
  {
    id: "availability",
    title: "8. Service Availability & Support",
    paragraphs: [
      "We strive to maintain high availability across our hosted platforms and schedule routine maintenance to minimize disruption. Support, onboarding, and training are provided by our Kathmandu team in Nepali and English according to your plan.",
      "We are not responsible for downtime or delays caused by third-party networks, local ISP outages, SMS carrier delays, or client-side hardware issues.",
    ],
  },
  {
    id: "termination",
    title: "9. Cancellation & Termination",
    paragraphs: [
      "You may request cancellation of your subscription before the next billing cycle by contacting our team. Upon termination or non-renewal, we can provide an export of your Customer Data in a standard format (such as CSV) within 30 days of written request, after which inactive data may be securely purged.",
      "We may suspend or terminate access for material breach of these Terms or overdue unpaid invoices after providing reasonable notice.",
    ],
  },
  {
    id: "liability",
    title: "10. Limitation of Liability",
    paragraphs: [
      "Our platforms and website are provided on an “as is” and “as available” basis. To the maximum extent permitted by applicable law, Zetabytes Nepal Pvt. Ltd. shall not be liable for any indirect, incidental, consequential, or lost-profit damages arising from your use of or inability to use our services.",
      "In all cases, our total aggregate liability relating to any claim shall not exceed the total fees paid by you to Zetabytes Nepal during the three (3) months preceding the event giving rise to the claim.",
    ],
  },
  {
    id: "governing-law",
    title: "11. Changes & Governing Law",
    paragraphs: [
      "We may update these Terms and Conditions from time to time to reflect improvements in our services or changes in applicable regulations. The revised effective date will be posted at the top of this page, and continued use of our services constitutes acceptance of the updated Terms.",
      "These Terms are governed by and construed in accordance with the laws of Nepal. Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the courts of Kathmandu, Nepal.",
    ],
  },
] as const;

function TermsAndConditionsPage() {
  const { data: cms } = useCmsBootstrap();
  const s = cms?.settings;

  const companyName = s?.company_name || SITE.name;
  const email = s?.email || SITE.email;
  const phone = s?.phone || SITE.phone;
  const phoneDisplay = s?.phone_display || SITE.phoneDisplay;
  const address = s?.address || SITE.address;

  return (
    <div className="bg-white text-[#0B1324] dark:bg-[#05070C] dark:text-slate-100">
      {/* Dark Architectural Header Band */}
      <section
        data-header-theme="dark"
        className="relative overflow-hidden text-white"
        style={{
          background: "linear-gradient(155deg, #071222 0%, #0A192F 55%, #0F223D 100%)",
        }}
      >
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-20 sm:px-6 lg:px-8 lg:pb-20 lg:pt-24">
          <Reveal y={18}>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#38BDF8]">
              <FileText className="h-3.5 w-3.5" />
              Legal
            </span>
            <h1 className="mt-5 font-heading text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
              Terms and Conditions
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200/85 sm:text-base">
              Please read these Terms and Conditions carefully before using the websites, software
              platforms, or engineering services provided by {companyName} Pvt. Ltd.
            </p>
            <div className="mt-6 text-xs font-medium text-slate-300/75">
              Last updated: December 2026 · Jurisdiction: Kathmandu, Nepal
            </div>
          </Reveal>
        </div>
      </section>

      {/* Main Content with Sticky Table of Contents */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Sticky TOC */}
          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-6 dark:border-white/10 dark:bg-[#101622] lg:sticky lg:top-24">
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2563EB] dark:text-[#38BDF8]">
                On this page
              </div>
              <nav className="mt-4 space-y-2" aria-label="Terms sections">
                {SECTIONS.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="block text-xs font-medium text-slate-600 transition hover:text-[#0A192F] dark:text-slate-300 dark:hover:text-[#38BDF8] sm:text-[13px]"
                  >
                    {sec.title}
                  </a>
                ))}
                <a
                  href="#contact-legal"
                  className="block text-xs font-medium text-slate-600 transition hover:text-[#0A192F] dark:text-slate-300 dark:hover:text-[#38BDF8] sm:text-[13px]"
                >
                  12. Contact Information
                </a>
              </nav>
            </div>
          </aside>

          {/* Right Terms Content */}
          <div className="space-y-10 lg:col-span-8">
            {SECTIONS.map((sec) => (
              <article
                key={sec.id}
                id={sec.id}
                className="scroll-mt-24 border-b border-slate-200/70 pb-8 last:border-b-0 dark:border-white/10"
              >
                <h2 className="font-heading text-xl font-bold tracking-tight text-[#0B1324] dark:text-white sm:text-2xl">
                  {sec.title}
                </h2>
                <div className="mt-3.5 space-y-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[15px]">
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </article>
            ))}

            {/* Section 12: Contact Information */}
            <article
              id="contact-legal"
              className="scroll-mt-24 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-6 dark:border-white/10 dark:bg-[#101622] sm:p-8"
            >
              <h2 className="font-heading text-xl font-bold tracking-tight text-[#0B1324] dark:text-white sm:text-2xl">
                12. Contact Information
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[15px]">
                If you have any questions about these Terms and Conditions, billing, or data
                policies, please reach out to our team:
              </p>
              <ul className="mt-5 space-y-3 text-sm text-slate-700 dark:text-slate-200">
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#2563EB] dark:text-[#38BDF8]" />
                  <a
                    href={`mailto:${email}`}
                    className="font-medium hover:text-[#2563EB] dark:hover:text-[#38BDF8]"
                  >
                    {email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#2563EB] dark:text-[#38BDF8]" />
                  <a
                    href={`tel:${phone}`}
                    className="font-medium hover:text-[#2563EB] dark:hover:text-[#38BDF8]"
                  >
                    {phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-[#2563EB]" />
                  <span>
                    {companyName} Pvt. Ltd., {address}
                  </span>
                </li>
              </ul>
              <div className="mt-6">
                <Link
                  to="/contact"
                  className="inline-flex h-10 items-center rounded-lg bg-[#0A192F] px-5 text-xs font-semibold text-white transition hover:bg-[#112240]"
                >
                  Contact our team →
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
