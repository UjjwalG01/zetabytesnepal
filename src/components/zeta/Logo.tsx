import { Link } from "@tanstack/react-router";

export function Logo({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <Link
      to="/"
      className={`group inline-flex items-center focus:outline-none ${className}`}
      aria-label="Zetabytes Nepal Pvt. Ltd. — Home"
    >
      <img
        src="/logo.png"
        alt="Zetabytes Nepal Pvt. Ltd."
        className={`w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02] ${
          compact ? "h-8" : "h-10 sm:h-11"
        }`}
      />
    </Link>
  );
}
