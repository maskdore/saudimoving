import { MetadataRoute } from 'next';
import { getMockCities, getMockServices } from '@/lib/mock-data';
import posts from '@/data/blog/posts';
import categories from '@/data/blog/categories';
import authors from '@/data/blog/authors';

/**
 * صفحة Sitemap موحدة تحتوي على جميع روابط الموقع
 * تجمع هذه الصفحة كل روابط المدن والخدمات والمدونة والصفحات الثابتة
 * تم تحسين هذا الملف لأداء أفضل مع محركات البحث
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://saudimoving.com'; // استبدل بعنوان موقعك الفعلي
  const currentDate = new Date();
  
  // للصفحات المتغيرة بانتظام (مثل المدونة)، نستخدم تاريخ التعديل الفعلي
  const dynamicDate = new Date();
  dynamicDate.setDate(dynamicDate.getDate() - 3); // آخر تحديث منذ 3 أيام مثلاً
  
  // تقليل وقت المعالجة من خلال الحساب المسبق للقيم المتكررة
  const weeklyChangeFreq = 'weekly' as const;
  const monthlyChangeFreq = 'monthly' as const;
  const yearlyChangeFreq = 'yearly' as const;
  const dailyChangeFreq = 'daily' as const;

  // الصفحات الثابتة
  const staticRoutes = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: dailyChangeFreq,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: currentDate,
      changeFrequency: monthlyChangeFreq,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: currentDate,
      changeFrequency: weeklyChangeFreq,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/cities`,
      lastModified: currentDate,
      changeFrequency: weeklyChangeFreq,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/calculator`,
      lastModified: currentDate,
      changeFrequency: monthlyChangeFreq,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/add-company`,
      lastModified: currentDate,
      changeFrequency: monthlyChangeFreq,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: currentDate,
      changeFrequency: weeklyChangeFreq,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/authors`,
      lastModified: currentDate,
      changeFrequency: monthlyChangeFreq,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: monthlyChangeFreq,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: currentDate,
      changeFrequency: monthlyChangeFreq,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: currentDate,
      changeFrequency: yearlyChangeFreq,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: currentDate,
      changeFrequency: yearlyChangeFreq,
      priority: 0.5,
    },
  ];

  // الحصول على جميع المدن والخدمات من البيانات المحاكاة
  const cities = getMockCities();
  const services = getMockServices();
  
  console.log(`جاري إنشاء sitemap موحد: ${cities.length} مدينة و ${services.length} خدمة`);

  // توليد روابط المدن - منح المدن الرئيسية أولوية أعلى
  const cityRoutes = cities.map((city) => ({
    url: `${baseUrl}/${city.englishSlug}`,
    lastModified: currentDate,
    changeFrequency: weeklyChangeFreq,
    // منح المدن الكبرى أولوية أعلى
    priority: ['riyadh', 'jeddah', 'makkah', 'dammam', 'khobar'].includes(city.englishSlug) ? 0.85 : 0.8,
  }));

  // توليد روابط المدن-الخدمات (20,016 رابط)
  // تحسين الأداء عن طريق تقليل عدد الكائنات المنشأة
  const cityServiceRoutes = [];
  
  // تخفيف الحمل على الذاكرة من خلال العمل مع مجموعات من المدن-الخدمات
  const batchSize = 1000; // معالجة 1000 مدينة-خدمة في وقت واحد
  const batches = Math.ceil((cities.length * services.length) / batchSize);
  
  let cityIndex = 0;
  let serviceIndex = 0;
  
  for (let batch = 0; batch < batches; batch++) {
    const batchRoutes = [];
    const startTime = Date.now();
    
    for (let i = 0; i < batchSize; i++) {
      if (cityIndex >= cities.length) {
        cityIndex = 0;
        serviceIndex++;
      }
      
      if (serviceIndex >= services.length) {
        break;
      }
      
      const city = cities[cityIndex];
      const service = services[serviceIndex];
      
      // منح تركيبات المدن الكبرى والخدمات الشائعة أولوية أعلى
      const isPopularCity = ['riyadh', 'jeddah', 'makkah', 'dammam', 'khobar'].includes(city.englishSlug);
      const isPopularService = ['furniture-moving', 'house-moving', 'office-moving'].includes(service.englishSlug);
      
      batchRoutes.push({
        url: `${baseUrl}/${city.englishSlug}/${service.englishSlug}`,
        lastModified: currentDate,
        changeFrequency: weeklyChangeFreq,
        priority: isPopularCity && isPopularService ? 0.75 : 0.7,
      });
      
      cityIndex++;
    }
    
    cityServiceRoutes.push(...batchRoutes);
    console.log(`تمت معالجة المجموعة ${batch + 1}/${batches} في ${Date.now() - startTime}ms`);
  }

  // توليد روابط المدونة
  const blogPostRoutes = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.lastModified ? new Date(post.lastModified) : new Date(post.date),
    changeFrequency: monthlyChangeFreq,
    priority: post.featured ? 0.8 : 0.7,
  }));

  // توليد روابط فئات المدونة
  const blogCategoryRoutes = categories.map((category) => ({
    url: `${baseUrl}/blog/category/${category.slug}`,
    lastModified: dynamicDate, // استخدام تاريخ ديناميكي لفئات المدونة
    changeFrequency: weeklyChangeFreq,
    priority: 0.7,
  }));

  // توليد روابط كتاب المدونة
  const blogAuthorRoutes = authors.map((author) => ({
    url: `${baseUrl}/blog/author/${author.id}`,
    lastModified: dynamicDate, // استخدام تاريخ ديناميكي لكتاب المدونة
    changeFrequency: monthlyChangeFreq,
    priority: 0.6,
  }));

  // دمج جميع الروابط
  const allRoutes = [
    ...staticRoutes, 
    ...cityRoutes, 
    ...cityServiceRoutes,
    ...blogPostRoutes,
    ...blogCategoryRoutes,
    ...blogAuthorRoutes
  ];
  
  console.log(`تم إنشاء sitemap موحد بعدد ${allRoutes.length} رابط`);

  return allRoutes;
} 