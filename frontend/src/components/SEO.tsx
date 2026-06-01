     1|import React from 'react'
     2|import { Helmet } from 'react-helmet-async'
     3|
     4|interface SEOProps {
     5|  title: string
     6|  description: string
     7|  canonical?: string
     8|  type?: string
     9|  image?: string
    10|  schema?: object
    11|}
    12|
    13|export function SEO({ title, description, canonical, type = 'website', image, schema }: SEOProps) {
    14|  const siteName = 'AiDock'
    15|  const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`
    16|  const canonicalUrl = canonical ? `https://aidock.ai${canonical}` : 'https://aidock.ai'
    17|  const ogImage = image || 'https://aidock.ai/og-image.png'
    18|
    19|  return (
    20|    <Helmet>
    21|      <title>{fullTitle}</title>
    22|      <meta name="description" content={description} />
    23|      <link rel="canonical" href={canonicalUrl} />
    24|
    25|      {/* Open Graph */}
    26|      <meta property="og:type" content={type} />
    27|      <meta property="og:title" content={fullTitle} />
    28|      <meta property="og:description" content={description} />
    29|      <meta property="og:url" content={canonicalUrl} />
    30|      <meta property="og:site_name" content={siteName} />
    31|      <meta property="og:image" content={ogImage} />
    32|      <meta property="og:image:width" content="1200" />
    33|      <meta property="og:image:height" content="630" />
    34|      <meta property="og:locale" content="en_US" />
    35|
    36|      {/* Twitter Card */}
    37|      <meta name="twitter:card" content="summary_large_image" />
    38|      <meta name="twitter:title" content={fullTitle} />
    39|      <meta name="twitter:description" content={description} />
    40|      <meta name="twitter:image" content={ogImage} />
    41|
    42|      {/* Structured Data */}
    43|      {schema && (
    44|        <script type="application/ld+json">
    45|          {JSON.stringify(schema)}
    46|        </script>
    47|      )}
    48|    </Helmet>
    49|  )
    50|}
    51|
    52|export function generateToolSchema(tool: {
    53|  name: string
    54|  slug: string
    55|  description: string
    56|  rating: number
    57|  reviewCount: number
    58|  pricing: string
    59|  website: string
    60|  features: string[]
    61|}) {
    62|  return {
    63|    '@context': 'https://schema.org',
    64|    '@type': 'SoftwareApplication',
    65|    name: tool.name,
    66|    description: tool.description,
    67|    url: `https://aidock.ai/tools/${tool.slug}`,
    68|    applicationCategory: 'AI Tool',
    69|    operatingSystem: 'Web',
    70|    offers: {
    71|      '@type': 'Offer',
    72|      price: tool.pricing === 'free' ? '0' : 'Varies',
    73|      priceCurrency: 'USD'
    74|    },
    75|    aggregateRating: {
    76|      '@type': 'AggregateRating',
    77|      ratingValue: tool.rating,
    78|      reviewCount: tool.reviewCount
    79|    },
    80|    featureList: tool.features
    81|  }
    82|}
    83|
    84|export function generateCategorySchema(category: {
    85|  name: string
    86|  slug: string
    87|  description: string
    88|  toolCount: number
    89|}) {
    90|  return {
    91|    '@context': 'https://schema.org',
    92|    '@type': 'CollectionPage',
    93|    name: `${category.name} Tools`,
    94|    description: category.description,
    95|    url: `https://aidock.ai/categories/${category.slug}`,
    96|    numberOfItems: category.toolCount
    97|  }
    98|}
    99|
   100|export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
   101|  return {
   102|    '@context': 'https://schema.org',
   103|    '@type': 'BreadcrumbList',
   104|    itemListElement: items.map((item, index) => ({
   105|      '@type': 'ListItem',
   106|      position: index + 1,
   107|      name: item.name,
   108|      item: `https://aidock.ai${item.url}`
   109|    }))
   110|  }
   111|}
   112|
   113|export function generateArticleSchema(article: {
   114|  title: string
   115|  description: string
   116|  slug: string
   117|  datePublished: string
   118|  dateModified: string
   119|  author: string
   120|}) {
   121|  return {
   122|    '@context': 'https://schema.org',
   123|    '@type': 'Article',
   124|    headline: article.title,
   125|    description: article.description,
   126|    url: `https://aidock.ai/blog/${article.slug}`,
   127|    datePublished: article.datePublished,
   128|    dateModified: article.dateModified,
   129|    author: {
   130|      '@type': 'Organization',
   131|      name: article.author
   132|    },
   133|    publisher: {
   134|      '@type': 'Organization',
   135|      name: 'AiDock',
   136|      logo: {
   137|        '@type': 'ImageObject',
   138|        url: 'https://aidock.ai/logo.png'
   139|      }
   140|    }
   141|  }
   142|}
   143|