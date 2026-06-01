import React from 'react'
import { Link } from 'react-router-dom'
import { SEO_HOME } from '../components/PageSEO'
import { ToolCard, SearchBar, CategoryCard } from '../components/SearchBar'
import { getFeaturedTools, getNewestTools } from '../hooks/useSearch'
import { categories } from '../data'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'AiDock',
  url: 'https://aidock.ai',
  description: 'AI Tools Directory - Discover, compare, and choose the best AI tools',
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://aidock.ai/search?q={search_term_string}',
    'query-input': 'required name=search_term_string'
  }
}

export default function HomePage() {
  const [searchQuery, setSearchQuery] = React.useState('')
  const featuredTools = getFeaturedTools()
  const newestTools = getNewestTools()

  return (
    <>
      <SEO_HOME />

      {/* Hero Section */}
      <section aria-labelledby="hero-heading" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h1 id="hero-heading" className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary leading-tight mb-6">
              Discover the{' '}
              <span className="text-accent">Best AI Tools</span>{' '}
              for Every Task
            </h1>
            <p className="text-lg sm:text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
              Browse {featuredTools.length}+ AI tools across {categories.length} categories. Compare features, pricing, and reviews to find the perfect AI solution for your needs.
            </p>

            {/* Search Bar */}
            <div className="max-w-xl mx-auto mb-8">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search AI tools (e.g., writing, coding, image)..."
                size="lg"
              />
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap justify-center gap-3">
              <span className="text-sm text-text-muted">Popular:</span>
              <Link to="/categories/ai-writing" className="text-sm text-accent hover:text-accent-hover transition-colors">AI Writing</Link>
              <Link to="/categories/image-generation" className="text-sm text-accent hover:text-accent-hover transition-colors">Image Generation</Link>
              <Link to="/categories/coding-assistants" className="text-sm text-accent hover:text-accent-hover transition-colors">Coding Assistants</Link>
              <Link to="/categories/productivity" className="text-sm text-accent hover:text-accent-hover transition-colors">Productivity</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section aria-label="Site statistics" className="border-y border-border bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-text-primary">12+</div>
              <div className="text-sm text-text-muted mt-1">AI Tools Listed</div>
            </div>
            <div>
              <div className="text-3xl font-text-primary font-bold">8</div>
              <div className="text-sm text-text-muted mt-1">Categories</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-text-primary">50K+</div>
              <div className="text-sm text-text-muted mt-1">Monthly Visitors</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-text-primary">4.6</div>
              <div className="text-sm text-text-muted mt-1">Avg Tool Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tools */}
      <section aria-labelledby="featured-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 id="featured-heading" className="text-2xl font-bold text-text-primary">Featured AI Tools</h2>
            <p className="text-sm text-text-muted mt-1">Hand-picked by our team</p>
          </div>
          <Link to="/search" className="text-sm text-accent hover:text-accent-hover transition-colors">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredTools.map(tool => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section aria-labelledby="categories-heading" className="border-t border-border bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 id="categories-heading" className="text-2xl font-bold text-text-primary">Browse by Category</h2>
              <p className="text-sm text-text-muted mt-1">Find AI tools organized by use case</p>
            </div>
            <Link to="/categories" className="text-sm text-accent hover:text-accent-hover transition-colors">
              All categories →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map(category => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Newest Tools */}
      <section aria-labelledby="newest-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 id="newest-heading" className="text-2xl font-bold text-text-primary">Recently Added</h2>
            <p className="text-sm text-text-muted mt-1">Latest AI tools added to our directory</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newestTools.map(tool => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section aria-labelledby="newsletter-heading" className="border-t border-border bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <h2 id="newsletter-heading" className="text-2xl font-bold text-text-primary mb-4">
              Stay Updated on AI Tools
            </h2>
            <p className="text-text-secondary mb-8">
              Get weekly updates on new AI tools, trending products, and expert recommendations delivered to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="email-input" className="sr-only">Email address</label>
              <input
                id="email-input"
                type="email"
                placeholder="Enter your email"
                className="flex-1 h-11 px-4 bg-surface-raised border border-border rounded-xl text-text-primary placeholder-text-muted focus:outline-none focus:border-accent transition-colors"
              />
              <button
                type="submit"
                className="h-11 px-6 bg-accent hover:bg-accent-hover text-white font-medium rounded-xl transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Structured Data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}
