// src/routes/tools.ts

import { Router, Request, Response } from 'express';
import { getAllTools, getToolById, createTool } from '../db/tools.js';
import { validateBody, validateQuery, createToolSchema, listToolsQuerySchema } from '../middleware/validation.js';
import { ApiResponse, Tool, PaginatedResult } from '../types/tool.js';

const router = Router();

// GET /tools - List all tools with search, filter, pagination, sorting
router.get(
  '/',
  validateQuery(listToolsQuerySchema),
  (req: Request, res: Response): void => {
    const query = req.query as {
      search?: string;
      category?: string;
      pricing_model?: string;
      featured?: string;
      sort: 'newest' | 'oldest' | 'name_asc' | 'name_desc';
      page: number;
      limit: number;
    };

    const result: PaginatedResult<Tool> = getAllTools({
      search: query.search,
      category: query.category,
      pricing_model: query.pricing_model,
      featured: query.featured !== undefined ? query.featured === 'true' : undefined,
      sort: query.sort,
      page: query.page,
      limit: query.limit,
    });

    const response: ApiResponse<PaginatedResult<Tool>> = {
      success: true,
      data: result,
    };

    res.json(response);
  }
);

// GET /tools/:id - Get a single tool by ID
router.get('/:id', (req: Request, res: Response): void => {
  const tool = getToolById(req.params.id);

  if (!tool) {
    const response: ApiResponse<null> = {
      success: false,
      error: 'Not found',
      message: `Tool with id '${req.params.id}' not found`,
    };
    res.status(404).json(response);
    return;
  }

  const response: ApiResponse<Tool> = {
    success: true,
    data: tool,
  };

  res.json(response);
});

// POST /tools - Submit a new tool
router.post(
  '/',
  validateBody(createToolSchema),
  (req: Request, res: Response): void => {
    const tool = createTool(req.body);

    const response: ApiResponse<Tool> = {
      success: true,
      data: tool,
      message: 'Tool created successfully',
    };

    res.status(201).json(response);
  }
);

export default router;
