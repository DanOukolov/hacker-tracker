import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'hacker-tracker.db');
const db = new Database(dbPath);

export function initDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS filings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      external_id TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      link TEXT NOT NULL,
      published_date TEXT NOT NULL,
      summary_html TEXT,
      is_hacker_related BOOLEAN DEFAULT 0,
      ai_summary TEXT,
      keywords_found TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

export default db;
