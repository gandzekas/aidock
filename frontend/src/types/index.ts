export interface Tool {
  id: string
  name: string
  slug: string
  description: string
  longDescription: string
  category: string
  subcategory: string
  image: string
  screenshot: string
  pricing: 'free' | 'freemium' | 'paid'
  pricingDetails: string
  rating: number
  reviewCount: number
  features: string[]
  website: string
  badge?: string
  createdAt: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  icon: string
  toolCount: number
  subcategories: string[]
}

export interface Review {
  id: string
  toolId: string
  author: string
  rating: number
  content: string
  date: string
}

export interface SearchFilters {
  query: string
  category: string
  pricing: string
  sort: 'popular' | 'newest' | 'rating' | 'name'
}
