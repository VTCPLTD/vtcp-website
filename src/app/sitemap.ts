import type { MetadataRoute } from 'next'

// The site is a single page; add an entry here when a real route is added.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: 'https://www.vtcp.vn', changeFrequency: 'monthly', priority: 1 }]
}
