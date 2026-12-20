const NEPAL_TIMEZONE = "Asia/Kathmandu";

/**
 * Returns the active monthly CMS route slug in Nepal time, e.g. "zb-202612".
 */
export function getCurrentCmsSlug(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: NEPAL_TIMEZONE,
    year: "numeric",
    month: "2-digit",
  }).formatToParts(date);

  const year = parts.find((p) => p.type === "year")?.value ?? String(date.getFullYear());
  const month =
    parts.find((p) => p.type === "month")?.value ?? String(date.getMonth() + 1).padStart(2, "0");

  return `zb-${year}${month}`;
}

export function isCurrentCmsPath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, "");
  return normalized === `/${getCurrentCmsSlug()}`;
}
