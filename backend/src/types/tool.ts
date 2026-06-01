// src/types/tool.ts

export interface Tool {
  id: string;
  name: string;
  description: string;
  category: string;
  pricing_model: string;
  website_url: string;
  logo_url: string | null;
  tags: string; // JSON array stored as string
  date_added: string; // ISO 8601
  featured: number; // 0 or 1
  created_at: string;
  updated_at: string;
}

export interface ToolInput {
  name: string;
  description: string;
  category: string;
  pricing_model: string;
  website_url: string;
  logo_url?: string | null;
  tags?: string[];
  featured?: boolean;
}

export interface ToolFilters {
  search?: string;
  category?: string;
  pricing_model?: string;
  featured?: boolean;
  tags?: string[];
  sort?: 'newest' | 'oldest' | 'name_asc' | 'name_desc';
  page?: number;
  limit?: number;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
}

export interface Category {
  name: string;
  count: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
