import { useQuery } from '@tanstack/react-query';
import * as api from '../api/client';

export function useCalendarEvents(start: string, end: string) {
  return useQuery({
    queryKey: ['calendarEvents', start, end],
    queryFn: () => api.getCalendarEvents(start, end),
    enabled: !!start && !!end,
  });
}
