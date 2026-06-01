     1|import React from 'react'
     2|import { SEO_SEARCH } from '../components/PageSEO'
     3|import { SearchBar, ToolCard } from '../components/SearchBar'
     4|import { useSearch } from '../hooks/useSearch'
     5|import { categories } from '../data'
     6|
     7|export default function SearchPage() {
     8|  const { filters, filteredTools, setQuery, setCategory, setPricing, setSort, resetFilters, totalCount } = useSearch()
     9|  const hasActiveFilters = filters.query || filters.category || filters.pricing
    10|
    11|  return (
    12|    <>
    13|      <SEO_SEARCH />
    14|      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    15|        {/* Page Header */}
    16|        <div className="mb-8">
    17|          <h1 className="text-3xl font-bold text-text-primary mb-2">Search AI Tools</h1>
    18|          <p className="text-text-secondary">
    19|            Find the perfect AI tool from our directory of {totalCount}+ tools
    20|          </p>
    21|        </div>
    22|
    23|        {/* Search Bar */}
    24|        <div className="mb-8">
    25|          <SearchBar
    26|            value={filters.query}
    27|            onChange={setQuery}
    28|            placeholder="Search by name, feature, or keyword..."
    29|            size="lg"
    30|          />
    31|        </div>
    32|
    33|        <div className="flex flex-col lg:flex-row gap-8">
    34|          {/* Sidebar Filters */}
    35|          <aside aria-label="Search filters" className="lg:w-64 shrink-0">
    36|            <div className="bg-surface border border-border rounded-xl p-6 sticky top-24">
    37|              <div className="flex items-center justify-between mb-4">
    38|                <h2 className="text-sm font-semibold text-text-primary">Filters</h2>
    39|                {hasActiveFilters && (
    40|                  <button
    41|                    onClick={resetFilters}
    42|                    className="text-xs text-accent hover:text-accent-hover transition-colors"
    43|                  >
    44|                    Clear all
    45|                  </button>
    46|                )}
    47|              </div>
    48|
    49|              {/* Category Filter */}
    50|              <div className="mb-6">
    51|                <h3 className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-3">Category</h3>
    52|                <div className="space-y-2">
    53|                  {categories.map(cat => (
    54|                    <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
    55|                      <input
    56|                        type="radio"
    57|                        name="category"
    58|                        checked={filters.category === cat.id}
    59|                        onChange={() => setCategory(filters.category === cat.id ? '' : cat.id)}
    60|                        className="accent-[var(--color-accent)]"
    61|                      />
    62|                      <span className="text-sm text-text-secondary">{cat.name}</span>
    63|                    </label>
    64|                  ))}
    65|                </div>
    66|              </div>
    67|
    68|              {/* Pricing Filter */}
    69|              <div className="mb-6">
    70|                <h3 className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-3">Pricing</h3>
    71|                <div className="space-y-2">
    72|                  {['free', 'freemium', 'paid'].map(price => (
    73|                    <label key={price} className="flex items-center gap-2 cursor-pointer">
    74|                      <input
    75|                        type="radio"
    76|                        name="pricing"
    77|                        checked={filters.pricing === price}
    78|                        onChange={() => setPricing(filters.pricing === price ? '' : price)}
    79|                        className="accent-[var(--color-accent)]"
    80|                      />
    81|                      <span className="text-sm text-text-secondary capitalize">{price}</span>
    82|                    </label>
    83|                  ))}
    84|                </div>
    85|              </div>
    86|
    87|              {/* Sort */}
    88|              <div>
    89|                <h3 className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-3">Sort By</h3>
    90|                <select
    91|                  value={filters.sort}
    92|                  onChange={(e) => setSort(e.target.value as typeof filters.sort)}
    93|                  className="w-full h-9 px-3 bg-surface-raised border border-border rounded-lg text-sm text-text-secondary focus:outline-none focus:border-accent"
    94|                  aria-label="Sort results"
    95|                >
    96|                  <option value="popular">Most Popular</option>
    97|                  <option value="newest">Newest First</option>
    98|                  <option value="rating">Highest Rated</option>
    99|                  <option value="name">Name (A-Z)</option>
   100|                </select>
   101|              </div>
   102|            </div>
   103|          </aside>
   104|
   105|          {/* Results */}
   106|          <div className="flex-1 min-w-0">
   107|            {/* Results Count */}
   108|            <div className="flex items-center justify-between mb-6">
   109|              <p className="text-sm text-text-secondary">
   110|                Showing <span className="font-medium text-text-primary">{filteredTools.length}</span> of {totalCount} tools
   111|              </p>
   112|            </div>
   113|
   114|            {/* Active Filter Tags */}
   115|            {hasActiveFilters && (
   116|              <div className="flex flex-wrap gap-2 mb-6" aria-label="Active filters">
   117|                {filters.query && (
   118|                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-accent-muted text-accent text-xs font-medium rounded-full">
   119|                    "{filters.query}"
   120|                    <button onClick={() => setQuery('')} aria-label="Remove search filter">×</button>
   121|                  </span>
   122|                )}
   123|                {filters.category && (
   124|                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-accent-muted text-accent text-xs font-medium rounded-full">
   125|                    {categories.find(c => c.id === filters.category)?.name}
   126|                    <button onClick={() => setCategory('')} aria-label="Remove category filter">×</button>
   127|                  </span>
   128|                )}
   129|                {filters.pricing && (
   130|                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-accent-muted text-accent text-xs font-medium rounded-full capitalize">
   131|                    {filters.pricing}
   132|                    <button onClick={() => setPricing('')} aria-label="Remove pricing filter">×</button>
   133|                  </span>
   134|                )}
   135|              </div>
   136|            )}
   137|
   138|            {/* Tool Grid */}
   139|            {filteredTools.length > 0 ? (
   140|              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
   141|                {filteredTools.map(tool => (
   142|                  <ToolCard key={tool.id} tool={tool} />
   143|                ))}
   144|              </div>
   145|            ) : (
   146|              <div className="text-center py-16">
   147|                <p className="text-lg text-text-secondary mb-2">No tools found</p>
   148|                <p className="text-sm text-text-muted mb-4">Try adjusting your search or filters</p>
   149|                <button
   150|                  onClick={resetFilters}
   151|                  className="text-sm text-accent hover:text-accent-hover transition-colors"
   152|                >
   153|                  Clear all filters
   154|                </button>
   155|              </div>
   156|            )}
   157|          </div>
   158|        </div>
   159|      </div>
   160|    </>
   161|  )
   162|}
   163|