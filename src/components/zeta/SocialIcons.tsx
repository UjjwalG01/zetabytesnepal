import { Facebook, Instagram, Linkedin, Youtube, Twitter } from "lucide-react";
import { SITE } from "@/lib/site";
import { useCmsBootstrap } from "@/lib/cms";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

const SOCIAL_KEYS = [
  { key: "facebook", Icon: Facebook, label: "Facebook" },
  { key: "instagram", Icon: Instagram, label: "Instagram" },
  { key: "tiktok", Icon: TikTokIcon, label: "TikTok" },
  { key: "linkedin", Icon: Linkedin, label: "LinkedIn" },
  { key: "youtube", Icon: Youtube, label: "YouTube" },
  { key: "twitter", Icon: Twitter, label: "Twitter" },
] as const;

export function SocialIcons({
  size = "md",
  dark = false,
}: {
  size?: "sm" | "md";
  dark?: boolean;
}) {
  const { data: cms } = useCmsBootstrap();
  const links: Record<string, string> = cms?.settings?.social_links ?? SITE.social;
  const visibleItems = SOCIAL_KEYS.map((item) => ({
    ...item,
    href: (links[item.key] ?? "").trim(),
  })).filter((item) => item.href.length > 0 && item.href !== "#");

  const box = size === "sm" ? "h-7 w-7" : "h-9 w-9";
  const icon = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";
  return (
    <div className="flex items-center gap-2">
      {visibleItems.map(({ href, Icon, label }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          target="_blank"
          rel="noreferrer"
          className={`${box} inline-flex items-center justify-center rounded-full border transition ${
            dark
              ? "border-white/15 bg-white/5 text-slate-400 hover:border-[#2DD4BF] hover:bg-[#2DD4BF]/15 hover:text-[#2DD4BF]"
              : "border-border bg-card text-muted-foreground hover:border-brand hover:bg-brand hover:text-brand-foreground"
          }`}
        >
          <Icon className={icon} />
        </a>
      ))}
    </div>
  );
}
