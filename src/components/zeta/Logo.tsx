import { Link } from "@tanstack/react-router";

export function Logo({
  compact = false,
  inverted = false,
  className = "",
}: {
  compact?: boolean;
  inverted?: boolean;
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
        className={`w-auto object-contain transition-all duration-200 group-hover:scale-[1.02] ${
          compact ? "h-8" : "h-10 sm:h-11"
        } ${inverted ? "brightness-0 invert" : ""}`}
      />
    </Link>
  );
}
