import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { SocialIcons } from "./SocialIcons";
import { SITE, PRODUCTS } from "@/lib/site";
import { useCmsBootstrap } from "@/lib/cms";

export function SiteFooter() {
  const { data: cms } = useCmsBootstrap();
  const s = cms?.settings;
  const products =
    cms?.products && cms.products.length > 0
      ? cms.products.map((p) => ({ slug: p.slug, name: p.name }))
      : PRODUCTS;

  const companyName = s?.company_name || SITE.name;
  const tagline = s?.tagline || SITE.tagline;
  const phone = s?.phone || SITE.phone;
  const phoneDisplay = s?.phone_display || SITE.phoneDisplay;
  const email = s?.email || SITE.email;
  const address = s?.address || SITE.address;

  return (
    <footer
      data-header-theme="dark"
      className="relative z-10 border-t border-white/10 bg-[#0A0D12] text-white"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo inverted />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
            {tagline}. Software engineering and cloud platforms built in Kathmandu.
          </p>
          <div className="mt-5">
            <SocialIcons dark />
          </div>
        </div>

        <div>
          <div className="font-heading text-sm font-semibold text-white">Products</div>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
            {products.map((p) => (
              <li key={p.slug}>
                <Link
                  to="/products/$slug"
                  params={{ slug: p.slug }}
                  className="transition-colors hover:text-[#2DD4BF]"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="font-heading text-sm font-semibold text-white">Company</div>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
            <li><Link to="/about-us" className="transition-colors hover:text-[#2DD4BF]">About Us</Link></li>
            <li><Link to="/pricing" className="transition-colors hover:text-[#2DD4BF]">Pricing</Link></li>
            <li><Link to="/contact" className="transition-colors hover:text-[#2DD4BF]">Contact</Link></li>
            <li><Link to="/products" className="transition-colors hover:text-[#2DD4BF]">All Products</Link></li>
          </ul>
        </div>

        <div>
          <div className="font-heading text-sm font-semibold text-white">Get in touch</div>
          <ul className="mt-4 space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 text-[#2DD4BF]" />
              <a href={`tel:${phone}`} className="transition-colors hover:text-white">{phoneDisplay}</a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 text-[#2DD4BF]" />
              <a href={`mailto:${email}`} className="transition-colors hover:text-white">{email}</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-[#2DD4BF]" />
              <span>{address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {companyName} Pvt. Ltd. All rights reserved.
      </div>
    </footer>
  );
}
