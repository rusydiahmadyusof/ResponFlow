import { addDays, startOfDay } from "date-fns";
import { fromZonedTime, toZonedTime } from "date-fns-tz";

/** Malaysia business timezone for follow-up buckets (PRD / pilot). */
export const FOLLOW_UP_TIMEZONE = "Asia/Kuala_Lumpur";

/**
 * Returns UTC instants for the start of "today" and "tomorrow" in Kuala Lumpur,
 * plus the instant for the start of the day after tomorrow (for upper-bound checks).
 */
export function getFollowUpDayBoundsUtc(now: Date = new Date()) {
  const zonedNow = toZonedTime(now, FOLLOW_UP_TIMEZONE);
  const startTodayLocal = startOfDay(zonedNow);
  const startTodayUtc = fromZonedTime(startTodayLocal, FOLLOW_UP_TIMEZONE);
  const startTomorrowUtc = fromZonedTime(
    addDays(startTodayLocal, 1),
    FOLLOW_UP_TIMEZONE,
  );
  return { startTodayUtc, startTomorrowUtc };
}

export type FollowUpBucket = "overdue" | "today" | "upcoming";
