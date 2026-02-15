import { useState, useMemo, useCallback } from 'react';
import { Calendar, dateFnsLocalizer, View } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay, startOfMonth, endOfMonth, startOfISOWeek, endOfISOWeek, addDays, subDays, parseISO } from 'date-fns';
import { enUS } from 'date-fns/locale/en-US';
import { Box } from '@mui/material';
import { useCalendarEvents } from '../../hooks/useCalendarEvents';
import ChoreEvent from './ChoreEvent';
import CalendarToolbar from './CalendarToolbar';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const locales = { 'en-US': enUS };
const localizer = dateFnsLocalizer({ format, parse, startOfWeek, getDay, locales });

function getVisibleRange(date: Date, view: View): { start: string; end: string } {
  if (view === 'week') {
    const s = startOfISOWeek(date);
    const e = addDays(s, 6);
    return { start: format(s, 'yyyy-MM-dd'), end: format(e, 'yyyy-MM-dd') };
  }
  // Month view — include partial weeks at start/end
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const s = subDays(monthStart, getDay(monthStart));
  const e = addDays(monthEnd, 6 - getDay(monthEnd));
  return { start: format(s, 'yyyy-MM-dd'), end: format(e, 'yyyy-MM-dd') };
}

export default function CalendarView() {
  const [view, setView] = useState<View>('month');
  const [date, setDate] = useState(new Date());

  const range = useMemo(() => getVisibleRange(date, view), [date, view]);
  const { data: events = [] } = useCalendarEvents(range.start, range.end);

  const calendarEvents = useMemo(
    () =>
      events.map(e => ({
        id: `${e.choreId}-${e.date}`,
        title: e.title,
        start: parseISO(e.date),
        end: parseISO(e.date),
        allDay: true,
        resource: { memberName: e.memberName, memberColor: e.memberColor },
      })),
    [events],
  );

  const handleNavigate = useCallback((newDate: Date) => setDate(newDate), []);
  const handleView = useCallback((newView: View) => setView(newView), []);

  return (
    <Box sx={{ mt: 2, height: 'calc(100vh - 140px)' }}>
      <Calendar
        localizer={localizer}
        events={calendarEvents}
        view={view}
        date={date}
        onNavigate={handleNavigate}
        onView={handleView}
        views={['month', 'week']}
        components={{
          event: ChoreEvent,
          toolbar: CalendarToolbar,
        }}
        style={{ height: '100%' }}
      />
    </Box>
  );
}
