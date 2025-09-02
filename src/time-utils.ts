import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";

dayjs.extend(duration);

/**
 * Parses a "HH:MM" string into hours and minutes. Missing parts default to 0.
 * @param timeStr The time string in "HH:MM" format.
 * @returns An object with hours and minutes.
 */
export const parseHHMM = (
  timeStr: string
): { hours: number; minutes: number } => {
  const parts = timeStr.split(":").map(Number);
  const hours = parts[0] || 0;
  const minutes = parts[1] || 0;
  return { hours, minutes };
};

/**
 * Converts hours and minutes to total minutes.
 * @param hours The number of hours.
 * @param minutes The number of minutes.
 * @returns The total number of minutes.
 */
export const toMinutes = (hours: number, minutes: number): number => {
  return hours * 60 + minutes;
};

/**
 * Converts total minutes back to hours and minutes.
 * @param totalMinutes The total number of minutes.
 * @returns An object with hours and minutes.
 */
export const fromMinutes = (
  totalMinutes: number
): { hours: number; minutes: number } => {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return { hours, minutes };
};

/**
 * Formats total minutes into "HH:MM" string, clamping negatives to "00:00".
 * @param totalMinutes The total number of minutes.
 * @returns The formatted time string.
 */
export const formatHHMM = (totalMinutes: number): string => {
  if (totalMinutes < 0) {
    return "00:00";
  }
  const { hours, minutes } = fromMinutes(totalMinutes);
  const paddedHours = String(hours).padStart(2, "0");
  const paddedMinutes = String(minutes).padStart(2, "0");
  return `${paddedHours}:${paddedMinutes}`;
};

/**
 * Calculates the leave time based on worked time, target time, and start time.
 * @param workedTimeMinutes Total minutes worked until yesterday.
 * @param targetTimeMinutes Monthly target minutes.
 * @param startTimeMinutes Today's start time in minutes from midnight.
 * @param messages Translation messages.
 * @returns A string indicating leave time or a message.
 */
export const calculateLeaveTime = (
  workedTimeMinutes: number,
  targetTimeMinutes: number,
  startTimeMinutes: number,
  messages: Record<string, string>
): string => {
  if (workedTimeMinutes >= targetTimeMinutes) {
    return messages.dobbyIsFree;
  }

  const remainingTodayMinutes = targetTimeMinutes - workedTimeMinutes;
  const lunchBreakMinutes = 60; // Fixed 60-minute lunch
  let leaveTimeMinutes =
    startTimeMinutes + remainingTodayMinutes + lunchBreakMinutes;

  const tenPMInMinutes = toMinutes(22, 0); // 22:00

  if (leaveTimeMinutes > tenPMInMinutes) {
    return messages.notYet;
  } else {
    return formatHHMM(leaveTimeMinutes);
  }
};

/**
 * Calculates total worked time and difference against target.
 * @param workedTimeMinutes Total minutes worked until yesterday.
 * @param targetTimeMinutes Monthly target minutes.
 * @param startTimeMinutes Today's start time in minutes from midnight.
 * @param endTimeMinutes Today's end time in minutes from midnight.
 * @param messages Translation messages.
 * @returns An object with total worked time formatted and difference string.
 */
export const calculateTotals = (
  workedTimeMinutes: number,
  targetTimeMinutes: number,
  startTimeMinutes: number,
  endTimeMinutes: number,
  messages: Record<string, string>,
  locale: "en" | "ko"
): {
  totalWorkedStr: string;
  diffVsTarget: string;
  status: "under" | "over" | "equal";
} => {
  const lunchBreakMinutes = 60; // Fixed 60-minute lunch
  const todayWorkedMinutes =
    endTimeMinutes - startTimeMinutes - lunchBreakMinutes;
  const totalWorkedMinutes =
    workedTimeMinutes + Math.max(0, todayWorkedMinutes);

  const totalWorkedStr = formatHHMM(totalWorkedMinutes);

  const diff = totalWorkedMinutes - targetTimeMinutes;
  let diffVsTarget: string;
  let status: "under" | "over" | "equal";

  if (diff === 0) {
    status = "equal";
    diffVsTarget = messages.completed;
  } else if (diff > 0) {
    status = "over";
    const { hours, minutes } = fromMinutes(diff);
    if (locale === "ko") {
      diffVsTarget = `${hours}시간 ${minutes}분 ${messages.over}`; // e.g., 2시간 10분 초과
    } else {
      diffVsTarget = `${hours}h ${minutes}m ${messages.over}`; // e.g., 2h 10m Over
    }
  } else {
    status = "under";
    const { hours, minutes } = fromMinutes(Math.abs(diff));
    if (locale === "ko") {
      diffVsTarget = `${hours}시간 ${minutes}분 ${messages.needed}`; // e.g., 31시간 20분 부족
    } else {
      diffVsTarget = `${hours}h ${minutes}m ${messages.needed}`; // e.g., 31h 20m Needed
    }
  }

  return { totalWorkedStr, diffVsTarget, status };
};

/**
 * Calculates the average daily hours needed for remaining days.
 * @param workedTimeMinutes Total minutes worked until yesterday.
 * @param targetTimeMinutes Monthly target minutes.
 * @param remainingDays Number of remaining workdays.
 * @param messages Translation messages.
 * @returns A string with formatted average daily hours and remaining days.
 */
export const calculateAveragePerRemainingDays = (
  workedTimeMinutes: number,
  targetTimeMinutes: number,
  remainingDays: number,
  messages: Record<string, string>
): string => {
  const leftMinutes = Math.max(0, targetTimeMinutes - workedTimeMinutes);
  if (remainingDays <= 0) {
    return messages.noRemainingDays;
  }
  const avgPerDayMinutes = Math.ceil(leftMinutes / remainingDays);
  const formattedAvg = formatHHMM(avgPerDayMinutes);
  return `${formattedAvg} ${messages.perDay} (${remainingDays} ${messages.daysRemaining})`;
};
