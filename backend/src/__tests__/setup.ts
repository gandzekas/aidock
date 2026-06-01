// src/__tests__/setup.ts

import db from '../db/connection.js';
import { migrate } from '../db/migrate.js';

// Run migrations before all tests
beforeAll(() => {
  migrate();
});

// Clean up tools table before each test
beforeEach(() => {
  db.prepare('DELETE FROM tools').run();
});
