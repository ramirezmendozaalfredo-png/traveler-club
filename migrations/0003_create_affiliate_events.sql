CREATE TABLE IF NOT EXISTS affiliate_events (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  affiliate_id TEXT NOT NULL,
  event TEXT NOT NULL CHECK (event IN ('quote_click', 'recommend_share')),
  page_url TEXT NOT NULL DEFAULT '',
  tour_name TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS idx_affiliate_events_created_at ON affiliate_events(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_affiliate_events_affiliate ON affiliate_events(affiliate_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_affiliate_events_type ON affiliate_events(event, created_at DESC);
