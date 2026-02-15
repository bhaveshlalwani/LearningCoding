CREATE TABLE IF NOT EXISTS members (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    color TEXT NOT NULL DEFAULT '#1976d2',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS chores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    assigned_member_id INTEGER REFERENCES members(id) ON DELETE SET NULL,
    recurrence_type TEXT NOT NULL CHECK(
        recurrence_type IN ('daily', 'weekly', 'biweekly', 'monthly', 'specific_days')
    ),
    recurrence_days TEXT,
    start_date TEXT NOT NULL,
    end_date TEXT,
    auto_rotate INTEGER NOT NULL DEFAULT 0,
    rotation_member_ids TEXT,
    rotation_interval TEXT CHECK(
        rotation_interval IS NULL OR
        rotation_interval IN ('daily', 'weekly', 'biweekly', 'monthly')
    ),
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
