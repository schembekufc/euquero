import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'requests.db');
let db;

export function getDb() {
  if (!db) {
    db = new Database(dbPath);
    // Initialize tables
    db.exec(`
      CREATE TABLE IF NOT EXISTS requests (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_email TEXT,
        request_text TEXT NOT NULL,
        is_anonymous BOOLEAN DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
  }
  return db;
}
