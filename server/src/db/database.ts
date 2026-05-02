import Database from "better-sqlite3";
import path from 'path';

const dbPath = path.join(__dirname, '../../expenses.db');
const db = new Database(dbPath);

db.exec(`  CREATE TABLE IF NOT EXISTS expenses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    amount REAL NOT NULL,
    category TEXT NOT NULL,
    description TEXT NOT NULL,
    date TEXT NOT NULL
  )`    
);

export default db;