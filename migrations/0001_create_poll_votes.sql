CREATE TABLE IF NOT EXISTS poll_votes (
  visitor_hash TEXT PRIMARY KEY,
  choice TEXT NOT NULL CHECK (choice IN ('yes', 'maybe', 'no')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_poll_votes_choice ON poll_votes(choice);
