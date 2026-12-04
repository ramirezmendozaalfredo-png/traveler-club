CREATE TABLE IF NOT EXISTS tours (
  id TEXT PRIMARY KEY,
  row_json TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1,
  category TEXT NOT NULL DEFAULT '',
  name TEXT NOT NULL DEFAULT '',
  destination TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_tours_active_category ON tours(active, category);
CREATE INDEX IF NOT EXISTS idx_tours_destination ON tours(destination);

CREATE TABLE IF NOT EXISTS tours_sync (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  synced_at TEXT NOT NULL,
  row_count INTEGER NOT NULL DEFAULT 0
);
