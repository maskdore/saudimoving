import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import MainLayout from '@/components/layout/MainLayout';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { getCategoryBySlug, getPostsByCategory, getAllCategories } from '@/data/blog/utils';
import { formatDate } from '@/lib/utils';

// Generate metadata for the page
export async function generateMetadata({ params }: { params: { category: string } }): Promise<Metadata> {
  const category = getCategoryBySlug(params.category);
  
  if (!category) {
    return {
      title: 'القسم غير موجود',
      description: 'القسم الذي تبحث عنه غير موجود.',
    };
  }
  
  return {
    title: `${category.name} | مدونة Saudi Moving`,
    description: category.description,
    openGraph: {
      title: `${category.name} | مدونة Saudi Moving`,
      description: category.description,
      type: 'website',
      images: category.image ? [
        {
          url: category.image,
          width: 1200,
          height: 630,
          alt: category.name,
        },
      ] : undefined,
    },
  };
}

// Generate static params for all categories
export async function generateStaticParams() {
  const categories = getAllCategories();
  
  return categories.map((category) => ({
    category: category.slug,
  }));
}

// Define the Category component
export default function CategoryPage({ params }: { params: { category: string } }) {
  const category = getCategoryBySlug(params.category);
  
  if (!category) {
    notFound();
  }
  
  const posts = getPostsByCategory(category.id);
  
  // Generate breadcrumb items
  const breadcrumbItems = [
    { name: 'الرئيسية', href: '/' },
    { name: 'المدونة', href: '/blog' },
    { name: category.name, href: `/blog/category/${category.slug}`, current: true },
  ];
  
  return (
    <MainLayout>
      <div className="container py-8">
        {/* Breadcrumbs */}
        <Breadcrumbs items={breadcrumbItems} />
        
        <div className="py-8">
          {/* Category Header */}
          <div className="mb-12">
            {category.image && (
              <div className="relative w-full h-[300px] rounded-lg overflow-hidden mb-6">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                  <div className="p-6 text-white">
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">{category.name}</h1>
                    <p className="text-white/80 max-w-2xl">{category.description}</p>
                  </div>
                </div>
              </div>
            )}
            
            {!category.image && (
              <div className="mb-6">
                <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2">{category.name}</h1>
                <p className="text-gray-600 max-w-2xl">{category.description}</p>
              </div>
            )}
          </div>
          
          {/* Posts Grid */}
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
                    <div className="flex items-center text-sm text-gray-500 mb-2">
                      <span>{formatDate(post.date)}</span>
                      <span className="mx-2">•</span>
                      <span>{post.readingTime} دقيقة قراءة</span>
                    </div>
                    <h2 className="text-xl font-bold text-primary mb-2">
                      <Link href={`/blog/${post.slug}`} className="hover:underline">
                        {post.title}
                      </Link>
                    </h2>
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
                        <div className="relative w-6 h-6 rounded-full overflow-hidden mr-2">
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
          ) : (
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold text-gray-700 mb-4">لا توجد مقالات في هذا القسم حالياً</h2>
              <p className="text-gray-600 mb-6">يرجى العودة لاحقاً، سيتم إضافة مقالات جديدة قريباً.</p>
              <Link href="/blog" className="btn btn-primary">
                العودة إلى المدونة
              </Link>
            </div>
          )}
          
          {/* Other Categories */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-primary mb-6">أقسام أخرى</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {getAllCategories()
                .filter((cat) => cat.id !== category.id)
                .map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/blog/category/${cat.slug}`}
                    className="bg-white shadow-sm rounded-lg p-4 hover:shadow-md transition"
                  >
                    <h3 className="text-lg font-bold text-primary mb-2">{cat.name}</h3>
                    <p className="text-gray-600 text-sm line-clamp-2">{cat.description}</p>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
