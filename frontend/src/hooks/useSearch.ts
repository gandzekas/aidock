import { useState, useMemo, useCallback } from 'react'
import { Tool, SearchFilters } from '../types'
import { tools } from '../data'

export function useSearch(initialFilters?: Partial<SearchFilters>) {
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    category: '',
    pricing: '',
    sort: 'popular',
    ...initialFilters
  })

  const filteredTools = useMemo(() => {
    let result = [...tools]

    // Text search
    if (filters.query) {
      const q = filters.query.toLowerCase()
      result = result.filter(tool =>
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.features.some(f => f.toLowerCase().includes(q)) ||
        tool.subcategory.toLowerCase().includes(q)
      )
    }

    // Category filter
    if (filters.category) {
      result = result.filter(tool => tool.category === filters.category)
    }

    // Pricing filter
    if (filters.pricing) {
      result = result.filter(tool => tool.pricing === filters.pricing)
    }

    // Sort
    switch (filters.sort) {
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
      case 'popular':
      default:
        result.sort((a, b) => b.reviewCount - a.reviewCount)
        break
    }

    return result
  }, [filters])

  const setQuery = useCallback((query: string) => {
    setFilters(prev => ({ ...prev, query }))
  }, [])

  const setCategory = useCallback((category: string) => {
    setFilters(prev => ({ ...prev, category }))
  }, [])

  const setPricing = useCallback((pricing: string) => {
    setFilters(prev => ({ ...prev, pricing }))
  }, [])

  const setSort = useCallback((sort: SearchFilters['sort']) => {
    setFilters(prev => ({ ...prev, sort }))
  }, [])

  const resetFilters = useCallback(() => {
    setFilters({ query: '', category: '', pricing: '', sort: 'popular' })
  }, [])

  return {
    filters,
    filteredTools,
    setQuery,
    setCategory,
    setPricing,
    setSort,
    resetFilters,
    totalCount: tools.length
  }
}

export function getToolById(id: string): Tool | undefined {
  return tools.find(tool => tool.id === id)
}

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find(tool => tool.slug === slug)
}

export function getToolsByCategory(categoryId: string): Tool[] {
  return tools.filter(tool => tool.category === categoryId)
}

export function getFeaturedTools(): Tool[] {
  return tools.filter(tool => tool.badge).slice(0, 4)
}

export function getNewestTools(): Tool[] {
  return [...tools]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 4)
}
