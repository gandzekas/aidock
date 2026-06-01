# AI Tools Directory API

## Overview

A RESTful API for managing an AI tools directory, built with Node.js, Express, TypeScript, and SQLite.

## Features

- **Full CRUD** for AI tool listings
- **Full-text search** via SQLite FTS5
- **Filtering** by category, pricing model, featured status
- **Pagination** with configurable page size
- **Sorting** by newest, oldest, name (asc/desc)
- **Input validation** with Zod schemas
- **Rate limiting** and security headers
- **Comprehensive tests** with Vitest + Supertest

## Quick Start

```bash
# Install dependencies
npm install

# Run database migrations and seed
npm run db:migrate
npm run db:seed

# Start development server
npm run dev

# Run tests
npm test
```

## API Endpoints

### GET /api/tools
List all tools with search, filter, pagination, and sorting.

Query Parameters:
- `search` - Full-text search across name, description, and tags
- `category` - Filter by category name
- `pricing_model` - Filter by pricing model (free, freemium, paid, enterprise)
- `featured` - Filter by featured status (true/false)
- `sort` - Sort order: newest (default), oldest, name_asc, name_desc
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 20, max: 100)

### GET /api/tools/:id
Get a single tool by ID.

### POST /api/tools
Submit a new tool.

Body:
```json
{
  "name": "Tool Name",
  "description": "Tool description",
  "category": "Category Name",
  "pricing_model": "freemium",
  "website_url": "https://example.com",
  "logo_url": "https://example.com/logo.png",
  "tags": ["tag1", "tag2"],
  "featured": false
}
```

### GET /api/categories
List all categories with tool counts and available pricing models.

### GET /health
Health check endpoint.

## Database Schema

The `tools` table stores all tool listings with the following fields:
- `id` - UUID primary key
- `name` - Tool name (required)
- `description` - Tool description (required)
- `category` - Category classification (required)
- `pricing_model` - One of: free, freemium, paid, enterprise
- `website_url` - Tool website URL (required)
- `logo_url` - Optional logo URL
- `tags` - JSON array of tags
- `date_added` - ISO 8601 date
- `featured` - Boolean flag (0 or 1)
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

A `tools_fts` virtual table provides full-text search capabilities with automatic sync triggers.

## Project Structure

```
src/
├── index.ts              # App entry point
├── types/
│   └── tool.ts           # TypeScript interfaces
├── db/
│   ├── connection.ts     # SQLite database connection
│   ├── migrate.ts        # Schema migrations
│   ├── seed.ts           # Database seeder
│   ├── seed-data.ts      # 85 real AI tools seed data
│   └── tools.ts          # Data access layer
├── routes/
│   ├── tools.ts          # Tools API routes
│   └── categories.ts     # Categories API routes
├── middleware/
│   ├── validation.ts     # Zod validation middleware
│   └── errorHandler.ts   # Error handling middleware
└── __tests__/
    ├── setup.ts          # Test setup
    └── tools.test.ts     # Integration tests
```
