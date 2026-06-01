// src/routes/categories.ts

import { Router, Request, Response } from 'express';
import { getCategories, getDistinctPricingModels } from '../db/tools.js';
import { ApiResponse, Category } from '../types/tool.js';

const router = Router();

// GET /categories - List all categories with tool counts
router.get('/', (_req: Request, res: Response): void => {
  const categories = getCategories();
  const pricingModels = getDistinctPricingModels();

  const response: ApiResponse<{ categories: Category[]; pricing_models: string[] }> = {
    success: true,
    data: {
      categories,
      pricing_models: pricingModels,
    },
  };

  res.json(response);
});

export default router;
