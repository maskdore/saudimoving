import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import MainLayout from '@/components/layout/MainLayout';
import Breadcrumbs from '@/components/ui/Breadcrumbs';

export const metadata = {
  title: 'المدونة | Saudi Moving',
  description: 'مدونة Saudi Moving - مقالات ونصائح حول نقل العفش في المملكة العربية السعودية',
};

// Sample blog posts
const blogPosts = [
  {
    id: 1,
    title: 'أفضل طرق تغليف الأثاث للنقل',
    excerpt: 'تعرف على أفضل الطرق والمواد المستخدمة في تغليف الأثاث لحمايته أثناء النقل من الخدوش والكسور.',
    image: '/saudimoving_hero.jpg',
    date: '25 فبراير 2025',
    category: 'نصائح النقل',
    slug: 'best-furniture-packaging-methods',
  },
  {
    id: 2,
    title: 'دليل شامل لنقل العفش في الرياض',
    excerpt: 'كل ما تحتاج معرفته عن نقل العفش في مدينة الرياض، من اختيار الشركة المناسبة إلى تجهيز المنزل للانتقال.',
    image: '/saudimoving_hero.jpg',
    date: '20 فبراير 2025',
    category: 'أدلة المدن',
    slug: 'riyadh-moving-guide',
  },
  {
    id: 3,
    title: 'كيفية اختيار شركة نقل عفش موثوقة',
    excerpt: 'نصائح وإرشادات تساعدك في اختيار شركة نقل عفش موثوقة ومحترفة لضمان نقل آمن وسلس لأثاثك.',
    image: '/saudimoving_hero.jpg',
    date: '15 فبراير 2025',
    category: 'نصائح النقل',
    slug: 'choosing-reliable-moving-company',
  },
  {
    id: 4,
    title: 'قائمة المهام قبل الانتقال بأسبوع',
    excerpt: 'قائمة شاملة بالمهام التي يجب عليك القيام بها قبل الانتقال بأسبوع لضمان عملية انتقال سلسة وخالية من التوتر.',
    image: '/saudimoving_hero.jpg',
    date: '10 فبراير 2025',
    category: 'نصائح النقل',
    slug: 'one-week-before-moving-checklist',
  },
  {
    id: 5,
    title: 'أفضل شركات نقل العفش في جدة',
    excerpt: 'استعراض لأفضل شركات نقل العفش في مدينة جدة مع مقارنة بين خدماتها وأسعارها وتقييمات العملاء.',
    image: '/saudimoving_hero.jpg',
    date: '5 فبراير 2025',
    category: 'مراجعات الشركات',
    slug: 'best-moving-companies-in-jeddah',
  },
  {
    id: 6,
    title: 'كيفية نقل النباتات المنزلية بأمان',
    excerpt: 'نصائح وإرشادات لنقل النباتات المنزلية بأمان دون إلحاق الضرر بها أثناء عملية الانتقال.',
    image: '/saudimoving_hero.jpg',
    date: '1 فبراير 2025',
    category: 'نصائح النقل',
    slug: 'safely-moving-house-plants',
  },
];

// Blog categories
const categories = [
  { name: 'الكل', slug: 'all' },
  { name: 'نصائح النقل', slug: 'moving-tips' },
  { name: 'أدلة المدن', slug: 'city-guides' },
  { name: 'مراجعات الشركات', slug: 'company-reviews' },
  { name: 'قصص نجاح', slug: 'success-stories' },
];

export default function BlogPage() {
  const breadcrumbItems = [
    { name: 'الرئيسية', href: '/' },
    { name: 'المدونة', href: '/blog', current: true },
  ];
  
  return (
    <MainLayout>
      <div className="container py-8">
        <Breadcrumbs items={breadcrumbItems} />
        
        <div className="py-8">
          <h1 className="text-3xl font-bold text-primary mb-6">المدونة</h1>
          <p className="text-gray-600 mb-8">
            مقالات ونصائح حول نقل العفش في المملكة العربية السعودية
          </p>
          
          {/* Categories */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/blog/category/${category.slug}`}
                  className={`px-4 py-2 rounded-full ${
                    category.slug === 'all'
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
          
          {/* Featured Post */}
          <div className="mb-12">
            <div className="bg-white shadow-md rounded-lg overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/2 relative h-64 md:h-auto">
                  <Image
                    src={blogPosts[0].image}
                    alt={blogPosts[0].title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="md:w-1/2 p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <span>{blogPosts[0].date}</span>
                    <span className="mx-2">•</span>
                    <span>{blogPosts[0].category}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-primary mb-4">
                    {blogPosts[0].title}
                  </h2>
                  <p className="text-gray-600 mb-6">
                    {blogPosts[0].excerpt}
                  </p>
                  <Link
                    href={`/blog/${blogPosts[0].slug}`}
                    className="btn btn-primary"
                  >
                    اقرأ المزيد
                  </Link>
                </div>
              </div>
            </div>
          </div>
          
          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post) => (
              <div key={post.id} className="bg-white shadow-md rounded-lg overflow-hidden">
                <div className="relative h-48">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <span>{post.date}</span>
                    <span className="mx-2">•</span>
                    <span>{post.category}</span>
                  </div>
                  <h2 className="text-xl font-bold text-primary mb-2">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 mb-4">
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
          
          {/* Pagination */}
          <div className="mt-12 flex justify-center">
            <nav className="inline-flex rounded-md shadow">
              <a
                href="#"
                className="px-4 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
              >
                السابق
              </a>
              <a
                href="#"
                className="px-4 py-2 border-t border-b border-gray-300 bg-white text-sm font-medium text-primary"
              >
                1
              </a>
              <a
                href="#"
                className="px-4 py-2 border-t border-b border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
              >
                2
              </a>
              <a
                href="#"
                className="px-4 py-2 border-t border-b border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
              >
                3
              </a>
              <a
                href="#"
                className="px-4 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
              >
                التالي
              </a>
            </nav>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
