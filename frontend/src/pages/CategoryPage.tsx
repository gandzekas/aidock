     1|import React from 'react'
     2|import { useParams, Link } from 'react-router-dom'
     3|import { SEO, generateCategorySchema, generateBreadcrumbSchema } from '../components/SEO'
     4|import { getToolsByCategory } from '../hooks/useSearch'
     5|import { categories } from '../data'
     6|import { ToolCard } from '../components/SearchBar'
     7|
     8|export default function CategoryPage() {
     9|  const { slug } = useParams<{ slug: string }>()
    10|  const category = categories.find(c => c.slug === slug)
    11|
    12|  if (!category) {
    13|    return (
    14|      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
    15|        <h1 className="text-2xl font-bold text-text-primary mb-4">Category not found</h1>
    16|        <Link to="/categories" className="text-accent hover:text-accent-hover">Browse all categories</Link>
    17|      </div>
    18|    )
    19|  }
    20|
    21|  const tools = getToolsByCategory(category.id)
    22|  const schema = generateCategorySchema(category)
    23|  const breadcrumbSchema = generateBreadcrumbSchema([
    24|    { name: 'Home', url: '/' },
    25|    { name: 'Categories', url: '/categories' },
    26|    { name: category.name, url: `/categories/${category.slug}` }
    27|  ])
    28|
    29|  return (
    30|    <>
    31|      <SEO
    32|        title={`Best ${category.name} Tools in 2026 - Top AI ${category.name} Solutions`}
    33|        description={category.description}
    34|        canonical={`/categories/${category.slug}`}
    35|        schema={{ ...schema, '@graph': [schema, breadcrumbSchema] }}
    36|      />
    37|
    38|      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    39|        {/* Breadcrumb */}
    40|        <nav aria-label="Breadcrumb" className="mb-6">
    41|          <ol className="flex items-center gap-2 text-sm text-text-muted">
    42|            <li><Link to="/" className="hover:text-text-primary">Home</Link></li>
    43|            <li aria-hidden="true">/</li>
    44|            <li><Link to="/categories" className="hover:text-text-primary">Categories</Link></li>
    45|            <li aria-hidden="true">/</li>
    46|            <li className="text-text-primary" aria-current="page">{category.name}</li>
    47|          </ol>
    48|        </nav>
    49|
    50|        {/* Category Header */}
    51|        <div className="mb-12">
    52|          <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
    53|            Best {category.name} Tools in 2026
    54|          </h1>
    55|          <p className="text-lg text-text-secondary max-w-3xl">
    56|            {category.description}
    57|          </p>
    58|        </div>
    59|
    60|        {/* Subcategories */}
    61|        {category.subcategories.length > 0 && (
    62|          <div className="mb-8">
    63|            <h2 className="text-sm font-medium text-text-secondary uppercase tracking-wider mb-3">Subcategories</h2>
    64|            <div className="flex flex-wrap gap-2">
    65|              {category.subcategories.map(sub => (
    66|                <span key={sub} className="px-3 py-1.5 bg-surface border border-border rounded-lg text-sm text-text-secondary">
    67|                  {sub}
    68|                </span>
    69|              ))}
    70|            </div>
    71|          </div>
    72|        )}
    73|
    74|        {/* Tools Grid */}
    75|        {tools.length > 0 ? (
    76|          <div>
    77|            <p className="text-sm text-text-muted mb-6">{tools.length} {tools.length === 1 ? 'tool' : 'tools'} in this category</p>
    78|            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    79|              {tools.map(tool => (
    80|                <ToolCard key={tool.id} tool={tool} />
    81|              ))}
    82|            </div>
    83|          </div>
    84|        ) : (
    85|          <div className="text-center py-16">
    86|            <p className="text-lg text-text-secondary mb-2">No tools in this category yet</p>
    87|            <p className="text-sm text-text-muted">Check back soon for updates!</p>
    88|          </div>
    89|        )}
    90|      </div>
    91|    </>
    92|  )
    93|}
    94|