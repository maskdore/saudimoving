import { MetadataRoute } from 'next';
import posts from '@/data/blog/posts';
import categories from '@/data/blog/categories';
import authors from '@/data/blog/authors';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://saudimoving.com'; // Replace with your actual domain

  // Generate blog post routes
  const blogPostRoutes = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.lastModified ? new Date(post.lastModified) : new Date(post.date),
    changeFrequency: 'monthly' as const,
    priority: post.featured ? 0.8 : 0.7,
  }));

  // Generate blog category routes
  const blogCategoryRoutes = categories.map((category) => ({
    url: `${baseUrl}/blog/category/${category.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  // Generate blog author routes
  const blogAuthorRoutes = authors.map((author) => ({
    url: `${baseUrl}/blog/author/${author.id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  // Combine all blog-related routes
  return [
    ...blogPostRoutes,
    ...blogCategoryRoutes,
    ...blogAuthorRoutes
  ];
}
