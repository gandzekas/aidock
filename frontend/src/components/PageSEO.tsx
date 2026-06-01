import { SEO, generateBreadcrumbSchema, generateToolSchema, generateCategorySchema } from './SEO'

// Page metadata constants for SEO
export const PAGE_SEO = {
  home: {
    title: 'AiDock - Discover the Best AI Tools in 2026',
    description: 'Browse 100+ AI tools across 8 categories. Compare features, pricing, and reviews to find the perfect AI solution for writing, coding, image generation, and more.',
    canonical: '/',
  },
  search: {
    title: 'Search AI Tools - Find the Right AI Tool for Your Needs',
    description: 'Search and filter AI tools by category, pricing, features, and ratings. Compare the best AI writing tools, image generators, coding assistants, and productivity apps.',
    canonical: '/search',
  },
  categories: {
    title: 'AI Tool Categories - Browse All Categories',
    description: 'Explore AI tools organized by category. Find the best AI writing tools, image generators, coding assistants, productivity tools, video & audio tools, and more.',
    canonical: '/categories',
  },
  toolDetail: (name: string, description: string) => ({
    title: `${name} - Features, Pricing & Reviews`,
    description: description,
  }),
  categoryDetail: (name: string, description: string) => ({
    title: `Best ${name} Tools in 2026`,
    description: description,
    canonical: `/categories/${name.toLowerCase().replace(/\s+/g, '-')}`,
  }),
  blog: {
    title: 'AI Tools Blog - Latest Trends, Reviews & Guides',
    description: 'Stay updated with the latest AI tool trends, in-depth reviews, and comprehensive guides. Expert insights on choosing and using AI tools effectively.',
    canonical: '/blog',
  },
}

export const SEO_HOME: React.FC = () => (
  <SEO
    title={PAGE_SEO.home.title}
    description={PAGE_SEO.home.description}
    canonical={PAGE_SEO.home.canonical}
    schema={generateBreadcrumbSchema([{ name: 'Home', url: '/' }])}
  />
)

export const SEO_SEARCH: React.FC = () => (
  <SEO
    title={PAGE_SEO.search.title}
    description={PAGE_SEO.search.description}
    canonical={PAGE_SEO.search.canonical}
    schema={generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Search', url: '/search' }
    ])}
  />
)

export const SEO_CATEGORIES: React.FC = () => (
  <SEO
    title={PAGE_SEO.categories.title}
    description={PAGE_SEO.categories.description}
    canonical={PAGE_SEO.categories.canonical}
    schema={generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Categories', url: '/categories' }
    ])}
  />
)

export const SEO_TOOL: React.FC<{ tool: { name: string; slug: string; description: string; rating: number; reviewCount: number; pricing: string; website: string; features: string[] } }> = ({ tool }) => (
  <SEO
    title={PAGE_SEO.toolDetail(tool.name, tool.description).title}
    description={PAGE_SEO.toolDetail(tool.name, tool.description).description}
    canonical={`/tools/${tool.slug}`}
    type="product"
    schema={generateToolSchema(tool)}
  />
)

export const SEO_CATEGORY: React.FC<{ category: { name: string; slug: string; description: string; toolCount: number } }> = ({ category }) => (
  <SEO
    title={PAGE_SEO.categoryDetail(category.name, category.description).title}
    description={PAGE_SEO.categoryDetail(category.name, category.description).description}
    canonical={`/categories/${category.slug}`}
    schema={generateCategorySchema(category)}
  />
)

export const SEO_BLOG: React.FC = () => (
  <SEO
    title={PAGE_SEO.blog.title}
    description={PAGE_SEO.blog.description}
    canonical={PAGE_SEO.blog.canonical}
    schema={generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Blog', url: '/blog' }
    ])}
  />
)
