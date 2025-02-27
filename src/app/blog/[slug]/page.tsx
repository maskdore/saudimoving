import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import MainLayout from '@/components/layout/MainLayout';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
// Fix import paths
import { getPostBySlug, getRelatedPosts } from '@/data/blog/utils';
import { formatDate } from '@/lib/utils';
import { getPostContent } from '@/lib/markdown';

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
  
  // Get post content from markdown file
  const postContent = await getPostContent(params.slug);
  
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
        
        <article className="py-8">
          {/* Post Header */}
          <header className="mb-8">
            {/* Categories */}
            <div className="flex flex-wrap gap-2 mb-4">
              {post.categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/blog/category/${category.slug}`}
                  className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full hover:bg-primary/20 transition"
                >
                  {category.name}
                </Link>
              ))}
            </div>
            
            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              {post.title}
            </h1>
            
            {/* Meta */}
            <div className="flex items-center text-gray-600 mb-6">
              <div className="flex items-center">
                <div className="relative w-10 h-10 rounded-full overflow-hidden mr-3">
                  <Image
                    src={post.author.image}
                    alt={post.author.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <Link
                    href={`/blog/author/${post.author.id}`}
                    className="font-medium text-primary hover:underline"
                  >
                    {post.author.name}
                  </Link>
                  <div className="text-sm">
                    <time dateTime={post.date}>{formattedDate}</time>
                    <span className="mx-2">•</span>
                    <span>{post.readingTime} دقيقة قراءة</span>
                  </div>
                </div>
              </div>
            </div>
          </header>
          
          {/* Featured Image */}
          <div className="relative w-full h-[400px] md:h-[500px] rounded-lg overflow-hidden mb-8">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              className="object-cover"
            />
          </div>
          
          {/* Post Content */}
          <div className="prose prose-lg max-w-none">
            {/* Lead paragraph */}
            <p className="lead">{post.excerpt}</p>
            
            {/* Post content from markdown */}
            {postContent ? (
              <div dangerouslySetInnerHTML={{ __html: postContent.contentHtml }} />
            ) : (
              // Fallback content if markdown file doesn't exist
              <>
                <h2>مقدمة</h2>
                <p>
                  يعد نقل العفش من المهام التي قد تبدو بسيطة للوهلة الأولى، لكنها في الحقيقة تتطلب تخطيطاً دقيقاً وتنفيذاً محترفاً لضمان سلامة المقتنيات وتجنب الإجهاد الزائد. في هذا المقال، سنستعرض أهم النصائح والإرشادات التي تساعدك على تحقيق تجربة نقل ناجحة وخالية من المتاعب.
                </p>
                
                <h2>أهمية التخطيط المسبق</h2>
                <p>
                  يبدأ النقل الناجح بالتخطيط المسبق الجيد. من المهم البدء في التحضير قبل موعد النقل بفترة كافية، خاصة إذا كان لديك الكثير من المقتنيات. قم بإعداد قائمة بالمهام التي يجب إنجازها، وحدد جدولاً زمنياً لكل مهمة. هذا سيساعدك على تنظيم وقتك وتجنب الضغط في اللحظات الأخيرة.
                </p>
                
                <div className="bg-primary/5 p-6 rounded-lg my-8">
                  <h3 className="text-primary">نصيحة مهمة</h3>
                  <p className="mb-0">
                    عند اختيار شركة نقل، اسأل عن تجاربها السابقة في التعامل مع أنواع الأثاث المشابهة لأثاثك، خاصة إذا كان لديك قطع ثمينة أو هشة تتطلب عناية خاصة.
                  </p>
                </div>
                
                <h2>خاتمة</h2>
                <p>
                  نقل العفش قد يكون تجربة مرهقة، لكن مع التخطيط الجيد والاستعانة بالخبراء المناسبين، يمكن أن تصبح العملية أكثر سلاسة وأقل توتراً. اتبع النصائح المذكورة في هذا المقال، واستمتع بتجربة انتقال ناجحة إلى منزلك الجديد.
                </p>
              </>
            )}
            
            {/* Tags */}
            <div className="mt-8">
              <h3>الوسوم</h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/blog/tag/${encodeURIComponent(tag)}`}
                    className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </article>
        
        {/* Author Bio */}
        <div className="bg-gray-50 rounded-lg p-6 my-8">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <div className="relative w-24 h-24 rounded-full overflow-hidden shrink-0">
              <Image
                src={post.author.image}
                alt={post.author.name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary mb-2">{post.author.name}</h3>
              <p className="text-gray-600 mb-2">{post.author.title}</p>
              <p className="mb-4">{post.author.bio}</p>
              <div className="flex gap-3">
                {post.author.linkedin && (
                  <a
                    href={post.author.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                      <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z"></path>
                    </svg>
                  </a>
                )}
                {post.author.twitter && (
                  <a
                    href={post.author.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-600"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723 10.054 10.054 0 01-3.127 1.184 4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"></path>
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="my-12">
            <h2 className="text-2xl font-bold text-primary mb-6">مقالات ذات صلة</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <div key={relatedPost.id} className="bg-white shadow-md rounded-lg overflow-hidden">
                  <div className="relative h-48">
                    <Image
                      src={relatedPost.coverImage}
                      alt={relatedPost.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center text-sm text-gray-500 mb-2">
                      <span>{formatDate(relatedPost.date)}</span>
                      <span className="mx-2">•</span>
                      <span>{relatedPost.readingTime} دقيقة قراءة</span>
                    </div>
                    <h3 className="text-lg font-bold text-primary mb-2">
                      <Link href={`/blog/${relatedPost.slug}`} className="hover:underline">
                        {relatedPost.title}
                      </Link>
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                      {relatedPost.excerpt}
                    </p>
                    <Link
                      href={`/blog/${relatedPost.slug}`}
                      className="text-primary hover:underline font-medium text-sm"
                    >
                      اقرأ المزيد
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
        
        {/* Back to Blog */}
        <div className="text-center mt-12">
          <Link
            href="/blog"
            className="btn btn-primary"
          >
            العودة إلى المدونة
          </Link>
        </div>
      </div>
    </MainLayout>
  );
}
