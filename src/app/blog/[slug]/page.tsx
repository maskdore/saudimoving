import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import MainLayout from '@/components/layout/MainLayout';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { getPostBySlug, getRelatedPosts, getAllPosts } from '@/data/blog/utils';
import { formatDate } from '@/lib/utils';
import { getEnhancedPostContent } from '@/lib/enhanced-markdown';
import EnhancedBlogPost from './EnhancedBlogPost';

// Generate static params for all blog posts
export async function generateStaticParams() {
  const posts = getAllPosts();
  
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

// Generate metadata for the page
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  
  if (!post) {
    return {
      title: 'المقال غير موجود',
      description: 'المقال الذي تبحث عنه غير موجود.',
    };
  }
  
  return {
    title: `${post.title} | Saudi Moving`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.lastModified,
      authors: [post.author.linkedin || `https://saudimoving.com/blog/author/${post.author.id}`],
      tags: post.tags,
      images: [
        {
          url: post.coverImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  };
}

// Define the Post component
export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  
  if (!post) {
    notFound();
  }
  
  // Get enhanced post content from markdown file
  const postContent = await getEnhancedPostContent(params.slug);
  
  const relatedPosts = getRelatedPosts(post.id);
  
  // Format the date
  const formattedDate = formatDate(post.date);
  
  // Generate breadcrumb items
  const breadcrumbItems = [
    { name: 'الرئيسية', href: '/' },
    { name: 'المدونة', href: '/blog' },
    { name: post.title, href: `/blog/${post.slug}`, current: true },
  ];
  
  // Generate structured data for SEO
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage,
    datePublished: post.date,
    dateModified: post.lastModified || post.date,
    author: {
      '@type': 'Person',
      name: post.author.name,
      url: post.author.linkedin || `https://saudimoving.com/blog/author/${post.author.id}`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Saudi Moving',
      logo: {
        '@type': 'ImageObject',
        url: 'https://saudimoving.com/saudimoving_logo.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://saudimoving.com/blog/${post.slug}`,
    },
  };
  
  return (
    <MainLayout>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      
      <div className="container py-8">
        {/* Breadcrumbs */}
        <Breadcrumbs items={breadcrumbItems} />
        
        {/* Enhanced Blog Post Component */}
        <EnhancedBlogPost
          post={post}
          contentHtml={postContent?.contentHtml || ''}
          formattedDate={formattedDate}
          relatedPosts={relatedPosts}
        />
      </div>
    </MainLayout>
  );
}
