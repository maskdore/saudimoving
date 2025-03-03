import { MetadataRoute } from 'next';

// Re-export the sitemap-index as the default sitemap
// This ensures that /sitemap.xml will use the sitemap index with references to all other sitemaps
export { default } from './sitemap-index';