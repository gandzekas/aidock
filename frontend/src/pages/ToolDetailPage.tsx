     1|import React from 'react'
     2|import { useParams, Link } from 'react-router-dom'
     3|import { SEO, generateToolSchema, generateBreadcrumbSchema } from '../components/SEO'
     4|import { getToolBySlug, getToolsByCategory } from '../hooks/useSearch'
     5|import { categories, reviews as allReviews } from '../data'
     6|import { ToolCard } from '../components/SearchBar'
     7|
     8|export default function ToolDetailPage() {
     9|  const { slug } = useParams<{ slug: string }>()
    10|  const tool = getToolBySlug(slug || '')
    11|
    12|  if (!tool) {
    13|    return (
    14|      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
    15|        <h1 className="text-2xl font-bold text-text-primary mb-4">Tool not found</h1>
    16|        <Link to="/search" className="text-accent hover:text-accent-hover">Browse all tools</Link>
    17|      </div>
    18|    )
    19|  }
    20|
    21|  const category = categories.find(c => c.id === tool.category)
    22|  const relatedTools = getToolsByCategory(tool.category).filter(t => t.id !== tool.id).slice(0, 3)
    23|  const toolReviews = allReviews.filter(r => r.toolId === tool.id)
    24|
    25|  const schema = generateToolSchema(tool)
    26|  const breadcrumbSchema = generateBreadcrumbSchema([
    27|    { name: 'Home', url: '/' },
    28|    { name: 'Search', url: '/search' },
    29|    { name: tool.name, url: `/tools/${tool.slug}` }
    30|  ])
    31|
    32|  return (
    33|    <>
    34|      <SEO
    35|        title={`${tool.name} - AI Tool Features, Pricing & Reviews | AiDock`}
    36|        description={tool.description}
    37|        canonical={`/tools/${tool.slug}`}
    38|        type="product"
    39|        schema={{ ...schema, '@graph': [schema, breadcrumbSchema] }}
    40|      />
    41|
    42|      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    43|        {/* Breadcrumb */}
    44|        <nav aria-label="Breadcrumb" className="mb-6">
    45|          <ol className="flex items-center gap-2 text-sm text-text-muted">
    46|            <li><Link to="/" className="hover:text-text-primary">Home</Link></li>
    47|            <li aria-hidden="true">/</li>
    48|            <li><Link to="/search" className="hover:text-text-primary">Tools</Link></li>
    49|            {category && (
    50|              <>
    51|                <li aria-hidden="true">/</li>
    52|                <li><Link to={`/categories/${category.slug}`} className="hover:text-text-primary">{category.name}</Link></li>
    53|              </>
    54|            )}
    55|            <li aria-hidden="true">/</li>
    56|            <li className="text-text-primary" aria-current="page">{tool.name}</li>
    57|          </ol>
    58|        </nav>
    59|
    60|        {/* Tool Header */}
    61|        <div className="flex flex-col lg:flex-row gap-8 mb-12">
    62|          <div className="flex-1">
    63|            <div className="flex items-start gap-4 mb-4">
    64|              <img
    65|                src={tool.image}
    66|                alt={`${tool.name} logo`}
    67|                className="w-16 h-16 rounded-xl object-cover bg-surface-raised"
    68|                width="64"
    69|                height="64"
    70|              />
    71|              <div>
    72|                <h1 className="text-3xl font-bold text-text-primary">{tool.name}</h1>
    73|                <p className="text-text-secondary mt-1">{tool.description}</p>
    74|              </div>
    75|            </div>
    76|
    77|            {/* Rating & Pricing */}
    78|            <div className="flex flex-wrap items-center gap-4 mb-6">
    79|              <div className="flex items-center gap-2">
    80|                <div className="flex items-center gap-1" aria-label={`Rating: ${tool.rating} out of 5`}>
    81|                  {[1, 2, 3, 4, 5].map(star => (
    82|                    <svg key={star} className={`w-5 h-5 ${star <= Math.round(tool.rating) ? 'text-warning' : 'text-text-muted'}`} fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
    83|                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    84|                    </svg>
    85|                  ))}
    86|                </div>
    87|                <span className="text-sm font-medium text-text-primary">{tool.rating}</span>
    88|                <span className="text-sm text-text-muted">({tool.reviewCount.toLocaleString()} reviews)</span>
    89|              </div>
    90|              <span className={`px-3 py-1 text-sm font-medium rounded-full ${
    91|                tool.pricing === 'free' ? 'bg-success/10 text-success' :
    92|                tool.pricing === 'freemium' ? 'bg-warning/10 text-warning' :
    93|                'bg-accent-muted text-accent'
    94|              }`}>
    95|                {tool.pricing.charAt(0).toUpperCase() + tool.pricing.slice(1)}
    96|              </span>
    97|            </div>
    98|
    99|            {/* CTA */}
   100|            <a
   101|              href={tool.website}
   102|              target="_blank"
   103|              rel="noopener noreferrer"
   104|              className="inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent-hover text-white font-medium rounded-xl transition-colors"
   105|              aria-label={`Visit ${tool.name} website`}
   106|            >
   107|              Visit Website
   108|              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
   109|                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
   110|              </svg>
   111|            </a>
   112|          </div>
   113|
   114|          {/* Screenshot */}
   115|          <div className="lg:w-96 shrink-0">
   116|            <img
   117|              src={tool.screenshot}
   118|              alt={`${tool.name} interface screenshot showing the main dashboard and features`}
   119|              className="w-full rounded-xl border border-border object-cover"
   120|              loading="lazy"
   121|              width="384"
   122|              height="240"
   123|            />
   124|          </div>
   125|        </div>
   126|
   127|        {/* Tabs Content */}
   128|        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
   129|          <div className="lg:col-span-2 space-y-8">
   130|            {/* About */}
   131|            <section aria-labelledby="about-heading">
   132|              <h2 id="about-heading" className="text-xl font-semibold text-text-primary mb-4">About {tool.name}</h2>
   133|              <p className="text-text-secondary leading-relaxed">{tool.longDescription}</p>
   134|            </section>
   135|
   136|            {/* Features */}
   137|            <section aria-labelledby="features-heading">
   138|              <h2 id="features-heading" className="text-xl font-semibold text-text-primary mb-4">Key Features</h2>
   139|              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="list">
   140|                {tool.features.map((feature, i) => (
   141|                  <li key={i} className="flex items-start gap-3 p-3 bg-surface border border-border rounded-lg">
   142|                    <svg className="w-5 h-5 text-success shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
   143|                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
   144|                    </svg>
   145|                    <span className="text-sm text-text-secondary">{feature}</span>
   146|                  </li>
   147|                ))}
   148|              </ul>
   149|            </section>
   150|
   151|            {/* Reviews */}
   152|            <section aria-labelledby="reviews-heading">
   153|              <h2 id="reviews-heading" className="text-xl font-semibold text-text-primary mb-4">User Reviews</h2>
   154|              {toolReviews.length > 0 ? (
   155|                <div className="space-y-4">
   156|                  {toolReviews.map(review => (
   157|                    <article key={review.id} className="p-4 bg-surface border border-border rounded-xl">
   158|                      <div className="flex items-center justify-between mb-2">
   159|                        <span className="text-sm font-medium text-text-primary">{review.author}</span>
   160|                        <time className="text-xs text-text-muted" dateTime={review.date}>{review.date}</time>
   161|                      </div>
   162|                      <div className="flex items-center gap-1 mb-2" aria-label={`Rating: ${review.rating} out of 5`}>
   163|                        {[1, 2, 3, 4, 5].map(star => (
   164|                          <svg key={star} className={`w-4 h-4 ${star <= review.rating ? 'text-warning' : 'text-text-muted'}`} fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
   165|                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
   166|                          </svg>
   167|                        ))}
   168|                      </div>
   169|                      <p className="text-sm text-text-secondary">{review.content}</p>
   170|                    </article>
   171|                  ))}
   172|                </div>
   173|              ) : (
   174|                <p className="text-sm text-text-muted">No reviews yet. Be the first to review {tool.name}!</p>
   175|              )}
   176|            </section>
   177|          </div>
   178|
   179|          {/* Sidebar */}
   180|          <aside aria-label="Tool details" className="space-y-6">
   181|            {/* Pricing Card */}
   182|            <div className="bg-surface border border-border rounded-xl p-6">
   183|              <h3 className="text-sm font-semibold text-text-primary mb-3">Pricing</h3>
   184|              <p className="text-sm text-text-secondary">{tool.pricingDetails}</p>
   185|            </div>
   186|
   187|            {/* Details Card */}
   188|            <div className="bg-surface border border-border rounded-xl p-6">
   189|              <h3 className="text-sm font-semibold text-text-primary mb-3">Details</h3>
   190|              <dl className="space-y-3">
   191|                <div className="flex justify-between">
   192|                  <dt className="text-sm text-text-muted">Category</dt>
   193|                  <dd className="text-sm text-text-secondary">{category?.name}</dd>
   194|                </div>
   195|                <div className="flex justify-between">
   196|                  <dt className="text-sm text-text-muted">Subcategory</dt>
   197|                  <dd className="text-sm text-text-secondary">{tool.subcategory}</dd>
   198|                </div>
   199|                <div className="flex justify-between">
   200|                  <dt className="text-sm text-text-muted">Added</dt>
   201|                  <dd className="text-sm text-text-secondary">
   202|                    <time dateTime={tool.createdAt}>{new Date(tool.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</time>
   203|                  </dd>
   204|                </div>
   205|              </dl>
   206|            </div>
   207|          </aside>
   208|        </div>
   209|
   210|        {/* Related Tools */}
   211|        {relatedTools.length > 0 && (
   212|          <section aria-labelledby="related-heading" className="mt-16">
   213|            <h2 id="related-heading" className="text-xl font-semibold text-text-primary mb-6">
   214|              Related {category?.name} Tools
   215|            </h2>
   216|            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
   217|              {relatedTools.map(t => (
   218|                <ToolCard key={t.id} tool={t} />
   219|              ))}
   220|            </div>
   221|          </section>
   222|        )}
   223|      </div>
   224|    </>
   225|  )
   226|}
   227|