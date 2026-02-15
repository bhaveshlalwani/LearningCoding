import db from '../db/connection';
import { Member } from '../types';

export function getAllMembers(): Member[] {
  return db.prepare('SELECT id, name, color FROM members ORDER BY name').all() as Member[];
}

export function getMemberById(id: number): Member | undefined {
  return db.prepare('SELECT id, name, color FROM members WHERE id = ?').get(id) as Member | undefined;
}

export function createMember(name: string, color?: string): Member {
  const stmt = color
    ? db.prepare('INSERT INTO members (name, color) VALUES (?, ?)')
    : db.prepare('INSERT INTO members (name) VALUES (?)');
  const result = color ? stmt.run(name, color) : stmt.run(name);
  return getMemberById(Number(result.lastInsertRowid))!;
}

export function updateMember(id: number, data: { name?: string; color?: string }): Member | undefined {
  const member = getMemberById(id);
  if (!member) return undefined;

  const name = data.name ?? member.name;
  const color = data.color ?? member.color;
  db.prepare('UPDATE members SET name = ?, color = ? WHERE id = ?').run(name, color, id);
  return getMemberById(id)!;
}

export function deleteMember(id: number): boolean {
  const result = db.prepare('DELETE FROM members WHERE id = ?').run(id);
  return result.changes > 0;
}
