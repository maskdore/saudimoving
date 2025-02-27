import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import MainLayout from '@/components/layout/MainLayout';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { getAllAuthors, getPostsByAuthor } from '@/data/blog/utils';

export const metadata: Metadata = {
  title: 'كتّاب المدونة | Saudi Moving',
  description: 'تعرف على كتّاب مدونة Saudi Moving المتخصصين في مجال نقل العفش والأثاث',
  openGraph: {
    title: 'كتّاب المدونة | Saudi Moving',
    description: 'تعرف على كتّاب مدونة Saudi Moving المتخصصين في مجال نقل العفش والأثاث',
    type: 'website',
  },
};

export default function AuthorsPage() {
  // Get all authors
  const authors = getAllAuthors();
  
  // Get post count for each author
  const authorsWithPostCount = authors.map(author => ({
    ...author,
    postCount: getPostsByAuthor(author.id).length
  }));
  
  // Sort authors by post count (most posts first)
  const sortedAuthors = [...authorsWithPostCount].sort((a, b) => b.postCount - a.postCount);
  
  // Generate breadcrumb items
  const breadcrumbItems = [
    { name: 'الرئيسية', href: '/' },
    { name: 'المدونة', href: '/blog' },
    { name: 'الكتّاب', href: '/blog/authors', current: true },
  ];
  
  return (
    <MainLayout>
      <div className="container py-8">
        {/* Breadcrumbs */}
        <Breadcrumbs items={breadcrumbItems} />
        
        <div className="py-8">
          {/* Page Header */}
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold text-primary mb-4">كتّاب المدونة</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              تعرف على فريق الكتّاب المتخصصين في مدونة Saudi Moving، الذين يشاركون خبراتهم ومعرفتهم في مجال نقل العفش والأثاث
            </p>
          </div>
          
          {/* Authors Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedAuthors.map((author) => (
              <Link
                key={author.id}
                href={`/blog/author/${author.id}`}
                className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition group"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={author.image}
                    alt={author.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                    <div className="p-4 text-white">
                      <h2 className="text-xl font-bold">{author.name}</h2>
                      <p className="text-white/80">{author.title}</p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {author.expertise.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                    {author.expertise.length > 3 && (
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                        +{author.expertise.length - 3}
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600 mb-4 line-clamp-3">{author.bio}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-primary font-medium">
                      {author.postCount} {author.postCount === 1 ? 'مقال' : 'مقالات'}
                    </span>
                    <span className="text-primary group-hover:underline">عرض الملف الشخصي</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          {/* Join Our Team */}
          <div className="mt-16 bg-primary/5 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-primary mb-3">انضم إلى فريق الكتّاب</h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              هل أنت خبير في مجال نقل العفش أو التغليف أو التخزين؟ هل ترغب في مشاركة معرفتك وخبراتك مع الآخرين؟ انضم إلى فريق كتّاب مدونة Saudi Moving وساعد الآلاف من الأشخاص في تجربة نقل أفضل.
            </p>
            <Link
              href="/contact"
              className="btn btn-primary"
            >
              تواصل معنا
            </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
