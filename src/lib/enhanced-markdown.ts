import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeExternalLinks from 'rehype-external-links';
import rehypeHighlight from 'rehype-highlight';

const postsDirectory = path.join(process.cwd(), 'src/data/blog/content');

/**
 * Get all blog post slugs
 */
export function getAllPostSlugs() {
  const fileNames = fs.readdirSync(postsDirectory);
  return fileNames.map(fileName => {
    return {
      params: {
        slug: fileName.replace(/\.md$/, '')
      }
    };
  });
}

/**
 * Get blog post content by slug with enhanced processing
 */
export async function getEnhancedPostContent(slug: string) {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  
  // Check if file exists
  if (!fs.existsSync(fullPath)) {
    return null;
  }
  
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  
  // Use gray-matter to parse the post metadata section
  const matterResult = matter(fileContents);
  
  // Use remark with additional plugins to convert markdown into HTML string
  const processedContent = await remark()
    .use(remarkGfm) // GitHub Flavored Markdown (tables, strikethrough, etc.)
    .use(html)
    .use(() => (tree) => {
      // Process the tree to add IDs to headings for TOC
      return tree;
    })
    .process(matterResult.content);
  
  let contentHtml = processedContent.toString();
  
  // Add custom classes to elements
  contentHtml = contentHtml
    // Style tables
    .replace(/<table>/g, '<table class="w-full border-collapse my-6 rounded-lg overflow-hidden shadow-sm">')
    .replace(/<thead>/g, '<thead class="bg-primary text-white">')
    .replace(/<th>/g, '<th class="px-6 py-3 text-right">')
    .replace(/<tbody>/g, '<tbody class="bg-white">')
    .replace(/<tr>/g, '<tr class="border-b border-gray-200 hover:bg-gray-50 transition-colors">')
    .replace(/<td>/g, '<td class="px-6 py-4">')
    
    // Style blockquotes
    .replace(/<blockquote>/g, '<blockquote class="border-r-4 border-primary pr-4 py-2 my-6 bg-primary/5 rounded-lg p-4">')
    
    // Style code blocks
    .replace(/<pre>/g, '<pre class="rounded-lg my-6 overflow-x-auto">')
    .replace(/<code>/g, '<code class="text-sm">')
    
    // Style lists
    .replace(/<ul>/g, '<ul class="list-disc list-inside my-4 space-y-2">')
    .replace(/<ol>/g, '<ol class="list-decimal list-inside my-4 space-y-2">')
    
    // Add animation classes to headings
    .replace(/<h2 id="([^"]+)">/g, '<h2 id="$1" class="scroll-mt-24 group flex items-center">')
    .replace(/<h3 id="([^"]+)">/g, '<h3 id="$1" class="scroll-mt-24 group flex items-center">')
    .replace(/<h4 id="([^"]+)">/g, '<h4 id="$1" class="scroll-mt-24 group flex items-center">');
  
  // Add anchor links to headings
  contentHtml = contentHtml.replace(
    /<h([2-6]) id="([^"]+)" class="([^"]+)">(.*?)<\/h\1>/g,
    (_, level, id, className, content) => {
      return `
        <h${level} id="${id}" class="${className}">
          ${content}
          <a href="#${id}" class="ml-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-primary" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clip-rule="evenodd" />
            </svg>
          </a>
        </h${level}>
      `;
    }
  );
  
  // Combine the data with the slug and contentHtml
  return {
    slug,
    contentHtml,
    ...matterResult.data
  };
}

/**
 * Get all blog posts with enhanced content
 */
export async function getAllPostsWithEnhancedContent() {
  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = await Promise.all(
    fileNames.map(async fileName => {
      // Remove ".md" from file name to get slug
      const slug = fileName.replace(/\.md$/, '');
      
      // Get enhanced post content
      const postData = await getEnhancedPostContent(slug);
      
      return postData;
    })
  );
  
  // Filter out null values and sort posts by date
  return allPostsData
    .filter(Boolean)
    .sort((a: any, b: any) => {
      if (a.date < b.date) {
        return 1;
      } else {
        return -1;
      }
    });
}

/**
 * Calculate reading time for a post
 */
export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  const time = Math.ceil(words / wordsPerMinute);
  return time < 1 ? 1 : time;
}
