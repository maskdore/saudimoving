import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://saudimoving.com';
  
  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/sitemap.xml',
          '/sitemap-*.xml',
        ],
        disallow: [
          '/api/', 
          '/admin/',
          '/*?*', // Prevent crawling of URLs with query parameters
          '/*/amp/', // Prevent crawling of AMP pages if they exist
          '/auth/',
          '/_next/',
          '/static/images/loading.gif',
        ],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
      {
        userAgent: 'Googlebot-Image',
        allow: [
          '/images/',
          '/public/images/',
          '/*.jpg',
          '/*.jpeg',
          '/*.png',
          '/*.gif',
          '/*.webp',
        ],
      },
      {
        userAgent: 'Bingbot',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
      {
        userAgent: 'Slurp', // Yahoo bot
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
      {
        userAgent: 'DuckDuckBot',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
      {
        userAgent: 'Baiduspider',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
      {
        userAgent: 'YandexBot',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    // host property removed as requested
  };
}
