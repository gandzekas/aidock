     1|import React from 'react'
     2|import { Link } from 'react-router-dom'
     3|import { SEO_CATEGORIES } from '../components/PageSEO'
     4|import { categories } from '../data'
     5|
     6|export default function CategoriesPage() {
     7|  return (
     8|    <>
     9|      <SEO_CATEGORIES />
    10|      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    11|        {/* Page Header */}
    12|        <div className="mb-12">
    13|          <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
    14|            AI Tool Categories
    15|          </h1>
    16|          <p className="text-lg text-text-secondary max-w-3xl">
    17|            Explore AI tools organized by category. Whether you're looking for AI writing assistants, image generators, coding tools, or productivity apps, find the right solution for your needs.
    18|          </p>
    19|        </div>
    20|
    21|        {/* Categories Grid */}
    22|        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    23|          {categories.map(category => (
    24|            <Link
    25|              key={category.id}
    26|              to={`/categories/${category.slug}`}
    27|              className="group bg-surface border border-border rounded-xl p-6 hover:border-border-hover transition-all duration-200"
    28|              aria-label={`Browse ${category.name} - ${category.toolCount} tools`}
    29|            >
    30|              <div className="flex items-start gap-4">
    31|                <div className="w-12 h-12 bg-accent-muted rounded-xl flex items-center justify-center shrink-0">
    32|                  <span className="text-accent font-bold text-lg">{category.name.charAt(0)}</span>
    33|                </div>
    34|                <div>
    35|                  <h2 className="text-lg font-semibold text-text-primary group-hover:text-accent transition-colors mb-1">
    36|                    {category.name}
    37|                  </h2>
    38|                  <p className="text-sm text-text-secondary line-clamp-2 mb-2">
    39|                    {category.description}
    40|                  </p>
    41|                  <span className="text-xs text-text-muted">
    42|                    {category.toolCount} {category.toolCount === 1 ? 'tool' : 'tools'}
    43|                  </span>
    44|                </div>
    45|              </div>
    46|            </Link>
    47|          ))}
    48|        </div>
    49|      </div>
    50|    </>
    51|  )
    52|}
    53|