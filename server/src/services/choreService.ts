import db from '../db/connection';
import { Chore, ChoreRow, CreateChoreBody } from '../types';

function rowToChore(row: ChoreRow): Chore {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    assignedMemberId: row.assigned_member_id,
    recurrenceType: row.recurrence_type,
    recurrenceDays: row.recurrence_days ? JSON.parse(row.recurrence_days) : null,
    startDate: row.start_date,
    endDate: row.end_date,
    autoRotate: row.auto_rotate === 1,
    rotationMemberIds: row.rotation_member_ids ? JSON.parse(row.rotation_member_ids) : null,
    rotationInterval: row.rotation_interval as Chore['rotationInterval'],
  };
}

export function getAllChores(): Chore[] {
  const rows = db.prepare('SELECT * FROM chores ORDER BY name').all() as ChoreRow[];
  return rows.map(rowToChore);
}

export function getChoreById(id: number): Chore | undefined {
  const row = db.prepare('SELECT * FROM chores WHERE id = ?').get(id) as ChoreRow | undefined;
  return row ? rowToChore(row) : undefined;
}

export function createChore(data: CreateChoreBody): Chore {
  const stmt = db.prepare(`
    INSERT INTO chores (name, description, assigned_member_id, recurrence_type, recurrence_days, start_date, end_date, auto_rotate, rotation_member_ids, rotation_interval)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(
    data.name,
    data.description ?? null,
    data.assignedMemberId,
    data.recurrenceType,
    data.recurrenceDays ? JSON.stringify(data.recurrenceDays) : null,
    data.startDate,
    data.endDate ?? null,
    data.autoRotate ? 1 : 0,
    data.rotationMemberIds ? JSON.stringify(data.rotationMemberIds) : null,
    data.rotationInterval ?? null,
  );
  return getChoreById(Number(result.lastInsertRowid))!;
}

export function updateChore(id: number, data: Partial<CreateChoreBody>): Chore | undefined {
  const existing = getChoreById(id);
  if (!existing) return undefined;

  const merged = {
    name: data.name ?? existing.name,
    description: data.description !== undefined ? data.description : existing.description,
    assignedMemberId: data.assignedMemberId ?? existing.assignedMemberId,
    recurrenceType: data.recurrenceType ?? existing.recurrenceType,
    recurrenceDays: data.recurrenceDays !== undefined ? data.recurrenceDays : existing.recurrenceDays,
    startDate: data.startDate ?? existing.startDate,
    endDate: data.endDate !== undefined ? data.endDate : existing.endDate,
    autoRotate: data.autoRotate !== undefined ? data.autoRotate : existing.autoRotate,
    rotationMemberIds: data.rotationMemberIds !== undefined ? data.rotationMemberIds : existing.rotationMemberIds,
    rotationInterval: data.rotationInterval !== undefined ? data.rotationInterval : existing.rotationInterval,
  };

  db.prepare(`
    UPDATE chores SET name = ?, description = ?, assigned_member_id = ?, recurrence_type = ?, recurrence_days = ?, start_date = ?, end_date = ?, auto_rotate = ?, rotation_member_ids = ?, rotation_interval = ?
    WHERE id = ?
  `).run(
    merged.name,
    merged.description ?? null,
    merged.assignedMemberId,
    merged.recurrenceType,
    merged.recurrenceDays ? JSON.stringify(merged.recurrenceDays) : null,
    merged.startDate,
    merged.endDate ?? null,
    merged.autoRotate ? 1 : 0,
    merged.rotationMemberIds ? JSON.stringify(merged.rotationMemberIds) : null,
    merged.rotationInterval ?? null,
    id,
  );
  return getChoreById(id)!;
}

export function deleteChore(id: number): boolean {
  const result = db.prepare('DELETE FROM chores WHERE id = ?').run(id);
  return result.changes > 0;
}
