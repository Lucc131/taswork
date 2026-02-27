const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'taswork.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id          TEXT PRIMARY KEY,
    text        TEXT NOT NULL,
    priority    TEXT NOT NULL DEFAULT 'medium',
    done        INTEGER NOT NULL DEFAULT 0,
    created_at  INTEGER NOT NULL
  )
`);

module.exports = db;
