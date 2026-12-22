export const HOSTEL_TIMEZONE = "Asia/Kolkata";

/**
 * Returns today's date in YYYY-MM-DD format according to Asia/Kolkata (IST).
 */
export function getTodayISTDateString(now: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: HOSTEL_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(now);
}

/**
 * Formats a UTC Date or ISO timestamp in Asia/Kolkata human-readable format.
 */
export function formatISTDateTime(input: Date | string): string {
  const date = typeof input === "string" ? new Date(input) : input;
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: HOSTEL_TIMEZONE,
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

/**
 * Formats a YYYY-MM-DD date string for display in India (e.g., "24 Dec 2026").
 */
export function formatVisitDateDisplay(dateStr: string): string {
  const [year, month, day] = dateStr.split("-").map(Number);
  if (!year || !month || !day) return dateStr;
  const utcDate = new Date(Date.UTC(year, month - 1, day, 6, 0, 0));
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: HOSTEL_TIMEZONE,
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(utcDate);
}
