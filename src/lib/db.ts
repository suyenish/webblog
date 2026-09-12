import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

const dataDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

declare global {
  // eslint-disable-next-line no-var
  var __webblogDb: Database.Database | undefined;
}

// `timeout` makes SQLite retry (instead of throwing SQLITE_BUSY) when Next.js's
// parallel build workers open this same file concurrently at build time.
const db =
  global.__webblogDb ?? new Database(path.join(dataDir, "blog.db"), { timeout: 5000 });
if (process.env.NODE_ENV !== "production") global.__webblogDb = db;

db.pragma("busy_timeout = 5000");
db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS post_stats (
    slug TEXT PRIMARY KEY,
    views INTEGER NOT NULL DEFAULT 0,
    likes INTEGER NOT NULL DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS post_likes (
    slug TEXT NOT NULL,
    visitor_id TEXT NOT NULL,
    PRIMARY KEY (slug, visitor_id)
  );
  CREATE TABLE IF NOT EXISTS guestbook (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    message TEXT NOT NULL,
    locale TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
`);

export default db;
