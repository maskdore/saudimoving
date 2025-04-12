# SEO Implementation Documentation

This document explains the SEO implementation for the Saudi Moving website, focusing on the sitemap and robots.txt files.

## Sitemap Implementation

The sitemap is implemented using Next.js 13+ built-in sitemap generation capabilities. The implementation can be found in `src/app/sitemap.ts`.

### Features

- **Dynamic Generation**: The sitemap is generated dynamically based on the actual data in the MongoDB database.
- **Fallback to Mock Data**: If the database connection fails, the sitemap falls back to using mock data.
- **Comprehensive Coverage**: The sitemap includes all static pages, city pages, and city-service pages.
- **SEO Optimization**: Each URL includes:
  - `lastModified`: The date when the page was last updated
  - `changeFrequency`: How often the page is likely to change
  - `priority`: The importance of the page relative to other pages

### URL Structure

The sitemap includes the following types of URLs:

1. **Static Pages**:
   - Home page: `https://saudimoving.com`
   - About page: `https://saudimoving.com/about`
   - Services page: `https://saudimoving.com/services`
   - Cities page: `https://saudimoving.com/cities`
   - Calculator page: `https://saudimoving.com/calculator`
   - Add Company page: `https://saudimoving.com/add-company`
   - Blog page: `https://saudimoving.com/blog`
   - Contact page: `https://saudimoving.com/contact`
   - FAQ page: `https://saudimoving.com/faq`
   - Privacy page: `https://saudimoving.com/privacy`
   - Terms page: `https://saudimoving.com/terms`

2. **City Pages**:
   - Example: `https://saudimoving.com/riyadh`
   - Total: 284 city pages

3. **City-Service Pages**:
   - Example: `https://saudimoving.com/riyadh/furniture-moving-company`
   - Total: 27,264 city-service pages (284 cities × 96 services)

### Testing

A test script is provided at `src/scripts/test-sitemap.js` to verify the sitemap generation. Run it with:

```bash
node src/scripts/test-sitemap.js
```

The script will:
1. Fetch the sitemap from the local development server
2. Parse the XML
3. Count the number of URLs by type
4. Display example URLs

## Robots.txt Implementation

The robots.txt file is implemented using Next.js 13+ built-in robots.txt generation capabilities. The implementation can be found in `src/app/robots.ts`.

### Features

- **Search Engine Guidance**: Tells search engines which pages they should crawl and which they should not.
- **Sitemap Reference**: Includes a reference to the sitemap.xml file.

### Configuration

The robots.txt file includes the following directives:

```
User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/
Sitemap: https://saudimoving.com/sitemap.xml
```

This configuration:
- Allows search engines to crawl all pages by default
- Prevents crawling of API endpoints
- Prevents crawling of admin pages (if any)
- Points search engines to the sitemap for efficient crawling

## Best Practices Implemented

1. **Complete Coverage**: All pages are included in the sitemap.
2. **Prioritization**: Pages are assigned appropriate priority values.
3. **Change Frequency**: Pages are assigned appropriate change frequency values.
4. **Last Modified**: All pages include a last modified date.
5. **Robots Guidance**: Clear instructions for search engine crawlers.
6. **Error Handling**: Fallback to mock data if database connection fails.
7. **Dynamic Generation**: Sitemap is generated based on actual data.

## Future Improvements

1. **Last Modified Dates**: Update the last modified dates based on actual content changes.
2. **Image Sitemaps**: Add image sitemaps for better image SEO.
3. **Video Sitemaps**: Add video sitemaps if videos are added to the site.
4. **Hreflang Tags**: Add hreflang tags for language/region targeting if the site becomes multilingual.
5. **Structured Data**: Implement structured data (JSON-LD) for rich snippets in search results.
