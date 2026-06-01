// src/db/tools.ts

import db from './connection';
import { Tool, ToolInput, ToolFilters, PaginatedResult, Category } from '../types/tool.js';
import { v4 as uuidv4 } from 'uuid';

function rowToTool(row: Record<string, unknown>): Tool {
  return {
    id: row.id as string,
    name: row.name as string,
    description: row.description as string,
    category: row.category as string,
    pricing_model: row.pricing_model as string,
    website_url: row.website_url as string,
    logo_url: row.logo_url as string | null,
    tags: row.tags as string,
    date_added: row.date_added as string,
    featured: row.featured as number,
    created_at: row.created_at as string,
    updated_at: row.updated_at as string,
  };
}

export function getAllTools(filters: ToolFilters): PaginatedResult<Tool> {
  const page = Math.max(1, filters.page || 1);
  const limit = Math.min(100, Math.max(1, filters.limit || 20));
  const offset = (page - 1) * limit;

  let whereClause = 'WHERE 1=1';
  const params: (string | number)[] = [];

  // Full-text search
  if (filters.search && filters.search.trim()) {
    whereClause += ` AND t.id IN (
      SELECT t2.id FROM tools t2
      JOIN tools_fts fts ON t2.rowid = fts.rowid
      WHERE tools_fts MATCH ?
    )`;
    params.push(filters.search.trim());
  }

  if (filters.category) {
    whereClause += ' AND t.category = ?';
    params.push(filters.category);
  }

  if (filters.pricing_model) {
    whereClause += ' AND t.pricing_model = ?';
    params.push(filters.pricing_model);
  }

  if (filters.featured !== undefined) {
    whereClause += ' AND t.featured = ?';
    params.push(filters.featured ? 1 : 0);
  }

  // Sorting
  let orderBy = 't.date_added DESC';
  switch (filters.sort) {
    case 'oldest':
      orderBy = 't.date_added ASC';
      break;
    case 'name_asc':
      orderBy = 't.name ASC';
      break;
    case 'name_desc':
      orderBy = 't.name DESC';
      break;
    case 'newest':
    default:
      orderBy = 't.date_added DESC';
      break;
  }

  // Count total
  const countStmt = db.prepare(`SELECT COUNT(*) as total FROM tools t ${whereClause}`);
  const { total } = countStmt.get(...params) as { total: number };

  // Fetch page
  const dataStmt = db.prepare(
    `SELECT t.* FROM tools t ${whereClause} ORDER BY ${orderBy} LIMIT ? OFFSET ?`
  );
  const rows = dataStmt.all(...params, limit, offset) as Record<string, unknown>[];

  return {
    data: rows.map(rowToTool),
    total,
    page,
    limit,
    total_pages: Math.ceil(total / limit),
  };
}

export function getToolById(id: string): Tool | null {
  const stmt = db.prepare('SELECT * FROM tools WHERE id = ?');
  const row = stmt.get(id) as Record<string, unknown> | undefined;
  return row ? rowToTool(row) : null;
}

export function createTool(input: ToolInput): Tool {
  const now = new Date().toISOString();
  const tool: Tool = {
    id: uuidv4(),
    name: input.name,
    description: input.description,
    category: input.category,
    pricing_model: input.pricing_model,
    website_url: input.website_url,
    logo_url: input.logo_url || null,
    tags: JSON.stringify(input.tags || []),
    date_added: now,
    featured: input.featured ? 1 : 0,
    created_at: now,
    updated_at: now,
  };

  const stmt = db.prepare(`
    INSERT INTO tools (id, name, description, category, pricing_model, website_url, logo_url, tags, date_added, featured, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  stmt.run(
    tool.id, tool.name, tool.description, tool.category, tool.pricing_model,
    tool.website_url, tool.logo_url, tool.tags, tool.date_added, tool.featured,
    tool.created_at, tool.updated_at
  );

  return tool;
}

export function getCategories(): Category[] {
  const stmt = db.prepare(`
    SELECT category as name, COUNT(*) as count
    FROM tools
    GROUP BY category
    ORDER BY count DESC
  `);
  return stmt.all() as Category[];
}

export function getDistinctPricingModels(): string[] {
  const stmt = db.prepare('SELECT DISTINCT pricing_model FROM tools ORDER BY pricing_model');
  const rows = stmt.all() as { pricing_model: string }[];
  return rows.map(r => r.pricing_model);
}

export function clearAllTools(): number {
  const result = db.prepare('DELETE FROM tools').run();
  return result.changes;
}
