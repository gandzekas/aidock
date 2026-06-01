// src/db/seed.ts

import db from './connection';
import { seedTools } from './seed-data.js';
import { v4 as uuidv4 } from 'uuid';

export function seed(): number {
  const existing = db.prepare('SELECT COUNT(*) as count FROM tools').get() as { count: number };
  if (existing.count > 0) {
    console.log(`Database already has ${existing.count} tools. Skipping seed.`);
    return 0;
  }

  const insert = db.prepare(`
    INSERT INTO tools (id, name, description, category, pricing_model, website_url, logo_url, tags, date_added, featured, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const now = new Date().toISOString();

  const insertMany = db.transaction((tools: typeof seedTools) => {
    for (const tool of tools) {
      const id = uuidv4();
      insert.run(
        id,
        tool.name,
        tool.description,
        tool.category,
        tool.pricing_model,
        tool.website_url,
        tool.logo_url,
        JSON.stringify(tool.tags),
        now,
        tool.featured ? 1 : 0,
        now,
        now
      );
    }
  });

  insertMany(seedTools);
  console.log(`Seeded ${seedTools.length} AI tools into the database.`);
  return seedTools.length;
}

// Run if executed directly
import { migrate } from './migrate.js';
migrate();
const count = seed();
console.log(`Seeding complete. ${count} tools added.`);
