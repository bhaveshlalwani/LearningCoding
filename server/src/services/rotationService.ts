import { parseISO, differenceInCalendarDays, differenceInCalendarWeeks, differenceInCalendarMonths } from 'date-fns';
import { RotationInterval } from '../types';

export function resolveRotatedMemberId(
  startDate: string,
  occurrenceDate: string,
  rotationMemberIds: number[],
  rotationInterval: RotationInterval,
): number {
  if (rotationMemberIds.length === 0) return -1;

  const start = parseISO(startDate);
  const current = parseISO(occurrenceDate);

  let elapsed: number;
  switch (rotationInterval) {
    case 'daily':
      elapsed = differenceInCalendarDays(current, start);
      break;
    case 'weekly':
      elapsed = differenceInCalendarWeeks(current, start);
      break;
    case 'biweekly':
      elapsed = Math.floor(differenceInCalendarWeeks(current, start) / 2);
      break;
    case 'monthly':
      elapsed = differenceInCalendarMonths(current, start);
      break;
    default:
      elapsed = 0;
  }

  const index = ((elapsed % rotationMemberIds.length) + rotationMemberIds.length) % rotationMemberIds.length;
  return rotationMemberIds[index];
}
