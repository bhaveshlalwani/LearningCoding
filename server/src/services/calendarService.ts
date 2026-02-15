import { parseISO, eachDayOfInterval, getDay, getDate, format, differenceInCalendarWeeks } from 'date-fns';
import db from '../db/connection';
import { CalendarEvent, ChoreRow, Member } from '../types';
import { resolveRotatedMemberId } from './rotationService';

export function getCalendarEvents(rangeStart: string, rangeEnd: string): CalendarEvent[] {
  const chores = db.prepare('SELECT * FROM chores').all() as ChoreRow[];
  const members = db.prepare('SELECT id, name, color FROM members').all() as Member[];
  const memberMap = new Map(members.map(m => [m.id, m]));

  const events: CalendarEvent[] = [];

  for (const chore of chores) {
    const choreStart = chore.start_date;
    const choreEnd = chore.end_date;

    const effectiveStart = choreStart > rangeStart ? choreStart : rangeStart;
    const effectiveEnd = choreEnd && choreEnd < rangeEnd ? choreEnd : rangeEnd;

    if (effectiveStart > effectiveEnd) continue;

    const days = eachDayOfInterval({
      start: parseISO(effectiveStart),
      end: parseISO(effectiveEnd),
    });

    const recurrenceDays: number[] = chore.recurrence_days ? JSON.parse(chore.recurrence_days) : [];
    const rotationMemberIds: number[] = chore.rotation_member_ids ? JSON.parse(chore.rotation_member_ids) : [];

    for (const day of days) {
      const dayOfWeek = getDay(day);
      const dayOfMonth = getDate(day);
      let matches = false;

      switch (chore.recurrence_type) {
        case 'daily':
          matches = true;
          break;
        case 'weekly':
          matches = recurrenceDays.includes(dayOfWeek);
          break;
        case 'biweekly': {
          const weeksDiff = differenceInCalendarWeeks(day, parseISO(chore.start_date));
          matches = recurrenceDays.includes(dayOfWeek) && weeksDiff % 2 === 0;
          break;
        }
        case 'monthly':
          matches = recurrenceDays.includes(dayOfMonth);
          break;
        case 'specific_days':
          matches = recurrenceDays.includes(dayOfWeek);
          break;
      }

      if (!matches) continue;

      const dateStr = format(day, 'yyyy-MM-dd');

      let memberId = chore.assigned_member_id;
      if (chore.auto_rotate && rotationMemberIds.length > 0 && chore.rotation_interval) {
        memberId = resolveRotatedMemberId(
          chore.start_date,
          dateStr,
          rotationMemberIds,
          chore.rotation_interval as any,
        );
      }

      const member = memberId ? memberMap.get(memberId) : null;

      events.push({
        choreId: chore.id,
        title: chore.name,
        date: dateStr,
        memberId: memberId ?? 0,
        memberName: member?.name ?? 'Unassigned',
        memberColor: member?.color ?? '#9e9e9e',
      });
    }
  }

  return events;
}
