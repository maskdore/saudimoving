import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import MainLayout from '@/components/layout/MainLayout';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { getAuthorBySlug, getPostsByAuthor, getAllAuthors } from '@/data/blog/utils';
import { formatDate } from '@/lib/utils';

// Generate metadata for the page
export async function generateMetadata({ params }: { params: { author: string } }): Promise<Metadata> {
  const author = getAuthorBySlug(params.author);
  
  if (!author) {
    return {
      title: 'الكاتب غير موجود',
      description: 'الكاتب الذي تبحث عنه غير موجود.',
    };
  }
  
  return {
    title: `${author.name} | مدونة Saudi Moving`,
    description: author.bio,
    openGraph: {
      title: `${author.name} | مدونة Saudi Moving`,
      description: author.bio,
      type: 'profile',
      images: [
        {
          url: author.image,
          width: 400,
          height: 400,
          alt: author.name,
        },
      ],
    },
  };
}

// Generate static params for all authors
export async function generateStaticParams() {
  const authors = getAllAuthors();
  
  return authors.map((author) => ({
    author: author.id,
  }));
}

// Define the Author component
export default function AuthorPage({ params }: { params: { author: string } }) {
  const author = getAuthorBySlug(params.author);
  
  if (!author) {
    notFound();
  }
  
  const posts = getPostsByAuthor(author.id);
  
  // Generate breadcrumb items
  const breadcrumbItems = [
    { name: 'الرئيسية', href: '/' },
    { name: 'المدونة', href: '/blog' },
    { name: author.name, href: `/blog/author/${author.id}`, current: true },
  ];
  
  return (
    <MainLayout>
      <div className="container py-8">
        {/* Breadcrumbs */}
        <Breadcrumbs items={breadcrumbItems} />
        
        <div className="py-8">
          {/* Author Header */}
          <div className="bg-white shadow-md rounded-lg p-8 mb-12">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
              <div className="relative w-32 h-32 rounded-full overflow-hidden shrink-0">
                <Image
                  src={author.image}
                  alt={author.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-primary mb-2">{author.name}</h1>
                <p className="text-gray-600 mb-4">{author.title}</p>
                <div className="mb-6">
                  <p className="text-gray-700">{author.bio}</p>
                </div>
                <div className="flex flex-wrap gap-3 mb-4">
                  {author.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  {author.linkedin && (
                    <a
                      href={author.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800"
                      aria-label={`LinkedIn profile of ${author.name}`}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                        <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z"></path>
                      </svg>
                    </a>
                  )}
                  {author.twitter && (
                    <a
                      href={author.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-600"
                      aria-label={`Twitter profile of ${author.name}`}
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
          
          {/* Author's Posts */}
          <div>
            <h2 className="text-2xl font-bold text-primary mb-6">مقالات {author.name}</h2>
            
            {posts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post) => (
                  <div key={post.id} className="bg-white shadow-md rounded-lg overflow-hidden">
                    <div className="relative h-48">
                      <Image
                        src={post.coverImage}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex flex-wrap gap-2 mb-2">
                        {post.categories.slice(0, 2).map((category) => (
                          <Link
                            key={category.id}
                            href={`/blog/category/${category.slug}`}
                            className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full hover:bg-primary/20 transition"
                          >
                            {category.name}
                          </Link>
                        ))}
                      </div>
                      <div className="flex items-center text-sm text-gray-500 mb-2">
                        <span>{formatDate(post.date)}</span>
                        <span className="mx-2">•</span>
                        <span>{post.readingTime} دقيقة قراءة</span>
                      </div>
                      <h3 className="text-xl font-bold text-primary mb-2">
                        <Link href={`/blog/${post.slug}`} className="hover:underline">
                          {post.title}
                        </Link>
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-primary hover:underline font-medium"
                      >
                        اقرأ المزيد
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <h3 className="text-xl font-bold text-gray-700 mb-4">لا توجد مقالات لهذا الكاتب حالياً</h3>
                <p className="text-gray-600 mb-6">يرجى العودة لاحقاً، سيتم إضافة مقالات جديدة قريباً.</p>
                <Link href="/blog" className="btn btn-primary">
                  العودة إلى المدونة
                </Link>
              </div>
            )}
          </div>
          
          {/* Other Authors */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-primary mb-6">كتّاب آخرون</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {getAllAuthors()
                .filter((a) => a.id !== author.id)
                .map((a) => (
                  <Link
                    key={a.id}
                    href={`/blog/author/${a.id}`}
                    className="bg-white shadow-sm rounded-lg p-4 hover:shadow-md transition flex flex-col items-center text-center"
                  >
                    <div className="relative w-20 h-20 rounded-full overflow-hidden mb-3">
                      <Image
                        src={a.image}
                        alt={a.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <h3 className="text-lg font-bold text-primary mb-1">{a.name}</h3>
                    <p className="text-gray-600 text-sm mb-2">{a.title}</p>
                    <p className="text-gray-600 text-xs line-clamp-2">{a.bio}</p>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
