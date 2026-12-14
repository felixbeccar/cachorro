import * as SQLite from 'expo-sqlite';

let db: SQLite.SQLiteDatabase | null = null;

export function getDb(): SQLite.SQLiteDatabase {
  if (!db) {
    db = SQLite.openDatabaseSync('cachorro.db');
  }
  return db;
}

export function initDatabase() {
  const database = getDb();
  database.execSync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      started_at TEXT,
      finished_at TEXT
    );

    CREATE TABLE IF NOT EXISTS session_exercises (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      session_id INTEGER NOT NULL,
      exercise_id TEXT NOT NULL,
      order_index INTEGER NOT NULL,
      effort TEXT
    );

    CREATE TABLE IF NOT EXISTS sets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      session_exercise_id INTEGER NOT NULL,
      set_index INTEGER NOT NULL,
      weight_kg REAL,
      reps INTEGER
    );

    CREATE TABLE IF NOT EXISTS stretch_logs (
      date TEXT PRIMARY KEY,
      completed INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS weekly_schedule (
      day_of_week INTEGER PRIMARY KEY,
      activity TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS planned_sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS planned_session_exercises (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      planned_session_id INTEGER NOT NULL,
      exercise_id TEXT NOT NULL,
      order_index INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS voice_command_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      created_at TEXT NOT NULL,
      session_date TEXT NOT NULL,
      transcript TEXT NOT NULL,
      intent TEXT NOT NULL,
      result_summary TEXT NOT NULL,
      feedback TEXT,
      feedback_note TEXT
    );

    CREATE TABLE IF NOT EXISTS app_state (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    -- User-named, reusable routines (e.g. "Full core") saved from a session you liked — distinct
    -- from the automatic "replay a good past session" logic in src/logic/sessionTemplates.ts.
    CREATE TABLE IF NOT EXISTS routine_templates (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS routine_template_exercises (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      routine_template_id INTEGER NOT NULL,
      exercise_id TEXT NOT NULL,
      order_index INTEGER NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_session_exercises_session ON session_exercises(session_id);
    CREATE INDEX IF NOT EXISTS idx_session_exercises_exercise ON session_exercises(exercise_id);
    CREATE INDEX IF NOT EXISTS idx_sets_session_exercise ON sets(session_exercise_id);
    CREATE INDEX IF NOT EXISTS idx_planned_session_exercises_session ON planned_session_exercises(planned_session_id);
    CREATE INDEX IF NOT EXISTS idx_voice_command_logs_date ON voice_command_logs(session_date);
    CREATE INDEX IF NOT EXISTS idx_routine_template_exercises_template ON routine_template_exercises(routine_template_id);
  `);

  // Migration for databases created before the `effort` column existed.
  try {
    database.execSync('ALTER TABLE session_exercises ADD COLUMN effort TEXT');
  } catch {
    // Column already exists.
  }

  // Migration for databases created before the `started_at` column existed.
  try {
    database.execSync('ALTER TABLE sessions ADD COLUMN started_at TEXT');
  } catch {
    // Column already exists.
  }

  // Migration for databases created before the `duration_seconds` column existed — timed
  // exercises (Plank, Indoor Bike) log a duration instead of weight/reps.
  try {
    database.execSync('ALTER TABLE sets ADD COLUMN duration_seconds REAL');
  } catch {
    // Column already exists.
  }

  // Seed the weekly schedule once: gym Mon/Wed, padel Tue/Sun, pilates Fri, rest otherwise.
  const scheduleCount = database.getFirstSync<{ count: number }>(
    'SELECT COUNT(*) as count FROM weekly_schedule'
  );
  if (!scheduleCount || scheduleCount.count === 0) {
    // day_of_week: 0 = Sunday ... 6 = Saturday (matches JS Date#getDay()).
    const defaults: [number, string][] = [
      [0, 'padel'],
      [1, 'gym'],
      [2, 'padel'],
      [3, 'gym'],
      [4, 'rest'],
      [5, 'pilates'],
      [6, 'rest'],
    ];
    for (const [day, activity] of defaults) {
      database.runSync('INSERT INTO weekly_schedule (day_of_week, activity) VALUES (?, ?)', [day, activity]);
    }
  }
}
