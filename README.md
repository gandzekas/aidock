# AiDock — AI Tools Directory

Discover the best AI tools for every task. A community-curated directory of AI tools across every category — from writing and image generation to coding and productivity.

## Features

- **Browse by category** — Text & Writing, Image Generation, Video, Code, Audio, Productivity, Search, Customer Support
- **Detailed tool pages** — pricing model, description, tags, website links
- **Search** — find tools by name, description, or tags
- **Featured tools** — highlighted picks on the homepage
- **Submit tools** — community contributions welcome (see Contributing)
- **SEO-optimized** — server-side rendering ready, meta tags, structured data

## Tech Stack

- **Frontend:** React 18 + TypeScript + Vite + Tailwind CSS
- **Backend:** Node.js + Express + better-sqlite3
- **Data:** SQLite with 65+ seed tools included
- **Testing:** Vitest (both frontend + Backend)

## Quick Start

### Prerequisites

- Node.js 18+

### 1. Clone & install

```bash
git clone https://github.com/gandzekas/aidock.git
cd aidock

# Install backend deps
cd backend && npm install

# Install frontend deps
cd ../frontend && npm install
```

### 2. Run the backend

```bash
cd backend
npm run dev
# API at http://localhost:3000
# Health: http://localhost:3000/health
```

### 3. Run the frontend

```bash
cd ../frontend
npm run dev
# App at http://localhost:5173
```

### 4. Run frontend standalone (no backend needed)

The frontend also works with a built-in static data mode for quick demo:

```bash
cd frontend
npm run dev
# App at http://localhost:5173
```

### 5. Run tests

```bash
# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test
```

## Project Structure

```
├── backend/              # Express API + SQLite
│   ├── src/
│   │   ├── routes/       # /api/tools, /api/categories
│   │   ├── db/           # SQLite connection, migrations, seeds
│   │   ├── middleware/   # Error handling, validation
│   │   └── index.ts      # Server entry point
│   └── tests/            # Vitest tests
├── frontend/             # React app (Vite)
│   ├── src/
│   │   ├── pages/        # Home, Search, Category, Detail, Blog
│   │   ├── components/   # SearchBar, Layout, Analytics, SEO
│   │   ├── hooks/        # useSearch
│   │   ├── data/         # Static tool data + SEO strategy
│   │   └── types/        # TypeScript types
│   └── public/           # Favicons, robots.txt, sitemap
└── design-assets/        # HTML mockups + style guide
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/api/tools` | List all tools (supports `?search=`, `?category=`, `?featured=`) |
| GET | `/api/tools/:id` | Get tool by ID |
| POST | `/api/tools` | Create a new tool |
| PUT | `/api/tools/:id` | Update a tool |
| DELETE | `/api/tools/:id` | Delete a tool |
| GET | `/api/categories` | List all categories |

## Contributing

This is an open-source project — contributions are welcome!

### Ways to contribute:

- **Add tools** — submit a PR with new tools in `backend/src/db/seed-data.ts`
- **Report bugs** — open an issue with steps to reproduce
- **Suggest features** — open an issue describing your idea
- **Improve UI** — fix layout issues, add responsive states, improve accessibility
- **Add tests** — increase coverage for both frontend and backend
- **Improve docs** — fix typos, add examples, clarify instructions

### Adding a new tool:

Edit `backend/src/db/seed-data.ts` and add an entry:

```typescript
{
  name: 'Tool Name',
  description: 'What it does...',
  category: 'Category Name',  // must match existing category
  pricing_model: 'freemium',   // 'free' | 'freemium' | 'paid' | 'enterprise'
  website_url: 'https://...',
  logo_url: null,
  tags: ['tag1', 'tag2'],
  featured: false,
}
```

### Development workflow:

1. Fork and clone the repo
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes
4. Run tests: `npm test` (in both `backend/` and `frontend/`)
5. Commit and push
6. Open a PR with a clear description

### Roadmap:

- [ ] User accounts and authentication
- [ ] Tool reviews and ratings
- [ ] Upvote/bookmark system
- [ ] API rate limiting per user
- [ ] Admin dashboard for tool moderation
- [ ] Dark mode
- [ ] Internationalization (i18n)
- [ ] Chrome extension for quick tool lookup
- [ ] Weekly newsletter of new tools

## License

MIT — use it, modify it, share it.
