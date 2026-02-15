import axios from 'axios';
import { Member, Chore, CreateChoreBody, CalendarEvent } from '../types';

const api = axios.create({ baseURL: '/api' });

// Members
export const getMembers = () => api.get<Member[]>('/members').then(r => r.data);
export const createMember = (data: { name: string; color?: string }) =>
  api.post<Member>('/members', data).then(r => r.data);
export const updateMember = (id: number, data: { name?: string; color?: string }) =>
  api.put<Member>(`/members/${id}`, data).then(r => r.data);
export const deleteMember = (id: number) => api.delete(`/members/${id}`);

// Chores
export const getChores = () => api.get<Chore[]>('/chores').then(r => r.data);
export const createChore = (data: CreateChoreBody) =>
  api.post<Chore>('/chores', data).then(r => r.data);
export const updateChore = (id: number, data: Partial<CreateChoreBody>) =>
  api.put<Chore>(`/chores/${id}`, data).then(r => r.data);
export const deleteChore = (id: number) => api.delete(`/chores/${id}`);

// Calendar
export const getCalendarEvents = (start: string, end: string) =>
  api.get<CalendarEvent[]>('/calendar/events', { params: { start, end } }).then(r => r.data);
