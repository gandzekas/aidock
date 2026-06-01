// src/middleware/validation.ts

import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { ApiResponse } from '../types/tool.js';

export const createToolSchema = z.object({
  name: z.string().min(1).max(200),
  description: z.string().min(1).max(5000),
  category: z.string().min(1).max(100),
  pricing_model: z.enum(['free', 'freemium', 'paid', 'enterprise']).default('freemium'),
  website_url: z.string().url().max(2000),
  logo_url: z.string().url().max(2000).nullable().optional(),
  tags: z.array(z.string().min(1).max(50)).max(20).default([]),
  featured: z.boolean().default(false),
});

export const listToolsQuerySchema = z.object({
  search: z.string().max(200).optional(),
  category: z.string().max(100).optional(),
  pricing_model: z.enum(['free', 'freemium', 'paid', 'enterprise']).optional(),
  featured: z.enum(['true', 'false']).optional(),
  sort: z.enum(['newest', 'oldest', 'name_asc', 'name_desc']).default('newest'),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export function validateBody(schema: z.ZodSchema) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Validation failed',
        message: result.error.issues.map(i => `${i.path.join('.')}: ${i.message}`).join('; '),
      };
      res.status(400).json(response);
      return;
    }
    req.body = result.data;
    next();
  };
}

export function validateQuery(schema: z.ZodSchema) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.query);
    if (!result.success) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Invalid query parameters',
        message: result.error.issues.map(i => `${i.path.join('.')}: ${i.message}`).join('; '),
      };
      res.status(400).json(response);
      return;
    }
    req.query = result.data as typeof req.query;
    next();
  };
}
