import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

/**
 * Display date in the original Field Notes format, e.g. "August 25, 2026".
 * Post dates are calendar dates stored as midnight UTC, so they are shown in
 * UTC unless a post sets its own timezone; converting midnight UTC to
 * America/New_York would show the previous day.
 */
export function formatDate(date: string | Date, tz?: string) {
  const d = tz ? dayjs(date).tz(tz) : dayjs(date).utc();
  return { display: d.format("MMMM D, YYYY"), iso: d.toISOString() };
}
