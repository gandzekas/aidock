// src/__tests__/tools.test.ts

import request from 'supertest';
import app from '../index.js';
import { seedTools } from '../db/seed-data.js';
import db from '../db/connection.js';
import { v4 as uuidv4 } from 'uuid';

function insertTestTool(overrides: Partial<{
  name: string;
  description: string;
  category: string;
  pricing_model: string;
  website_url: string;
  logo_url: string | null;
  tags: string;
  featured: number;
}> = {}) {
  const now = new Date().toISOString();
  const id = uuidv4();
  db.prepare(`
    INSERT INTO tools (id, name, description, category, pricing_model, website_url, logo_url, tags, date_added, featured, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    overrides.name || 'Test Tool',
    overrides.description || 'A test tool description',
    overrides.category || 'Text & Writing',
    overrides.pricing_model || 'freemium',
    overrides.website_url || 'https://example.com',
    overrides.logo_url || null,
    overrides.tags || '["test"]',
    now,
    overrides.featured || 0,
    now,
    now
  );
  return id;
}

describe('GET /api/tools', () => {
  it('returns empty array when no tools exist', async () => {
    const res = await request(app).get('/api/tools');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.data).toEqual([]);
    expect(res.body.data.total).toBe(0);
  });

  it('returns tools with pagination', async () => {
    insertTestTool({ name: 'Tool A' });
    insertTestTool({ name: 'Tool B' });

    const res = await request(app).get('/api/tools');
    expect(res.status).toBe(200);
    expect(res.body.data.data).toHaveLength(2);
    expect(res.body.data.total).toBe(2);
    expect(res.body.data.page).toBe(1);
  });

  it('supports pagination with page and limit', async () => {
    for (let i = 0; i < 5; i++) {
      insertTestTool({ name: `Tool ${i}` });
    }

    const res = await request(app).get('/api/tools?page=1&limit=2');
    expect(res.status).toBe(200);
    expect(res.body.data.data).toHaveLength(2);
    expect(res.body.data.total).toBe(5);
    expect(res.body.data.total_pages).toBe(3);
  });

  it('filters by category', async () => {
    insertTestTool({ name: 'Writing Tool', category: 'Text & Writing' });
    insertTestTool({ name: 'Image Tool', category: 'Image Generation' });

    const res = await request(app).get('/api/tools?category=Text%20%26%20Writing');
    expect(res.status).toBe(200);
    expect(res.body.data.data).toHaveLength(1);
    expect(res.body.data.data[0].name).toBe('Writing Tool');
  });

  it('filters by pricing_model', async () => {
    insertTestTool({ name: 'Free Tool', pricing_model: 'free' });
    insertTestTool({ name: 'Paid Tool', pricing_model: 'paid' });

    const res = await request(app).get('/api/tools?pricing_model=free');
    expect(res.status).toBe(200);
    expect(res.body.data.data).toHaveLength(1);
    expect(res.body.data.data[0].name).toBe('Free Tool');
  });

  it('filters by featured', async () => {
    insertTestTool({ name: 'Featured Tool', featured: 1 });
    insertTestTool({ name: 'Regular Tool', featured: 0 });

    const res = await request(app).get('/api/tools?featured=true');
    expect(res.status).toBe(200);
    expect(res.body.data.data).toHaveLength(1);
    expect(res.body.data.data[0].name).toBe('Featured Tool');
  });

  it('sorts by newest (default)', async () => {
    insertTestTool({ name: 'Older Tool' });
    // Small delay to ensure different timestamps
    await new Promise(r => setTimeout(r, 10));
    insertTestTool({ name: 'Newer Tool' });

    const res = await request(app).get('/api/tools?sort=newest');
    expect(res.status).toBe(200);
    expect(res.body.data.data[0].name).toBe('Newer Tool');
  });

  it('sorts by name ascending', async () => {
    insertTestTool({ name: 'Zebra Tool' });
    insertTestTool({ name: 'Apple Tool' });

    const res = await request(app).get('/api/tools?sort=name_asc');
    expect(res.status).toBe(200);
    expect(res.body.data.data[0].name).toBe('Apple Tool');
  });

  it('sorts by name descending', async () => {
    insertTestTool({ name: 'Apple Tool' });
    insertTestTool({ name: 'Zebra Tool' });

    const res = await request(app).get('/api/tools?sort=name_desc');
    expect(res.status).toBe(200);
    expect(res.body.data.data[0].name).toBe('Zebra Tool');
  });

  it('searches by name using full-text search', async () => {
    insertTestTool({ name: 'ChatGPT Pro' });
    insertTestTool({ name: 'Image Generator' });

    const res = await request(app).get('/api/tools?search=ChatGPT');
    expect(res.status).toBe(200);
    expect(res.body.data.data).toHaveLength(1);
    expect(res.body.data.data[0].name).toBe('ChatGPT Pro');
  });

  it('searches by description using full-text search', async () => {
    insertTestTool({ name: 'Tool A', description: 'A writing assistant for blogs' });
    insertTestTool({ name: 'Tool B', description: 'An image generator for art' });

    const res = await request(app).get('/api/tools?search=writing');
    expect(res.status).toBe(200);
    expect(res.body.data.data).toHaveLength(1);
    expect(res.body.data.data[0].name).toBe('Tool A');
  });

  it('validates page parameter', async () => {
    const res = await request(app).get('/api/tools?page=0');
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('validates limit parameter', async () => {
    const res = await request(app).get('/api/tools?limit=200');
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('validates sort parameter', async () => {
    const res = await request(app).get('/api/tools?sort=invalid');
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });
});

describe('GET /api/tools/:id', () => {
  it('returns a tool by id', async () => {
    const id = insertTestTool({ name: 'Findable Tool' });

    const res = await request(app).get(`/api/tools/${id}`);
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe('Findable Tool');
  });

  it('returns 404 for non-existent tool', async () => {
    const res = await request(app).get('/api/tools/non-existent-id');
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
  });

  it('returns tool with correct structure', async () => {
    const id = insertTestTool({
      name: 'Full Tool',
      description: 'Complete description',
      category: 'Code & Development',
      pricing_model: 'freemium',
      website_url: 'https://fulltool.com',
      tags: '["coding", "ai"]',
      featured: 1,
    });

    const res = await request(app).get(`/api/tools/${id}`);
    expect(res.status).toBe(200);
    const tool = res.body.data;
    expect(tool).toHaveProperty('id');
    expect(tool).toHaveProperty('name');
    expect(tool).toHaveProperty('description');
    expect(tool).toHaveProperty('category');
    expect(tool).toHaveProperty('pricing_model');
    expect(tool).toHaveProperty('website_url');
    expect(tool).toHaveProperty('logo_url');
    expect(tool).toHaveProperty('tags');
    expect(tool).toHaveProperty('date_added');
    expect(tool).toHaveProperty('featured');
    expect(tool).toHaveProperty('created_at');
    expect(tool).toHaveProperty('updated_at');
  });
});

describe('POST /api/tools', () => {
  it('creates a new tool with valid data', async () => {
    const newTool = {
      name: 'New AI Tool',
      description: 'A brand new AI tool for testing',
      category: 'Productivity & Automation',
      pricing_model: 'freemium',
      website_url: 'https://newtool.com',
      logo_url: 'https://newtool.com/logo.png',
      tags: ['productivity', 'ai', 'automation'],
      featured: true,
    };

    const res = await request(app).post('/api/tools').send(newTool);
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe('New AI Tool');
    expect(res.body.data.category).toBe('Productivity & Automation');
    expect(res.body.data.pricing_model).toBe('freemium');
    expect(res.body.data.featured).toBe(1);
  });

  it('creates a tool with minimal required fields', async () => {
    const newTool = {
      name: 'Minimal Tool',
      description: 'Minimal description',
      category: 'Text & Writing',
      pricing_model: 'free',
      website_url: 'https://minimal.com',
    };

    const res = await request(app).post('/api/tools').send(newTool);
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe('Minimal Tool');
    expect(res.body.data.featured).toBe(0);
  });

  it('rejects tool without name', async () => {
    const res = await request(app).post('/api/tools').send({
      description: 'No name tool',
      category: 'Text & Writing',
      pricing_model: 'free',
      website_url: 'https://noname.com',
    });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('rejects tool with empty name', async () => {
    const res = await request(app).post('/api/tools').send({
      name: '',
      description: 'Empty name tool',
      category: 'Text & Writing',
      pricing_model: 'free',
      website_url: 'https://empty.com',
    });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('rejects tool without description', async () => {
    const res = await request(app).post('/api/tools').send({
      name: 'No Description Tool',
      category: 'Text & Writing',
      pricing_model: 'free',
      website_url: 'https://nodesc.com',
    });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('rejects tool without category', async () => {
    const res = await request(app).post('/api/tools').send({
      name: 'No Category Tool',
      description: 'No category',
      pricing_model: 'free',
      website_url: 'https://nocat.com',
    });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('rejects tool with invalid pricing_model', async () => {
    const res = await request(app).post('/api/tools').send({
      name: 'Bad Pricing Tool',
      description: 'Bad pricing',
      category: 'Text & Writing',
      pricing_model: 'cheap',
      website_url: 'https://badprice.com',
    });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('rejects tool with invalid website_url', async () => {
    const res = await request(app).post('/api/tools').send({
      name: 'Bad URL Tool',
      description: 'Bad URL',
      category: 'Text & Writing',
      pricing_model: 'free',
      website_url: 'not-a-url',
    });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('rejects tool with invalid logo_url', async () => {
    const res = await request(app).post('/api/tools').send({
      name: 'Bad Logo Tool',
      description: 'Bad logo',
      category: 'Text & Writing',
      pricing_model: 'free',
      website_url: 'https://valid.com',
      logo_url: 'not-a-url',
    });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('rejects tool with too many tags', async () => {
    const res = await request(app).post('/api/tools').send({
      name: 'Too Many Tags',
      description: 'Too many tags',
      category: 'Text & Writing',
      pricing_model: 'free',
      website_url: 'https://tags.com',
      tags: Array.from({ length: 25 }, (_, i) => `tag${i}`),
    });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });
});

describe('GET /api/categories', () => {
  it('returns empty categories when no tools exist', async () => {
    const res = await request(app).get('/api/categories');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.categories).toEqual([]);
    expect(res.body.data.pricing_models).toEqual([]);
  });

  it('returns categories with tool counts', async () => {
    insertTestTool({ name: 'Tool 1', category: 'Text & Writing' });
    insertTestTool({ name: 'Tool 2', category: 'Text & Writing' });
    insertTestTool({ name: 'Tool 3', category: 'Image Generation' });

    const res = await request(app).get('/api/categories');
    expect(res.status).toBe(200);
    expect(res.body.data.categories).toHaveLength(2);

    const textCat = res.body.data.categories.find((c: { name: string }) => c.name === 'Text & Writing');
    expect(textCat.count).toBe(2);

    const imgCat = res.body.data.categories.find((c: { name: string }) => c.name === 'Image Generation');
    expect(imgCat.count).toBe(1);
  });

  it('returns distinct pricing models', async () => {
    insertTestTool({ name: 'Free Tool', pricing_model: 'free' });
    insertTestTool({ name: 'Paid Tool', pricing_model: 'paid' });
    insertTestTool({ name: 'Freemium Tool', pricing_model: 'freemium' });

    const res = await request(app).get('/api/categories');
    expect(res.status).toBe(200);
    expect(res.body.data.pricing_models).toContain('free');
    expect(res.body.data.pricing_models).toContain('paid');
    expect(res.body.data.pricing_models).toContain('freemium');
  });
});

describe('GET /health', () => {
  it('returns ok status', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

describe('404 handling', () => {
  it('returns 404 for unknown routes', async () => {
    const res = await request(app).get('/api/unknown');
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
  });
});
