import { MetadataRoute } from 'next';

export default function sitemapIndex(): MetadataRoute.Sitemap {
  const baseUrl = 'https://saudimoving.com'; // Replace with your actual domain
  const currentDate = new Date();

  // Create an array to hold all sitemap URLs
  const sitemapUrls = [
    {
      url: `${baseUrl}/sitemap-main.xml`,
      lastModified: currentDate,
    },
    {
      url: `${baseUrl}/sitemap-static.xml`,
      lastModified: currentDate,
    },
    {
      url: `${baseUrl}/sitemap-cities.xml`,
      lastModified: currentDate,
    },
    {
      url: `${baseUrl}/sitemap-blog.xml`,
      lastModified: currentDate,
    },
  ];

  // Add city-service sitemap URLs
  // With 287 cities and 69 services, we have 19,803 combinations
  // We need to split these across multiple sitemaps to stay under 1000 URLs per sitemap
  const cityServiceSitemapCount = 20; // We need at least 20 sitemaps (19,803 URLs ÷ 1000 URLs per sitemap ≈ 20)
  
  for (let i = 1; i <= cityServiceSitemapCount; i++) {
    sitemapUrls.push({
      url: `${baseUrl}/sitemap-city-services-${i}.xml`,
      lastModified: currentDate,
    });
  }

  return sitemapUrls;
}
