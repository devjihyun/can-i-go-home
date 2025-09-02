import dayjs, { Dayjs } from 'dayjs';
import duration from 'dayjs/plugin/duration';

dayjs.extend(duration);

/**
 * Parses a "HH:MM" string into hours and minutes. Missing parts default to 0.
 * @param timeStr The time string in "HH:MM" format.
 * @returns An object with hours and minutes.
 */
export const parseHHMM = (timeStr: string): { hours: number; minutes: number } => {
  const parts = timeStr.split(':').map(Number);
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
export const fromMinutes = (totalMinutes: number): { hours: number; minutes: number } => {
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
    return '00:00';
  }
  const { hours, minutes } = fromMinutes(totalMinutes);
  const paddedHours = String(hours).padStart(2, '0');
  const paddedMinutes = String(minutes).padStart(2, '0');
  return `${paddedHours}:${paddedMinutes}`;
};

/**
 * Calculates the leave time based on worked time, target time, and start time.
 * @param workedTimeMinutes Total minutes worked until yesterday.
 * @param targetTimeMinutes Monthly target minutes.
 * @param startTime Today's start time in minutes from midnight.
 * @returns A string indicating leave time or a message.
 */
export const calculateLeaveTime = (
  workedTimeMinutes: number,
  targetTimeMinutes: number,
  startTimeMinutes: number,
): string => {
  if (workedTimeMinutes >= targetTimeMinutes) {
    return 'Dobby is free!';
  }

  const remainingTodayMinutes = targetTimeMinutes - workedTimeMinutes;
  const lunchBreakMinutes = 60; // Fixed 60-minute lunch
  let leaveTimeMinutes = startTimeMinutes + remainingTodayMinutes + lunchBreakMinutes;

  const tenPMInMinutes = toMinutes(22, 0); // 22:00

  if (leaveTimeMinutes > tenPMInMinutes) {
    return '아직 멀었어요..';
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
 * @returns An object with total worked time formatted and difference string.
 */
export const calculateTotals = (
  workedTimeMinutes: number,
  targetTimeMinutes: number,
  startTimeMinutes: number,
  endTimeMinutes: number,
): { totalWorkedStr: string; diffVsTarget: string } => {
  const lunchBreakMinutes = 60; // Fixed 60-minute lunch
  const todayWorkedMinutes = endTimeMinutes - startTimeMinutes - lunchBreakMinutes;
  const totalWorkedMinutes = workedTimeMinutes + Math.max(0, todayWorkedMinutes);

  const totalWorkedStr = formatHHMM(totalWorkedMinutes);

  let diffVsTarget: string;
  if (totalWorkedMinutes === targetTimeMinutes) {
    diffVsTarget = 'Completed';
  } else if (totalWorkedMinutes > targetTimeMinutes) {
    const diff = totalWorkedMinutes - targetTimeMinutes;
    const { hours, minutes } = fromMinutes(diff);
    diffVsTarget = `+${hours} hour ${minutes} min Overed`;
  } else {
    const diff = targetTimeMinutes - totalWorkedMinutes;
    const { hours, minutes } = fromMinutes(diff);
    diffVsTarget = `-${hours} hour ${minutes} min Needed`;
  }

  return { totalWorkedStr, diffVsTarget };
};

/**
 * Calculates the average daily hours needed for remaining days.
 * @param workedTimeMinutes Total minutes worked until yesterday.
 * @param targetTimeMinutes Monthly target minutes.
 * @param remainingDays Number of remaining workdays.
 * @returns A string with formatted average daily hours and remaining days.
 */
export const calculateAveragePerRemainingDays = (
  workedTimeMinutes: number,
  targetTimeMinutes: number,
  remainingDays: number,
): string => {
  const leftMinutes = Math.max(0, targetTimeMinutes - workedTimeMinutes);
  if (remainingDays <= 0) {
    return 'N/A (No remaining days)';
  }
  const avgPerDayMinutes = Math.ceil(leftMinutes / remainingDays);
  const formattedAvg = formatHHMM(avgPerDayMinutes);
  return `${formattedAvg} per day (${remainingDays} days remaining)`;
};