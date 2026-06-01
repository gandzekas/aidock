import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Categories', path: '/categories' },
  { label: 'Search', path: '/search' },
  { label: 'Blog', path: '/blog' },
]

export function Layout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const location = useLocation()

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">Skip to main content</a>

      {/* Header */}
      <header role="banner" className="sticky top-0 z-50 bg-canvas/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2" aria-label="AiDock Home">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="text-lg font-semibold text-text-primary">AiDock</span>
            </Link>

            {/* Desktop Navigation */}
            <nav role="navigation" aria-label="Main navigation" className="hidden md:flex items-center gap-8">
              {navItems.map(item => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm font-medium transition-colors ${
                    location.pathname === item.path
                      ? 'text-accent'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-text-secondary hover:text-text-primary"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav role="navigation" aria-label="Mobile navigation" className="md:hidden pb-4 border-t border-border">
              <ul className="pt-4 space-y-2">
                {navItems.map(item => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className={`block py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                        location.pathname === item.path
                          ? 'text-accent bg-accent-muted'
                          : 'text-text-secondary hover:text-text-primary hover:bg-surface-raised'
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main id="main-content" role="main" className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer role="contentinfo" className="border-t border-border bg-surface mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="md:col-span-1">
              <Link to="/" className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">A</span>
                </div>
                <span className="text-lg font-semibold text-text-primary">AiDock</span>
              </Link>
              <p className="text-sm text-text-secondary">
                Discover, compare, and choose the best AI tools for every task. Your trusted guide to the AI tools landscape.
              </p>
            </div>

            {/* Categories */}
            <div>
              <h3 className="text-sm font-semibold text-text-primary mb-4">Categories</h3>
              <ul className="space-y-2">
                <li><Link to="/categories/ai-writing" className="text-sm text-text-secondary hover:text-text-primary">AI Writing</Link></li>
                <li><Link to="/categories/image-generation" className="text-sm text-text-secondary hover:text-text-primary">Image Generation</Link></li>
                <li><Link to="/categories/coding-assistants" className="text-sm text-text-secondary hover:text-text-primary">Coding Assistants</Link></li>
                <li><Link to="/categories/productivity" className="text-sm text-text-secondary hover:text-text-primary">Productivity</Link></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-sm font-semibold text-text-primary mb-4">Resources</h3>
              <ul className="space-y-2">
                <li><Link to="/blog" className="text-sm text-text-secondary hover:text-text-primary">Blog</Link></li>
                <li><Link to="/search" className="text-sm text-text-secondary hover:text-text-primary">Search Tools</Link></li>
                <li><Link to="/categories" className="text-sm text-text-secondary hover:text-text-primary">All Categories</Link></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-sm font-semibold text-text-primary mb-4">Company</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary">About</a></li>
                <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary">Contact</a></li>
                <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary">Privacy Policy</a></li>
                <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary">Terms of Service</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-text-muted">
              &copy; 2026 AiDock. All rights reserved.
            </p>
            <nav aria-label="Social links" className="flex items-center gap-4">
              <a href="https://twitter.com/aidock" className="text-text-muted hover:text-text-primary" aria-label="Follow AiDock on Twitter">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="https://github.com/aidock" className="text-text-muted hover:text-text-primary" aria-label="AiDock on GitHub">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  )
}
