// src/db/migrate.ts

import db from './connection';

export function migrate(): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS tools (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      category TEXT NOT NULL,
      pricing_model TEXT NOT NULL DEFAULT 'freemium',
      website_url TEXT NOT NULL,
      logo_url TEXT,
      tags TEXT NOT NULL DEFAULT '[]',
      date_added TEXT NOT NULL,
      featured INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_tools_category ON tools(category);
    CREATE INDEX IF NOT EXISTS idx_tools_pricing_model ON tools(pricing_model);
    CREATE INDEX IF NOT EXISTS idx_tools_featured ON tools(featured);
    CREATE INDEX IF NOT EXISTS idx_tools_date_added ON tools(date_added);
    CREATE INDEX IF NOT EXISTS idx_tools_name ON tools(name);

    -- Full-text search virtual table
    CREATE VIRTUAL TABLE IF NOT EXISTS tools_fts USING fts5(
      name,
      description,
      tags,
      content='tools',
      content_rowid='rowid'
    );

    -- Triggers to keep FTS index in sync
    CREATE TRIGGER IF NOT EXISTS tools_ai AFTER INSERT ON tools BEGIN
      INSERT INTO tools_fts(rowid, name, description, tags)
      VALUES (new.rowid, new.name, new.description, new.tags);
    END;

    CREATE TRIGGER IF NOT EXISTS tools_ad AFTER DELETE ON tools BEGIN
      INSERT INTO tools_fts(tools_fts, rowid, name, description, tags)
      VALUES ('delete', old.rowid, old.name, old.description, old.tags);
    END;

    CREATE TRIGGER IF NOT EXISTS tools_au AFTER UPDATE ON tools BEGIN
      INSERT INTO tools_fts(tools_fts, rowid, name, description, tags)
      VALUES ('delete', old.rowid, old.name, old.description, old.tags);
      INSERT INTO tools_fts(rowid, name, description, tags)
      VALUES (new.rowid, new.name, new.description, new.tags);
    END;
  `);

  console.log('Database migrations completed successfully.');
}


