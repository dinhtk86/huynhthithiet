CREATE TABLE IF NOT EXISTS quiz_sessions (
    id TEXT PRIMARY KEY,
    mode TEXT NOT NULL,
    course_id TEXT NOT NULL,
    chapter_id TEXT NOT NULL,
    question_ids TEXT NOT NULL,
    answers TEXT DEFAULT '{}',
    started_at INTEGER NOT NULL,
    expires_at INTEGER NOT NULL,
    duration_seconds INTEGER NOT NULL,
    status TEXT DEFAULT 'in_progress',
    score_100 REAL,
    correct_count INTEGER,
    wrong_count INTEGER,
    unanswered_count INTEGER,
    submitted_at INTEGER
);
