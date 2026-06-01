// src/middleware/errorHandler.ts

import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../types/tool.js';

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  console.error('Unhandled error:', err);

  const response: ApiResponse<null> = {
    success: false,
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'An unexpected error occurred',
  };

  res.status(500).json(response);
}

export function notFoundHandler(_req: Request, res: Response): void {
  const response: ApiResponse<null> = {
    success: false,
    error: 'Not found',
    message: 'The requested resource was not found',
  };

  res.status(404).json(response);
}
