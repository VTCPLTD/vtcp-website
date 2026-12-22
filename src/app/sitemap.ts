import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://www.vtcp.vn', changeFrequency: 'monthly', priority: 1 },
    { url: 'https://www.vtcp.vn#services', changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://www.vtcp.vn#projects', changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://www.vtcp.vn#about', changeFrequency: 'monthly', priority: 0.6 },
    { url: 'https://www.vtcp.vn#contact', changeFrequency: 'monthly', priority: 0.6 },
  ]
}
