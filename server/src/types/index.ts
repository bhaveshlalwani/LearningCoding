export interface Member {
  id: number;
  name: string;
  color: string;
}

export type RecurrenceType = 'daily' | 'weekly' | 'biweekly' | 'monthly' | 'specific_days';
export type RotationInterval = 'daily' | 'weekly' | 'biweekly' | 'monthly';

export interface Chore {
  id: number;
  name: string;
  description: string | null;
  assignedMemberId: number | null;
  recurrenceType: RecurrenceType;
  recurrenceDays: number[] | null;
  startDate: string;
  endDate: string | null;
  autoRotate: boolean;
  rotationMemberIds: number[] | null;
  rotationInterval: RotationInterval | null;
}

export interface CreateChoreBody {
  name: string;
  description?: string;
  assignedMemberId: number;
  recurrenceType: RecurrenceType;
  recurrenceDays?: number[];
  startDate: string;
  endDate?: string;
  autoRotate?: boolean;
  rotationMemberIds?: number[];
  rotationInterval?: RotationInterval;
}

export interface CalendarEvent {
  choreId: number;
  title: string;
  date: string;
  memberId: number;
  memberName: string;
  memberColor: string;
}

export interface ChoreRow {
  id: number;
  name: string;
  description: string | null;
  assigned_member_id: number | null;
  recurrence_type: RecurrenceType;
  recurrence_days: string | null;
  start_date: string;
  end_date: string | null;
  auto_rotate: number;
  rotation_member_ids: string | null;
  rotation_interval: string | null;
}
