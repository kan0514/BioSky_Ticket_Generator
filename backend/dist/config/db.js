import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
export let db;
export async function initDB() {
    db = await open({
        filename: 'db.sqlite',
        driver: sqlite3.Database,
    });
    await db.exec(`
    CREATE TABLE IF NOT EXISTS tickets (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      status TEXT NOT NULL,
      priority TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS comments (
      id TEXT PRIMARY KEY,
      ticketId TEXT NOT NULL,
      authorName TEXT NOT NULL,
      message TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      FOREIGN KEY (ticketId) REFERENCES tickets(id)
    );
  `);
    console.log('✅ SQLite DB initialized');
}
export function getDB() {
    if (!db) {
        throw new Error('DB not initialized. Call initDB() first.');
    }
    return db;
}
