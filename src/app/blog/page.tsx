import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import MainLayout from '@/components/layout/MainLayout';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { 
  getAllPosts, 
  getFeaturedPosts, 
  getAllCategories, 
  getAllAuthors,
  paginatePosts
} from '@/data/blog/utils';
import { formatDate } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'المدونة | Saudi Moving',
  description: 'مدونة Saudi Moving - مقالات ونصائح حول نقل العفش في المملكة العربية السعودية',
  openGraph: {
    title: 'المدونة | Saudi Moving',
    description: 'مقالات ونصائح حول نقل العفش في المملكة العربية السعودية',
    type: 'website',
  },
};

export default function BlogPage({ 
  searchParams 
}: { 
  searchParams?: { page?: string } 
}) {
  // Get current page from query params
  const currentPage = searchParams?.page ? parseInt(searchParams.page) : 1;
  
  // Get all posts and featured posts
  const allPosts = getAllPosts();
  const featuredPosts = getFeaturedPosts();
  
  // Paginate posts (excluding featured posts to avoid duplication)
  const nonFeaturedPosts = allPosts.filter(post => !post.featured);
  const { posts: paginatedPosts, pagination } = paginatePosts(nonFeaturedPosts, currentPage, 9);
  
  // Get all categories
  const categories = getAllCategories();
  
  // Get popular authors (those with most posts)
  const authors = getAllAuthors();
  const authorPostCounts = authors.map(author => ({
    ...author,
    postCount: allPosts.filter(post => post.authorId === author.id).length
  }));
  const popularAuthors = [...authorPostCounts]
    .sort((a, b) => b.postCount - a.postCount)
    .slice(0, 4);
  
  // Generate breadcrumb items
  const breadcrumbItems = [
    { name: 'الرئيسية', href: '/' },
    { name: 'المدونة', href: '/blog', current: true },
  ];
  
  return (
    <MainLayout>
      <div className="container py-8">
        {/* Breadcrumbs */}
        <Breadcrumbs items={breadcrumbItems} />
        
        <div className="py-8">
          {/* Blog Header */}
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold text-primary mb-4">مدونة Saudi Moving</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              مقالات ونصائح حول نقل العفش في المملكة العربية السعودية، من خبراء متخصصين في مجال النقل والتغليف والتخزين
            </p>
          </div>
          
          {/* Categories */}
          <div className="mb-12">
            <div className="flex flex-wrap justify-center gap-2">
              <Link
                href="/blog"
                className="px-4 py-2 rounded-full bg-primary text-white"
              >
                الكل
              </Link>
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/blog/category/${category.slug}`}
                  className="px-4 py-2 rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
          
          {/* Featured Posts */}
          {featuredPosts.length > 0 && (
            <div className="mb-16">
              <h2 className="text-2xl font-bold text-primary mb-8 flex items-center">
                <span className="inline-block w-3 h-8 bg-primary ml-2"></span>
                مقالات مميزة
              </h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Main Featured Post */}
                <div className="bg-white shadow-md rounded-lg overflow-hidden lg:row-span-2">
                  <div className="relative h-64 lg:h-80">
                    <Image
                      src={featuredPosts[0].coverImage}
                      alt={featuredPosts[0].title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                      priority
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {featuredPosts[0].categories.map((category) => (
                        <Link
                          key={category.id}
                          href={`/blog/category/${category.slug}`}
                          className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full hover:bg-primary/20 transition"
                        >
                          {category.name}
                        </Link>
                      ))}
                    </div>
                    <h3 className="text-2xl font-bold text-primary mb-3">
                      <Link href={`/blog/${featuredPosts[0].slug}`} className="hover:underline">
                        {featuredPosts[0].title}
                      </Link>
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {featuredPosts[0].excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="relative w-10 h-10 rounded-full overflow-hidden ml-3">
                          <Image
                            src={featuredPosts[0].author.image}
                            alt={featuredPosts[0].author.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <Link
                            href={`/blog/author/${featuredPosts[0].author.id}`}
                            className="font-medium text-primary hover:underline"
                          >
                            {featuredPosts[0].author.name}
                          </Link>
                          <div className="text-sm text-gray-500">
                            <time dateTime={featuredPosts[0].date}>
                              {formatDate(featuredPosts[0].date)}
                            </time>
                            <span className="mx-2">•</span>
                            <span>{featuredPosts[0].readingTime} دقيقة قراءة</span>
                          </div>
                        </div>
                      </div>
                      <Link
                        href={`/blog/${featuredPosts[0].slug}`}
                        className="btn btn-primary"
                      >
                        اقرأ المزيد
                      </Link>
                    </div>
                  </div>
                </div>
                
                {/* Secondary Featured Posts */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-8">
                  {featuredPosts.slice(1, 3).map((post) => (
                    <div key={post.id} className="bg-white shadow-md rounded-lg overflow-hidden flex flex-col md:flex-row lg:flex-col">
                      <div className="md:w-2/5 lg:w-full relative h-48">
                        <Image
                          src={post.coverImage}
                          alt={post.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover"
                        />
                      </div>
                      <div className="md:w-3/5 lg:w-full p-4">
                        <div className="flex flex-wrap gap-2 mb-2">
                          {post.categories.slice(0, 1).map((category) => (
                            <Link
                              key={category.id}
                              href={`/blog/category/${category.slug}`}
                              className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full hover:bg-primary/20 transition"
                            >
                              {category.name}
                            </Link>
                          ))}
                        </div>
                        <h3 className="text-lg font-bold text-primary mb-2">
                          <Link href={`/blog/${post.slug}`} className="hover:underline">
                            {post.title}
                          </Link>
                        </h3>
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="text-xs text-gray-500">
                            <time dateTime={post.date}>
                              {formatDate(post.date)}
                            </time>
                            <span className="mx-1">•</span>
                            <span>{post.readingTime} دقيقة</span>
                          </div>
                          <Link
                            href={`/blog/${post.slug}`}
                            className="text-primary hover:underline text-sm font-medium"
                          >
                            اقرأ المزيد
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          {/* Latest Posts */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-primary mb-8 flex items-center">
              <span className="inline-block w-3 h-8 bg-primary ml-2"></span>
              أحدث المقالات
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {paginatedPosts.map((post) => (
                <div key={post.id} className="bg-white shadow-md rounded-lg overflow-hidden">
                  <div className="relative h-48">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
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
                      <time dateTime={post.date}>
                        {formatDate(post.date)}
                      </time>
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
                    <div className="flex items-center justify-between">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-primary hover:underline font-medium"
                      >
                        اقرأ المزيد
                      </Link>
                      <Link
                        href={`/blog/author/${post.author.id}`}
                        className="flex items-center text-sm text-gray-600 hover:text-primary"
                      >
                        <div className="relative w-6 h-6 rounded-full overflow-hidden ml-2">
                          <Image
                            src={post.author.image}
                            alt={post.author.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <span>{post.author.name}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="mt-12 flex justify-center">
                <nav className="inline-flex rounded-md shadow">
                  {pagination.hasPrevPage && (
                    <Link
                      href={`/blog?page=${pagination.currentPage - 1}`}
                      className="px-4 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
                    >
                      السابق
                    </Link>
                  )}
                  
                  {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((page) => (
                    <Link
                      key={page}
                      href={`/blog?page=${page}`}
                      className={`px-4 py-2 border-t border-b border-gray-300 bg-white text-sm font-medium ${
                        page === pagination.currentPage
                          ? 'text-primary'
                          : 'text-gray-500 hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </Link>
                  ))}
                  
                  {pagination.hasNextPage && (
                    <Link
                      href={`/blog?page=${pagination.currentPage + 1}`}
                      className="px-4 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
                    >
                      التالي
                    </Link>
                  )}
                </nav>
              </div>
            )}
          </div>
          
          {/* Popular Categories and Authors */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Popular Categories */}
            <div className="bg-white shadow-md rounded-lg p-6">
              <h2 className="text-xl font-bold text-primary mb-6">أقسام المدونة</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    href={`/blog/category/${category.slug}`}
                    className="flex items-center p-3 rounded-lg hover:bg-gray-50 transition"
                  >
                    <div className="ml-3 w-10 h-10 flex items-center justify-center bg-primary/10 text-primary rounded-full">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9.776c.112-.017.227-.026.344-.026h15.812c.117 0 .232.009.344.026m-16.5 0a2.25 2.25 0 0 0-1.883 2.542l.857 6a2.25 2.25 0 0 0 2.227 1.932H19.05a2.25 2.25 0 0 0 2.227-1.932l.857-6a2.25 2.25 0 0 0-1.883-2.542m-16.5 0V6A2.25 2.25 0 0 1 6 3.75h3.879a1.5 1.5 0 0 1 1.06.44l2.122 2.12a1.5 1.5 0 0 0 1.06.44H18A2.25 2.25 0 0 1 20.25 9v.776" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-medium text-primary">{category.name}</h3>
                      <p className="text-xs text-gray-500 line-clamp-1">{category.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
            
            {/* Popular Authors */}
            <div className="bg-white shadow-md rounded-lg p-6">
              <h2 className="text-xl font-bold text-primary mb-6">كتّاب المدونة</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {popularAuthors.map((author) => (
                  <Link
                    key={author.id}
                    href={`/blog/author/${author.id}`}
                    className="flex items-center"
                  >
                    <div className="relative w-12 h-12 rounded-full overflow-hidden ml-3">
                      <Image
                        src={author.image}
                        alt={author.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-medium text-primary">{author.name}</h3>
                      <p className="text-xs text-gray-500">{author.title}</p>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="mt-6 text-center">
                <Link
                  href="/blog/authors"
                  className="text-primary hover:underline font-medium"
                >
                  عرض جميع الكتّاب
                </Link>
              </div>
            </div>
          </div>
          
          {/* Newsletter Subscription */}
          <div className="bg-primary/5 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-primary mb-3">اشترك في النشرة البريدية</h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              احصل على أحدث المقالات والنصائح حول نقل العفش والتغليف والتخزين مباشرة إلى بريدك الإلكتروني.
            </p>
            <form className="max-w-md mx-auto flex">
              <input
                type="email"
                placeholder="البريد الإلكتروني"
                className="flex-1 px-4 py-2 rounded-r-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
              <button
                type="submit"
                className="px-6 py-2 bg-primary text-white rounded-l-md hover:bg-primary-dark transition"
              >
                اشتراك
              </button>
            </form>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
