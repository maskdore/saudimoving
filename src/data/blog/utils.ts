import authors, { Author } from './authors';
import categories, { Category } from './categories';
import posts, { Post, PostWithRelations } from './posts';

/**
 * Get all blog posts with author and category relations
 */
export function getAllPosts(): PostWithRelations[] {
  return posts.map(post => ({
    ...post,
    author: getAuthorById(post.authorId) as Author,
    categories: post.categoryIds.map(id => getCategoryById(id)).filter(Boolean) as Category[]
  })).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

/**
 * Get featured blog posts
 */
export function getFeaturedPosts(): PostWithRelations[] {
  return getAllPosts().filter(post => post.featured);
}

/**
 * Get a single post by slug with author and category relations
 */
export function getPostBySlug(slug: string): PostWithRelations | null {
  const post = posts.find(p => p.slug === slug);
  if (!post) return null;
  
  return {
    ...post,
    author: getAuthorById(post.authorId) as Author,
    categories: post.categoryIds.map(id => getCategoryById(id)).filter(Boolean) as Category[]
  };
}

/**
 * Get related posts for a given post
 */
export function getRelatedPosts(postId: string): PostWithRelations[] {
  const post = posts.find(p => p.id === postId);
  if (!post || !post.relatedPosts) return [];
  
  return post.relatedPosts
    .map(id => posts.find(p => p.id === id))
    .filter(Boolean)
    .map(post => ({
      ...post as Post,
      author: getAuthorById((post as Post).authorId) as Author,
      categories: (post as Post).categoryIds.map(id => getCategoryById(id)).filter(Boolean) as Category[]
    }));
}

/**
 * Get posts by category
 */
export function getPostsByCategory(categoryId: string): PostWithRelations[] {
  return getAllPosts().filter(post => post.categoryIds.includes(categoryId));
}

/**
 * Get posts by author
 */
export function getPostsByAuthor(authorId: string): PostWithRelations[] {
  return getAllPosts().filter(post => post.authorId === authorId);
}

/**
 * Get posts by tag
 */
export function getPostsByTag(tag: string): PostWithRelations[] {
  return getAllPosts().filter(post => post.tags.includes(tag));
}

/**
 * Get all authors
 */
export function getAllAuthors(): Author[] {
  return authors;
}

/**
 * Get author by ID
 */
export function getAuthorById(id: string): Author | null {
  return authors.find(author => author.id === id) || null;
}

/**
 * Get author by slug (same as ID in our case)
 */
export function getAuthorBySlug(slug: string): Author | null {
  return getAuthorById(slug);
}

/**
 * Get all categories
 */
export function getAllCategories(): Category[] {
  return categories;
}

/**
 * Get category by ID
 */
export function getCategoryById(id: string): Category | null {
  return categories.find(category => category.id === id) || null;
}

/**
 * Get category by slug
 */
export function getCategoryBySlug(slug: string): Category | null {
  return categories.find(category => category.slug === slug) || null;
}

/**
 * Get all unique tags from posts
 */
export function getAllTags(): string[] {
  const tagsSet = new Set<string>();
  posts.forEach(post => {
    post.tags.forEach(tag => tagsSet.add(tag));
  });
  return Array.from(tagsSet).sort();
}

/**
 * Search posts by query
 */
export function searchPosts(query: string): PostWithRelations[] {
  const searchTerms = query.toLowerCase().split(' ').filter(Boolean);
  if (searchTerms.length === 0) return [];
  
  return getAllPosts().filter(post => {
    const searchableText = [
      post.title,
      post.excerpt,
      post.content,
      post.author.name,
      ...post.categories.map(c => c.name),
      ...post.tags
    ].join(' ').toLowerCase();
    
    return searchTerms.some(term => searchableText.includes(term));
  });
}

/**
 * Paginate posts
 */
export function paginatePosts(posts: PostWithRelations[], page: number = 1, pageSize: number = 10): {
  posts: PostWithRelations[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalPosts: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  }
} {
  const totalPosts = posts.length;
  const totalPages = Math.ceil(totalPosts / pageSize);
  const currentPage = Math.max(1, Math.min(page, totalPages));
  
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedPosts = posts.slice(startIndex, endIndex);
  
  return {
    posts: paginatedPosts,
    pagination: {
      currentPage,
      totalPages,
      totalPosts,
      hasNextPage: currentPage < totalPages,
      hasPrevPage: currentPage > 1
    }
  };
}
