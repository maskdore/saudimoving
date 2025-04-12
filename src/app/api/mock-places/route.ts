import { NextRequest, NextResponse } from 'next/server';
import { getMockCities, getMockServices } from '@/lib/mock-data';

// Mock business names by type of service
const businessNamesByService: Record<string, string[]> = {
  'furniture-moving': [
    'شركة النخبة لنقل الأثاث',
    'مؤسسة الفرسان لنقل العفش',
    'شركة الصقر لنقل الأثاث',
    'مؤسسة المهارة لنقل العفش',
    'شركة الإتقان لنقل الأثاث',
    'مؤسسة النجاح لنقل العفش',
    'الشركة الأولى لنقل الأثاث',
    'شركة الأمانة لنقل العفش',
    'مؤسسة التميز لنقل الأثاث',
    'شركة البراق لنقل العفش',
  ],
  'house-moving': [
    'شركة الوطن لنقل المنازل',
    'مؤسسة الوفاء لنقل المنازل',
    'شركة الهمة لنقل البيوت',
    'مؤسسة البيت السعيد للنقل',
    'شركة الراحة لنقل المنازل',
    'مؤسسة المنزل الجديد للنقل',
    'شركة الدار لنقل البيوت',
    'مؤسسة المسكن للنقل',
    'شركة وطني لنقل المنازل',
    'مؤسسة الحلم للنقل السكني',
  ],
  'default': [
    'شركة الجودة للخدمات',
    'مؤسسة الإبداع',
    'شركة الريادة المتكاملة',
    'مؤسسة الخبرة',
    'شركة التفوق للخدمات',
    'مؤسسة المستقبل',
    'شركة الإنجاز المتميز',
    'مؤسسة الخدمات المثالية',
    'شركة الاحتراف الكامل',
    'مؤسسة الإتقان للخدمات',
  ]
};

// Mock descriptions by service type
const serviceDescriptions: Record<string, string[]> = {
  'furniture-moving': [
    'نقدم خدمات متكاملة لنقل الأثاث مع الفك والتركيب والتغليف بأعلى معايير الجودة',
    'متخصصون في نقل الأثاث المنزلي والمكتبي مع ضمان السلامة وأفضل الأسعار',
    'فريق متخصص في نقل الأثاث بطرق احترافية مع التغليف وخدمات التخزين',
    'خبرة أكثر من 10 سنوات في مجال نقل الأثاث المنزلي والمكتبي وفك وتركيب الأثاث',
  ],
  'house-moving': [
    'خدمات شاملة لنقل المنازل والشقق مع الفك والتركيب والتغليف والترتيب',
    'نوفر حلول متكاملة لنقل محتويات المنزل بالكامل بسرعة وأمان',
    'اعتمد علينا في نقل منزلك الجديد مع التنظيف والترتيب وخدمات ما بعد النقل',
    'نقل المنازل بالكامل مع تقديم خدمات التنظيف والترتيب وتركيب الستائر والأجهزة',
  ],
  'default': [
    'نقدم خدمات متميزة بأسعار تنافسية وجودة عالية وضمان رضا العملاء',
    'فريق متخصص من الفنيين والعمال المهرة لتقديم أفضل الخدمات',
    'خبرة طويلة في تقديم الخدمات المتكاملة مع ضمان الجودة والسرعة',
    'التزام بالمواعيد والدقة في تنفيذ العمل مع تقديم أفضل خدمة ممكنة',
  ]
};

// Mock features by service
const serviceFeatures: Record<string, string[][]> = {
  'furniture-moving': [
    ['فك وتركيب الأثاث', 'تغليف محترف', 'رفع بالونش', 'عمالة مدربة', 'ضمان على النقل'],
    ['فك وتركيب بدقة', 'مواد تغليف آمنة', 'سيارات مجهزة', 'فنيين متخصصين', 'تأمين على المنقولات'],
    ['خبرة في الفك والتركيب', 'تغليف حسب نوع الأثاث', 'عمالة فلبينية', 'سرعة في الإنجاز', 'خدمة 24 ساعة'],
  ],
  'house-moving': [
    ['نقل كامل للمنزل', 'تنظيف قبل وبعد النقل', 'ترتيب المنزل الجديد', 'فك وتركيب الستائر', 'تركيب الثريات'],
    ['نقل شامل للأثاث', 'خدمات التنظيف', 'تركيب المطابخ', 'تركيب غرف النوم', 'تأمين على المنقولات'],
    ['نقل العفش بالكامل', 'تنظيف المنزل', 'ترتيب الأغراض', 'فك وتركيب الأجهزة', 'خدمة التخزين المؤقت'],
  ],
  'default': [
    ['الالتزام بالمواعيد', 'جودة الخدمة', 'أسعار مناسبة', 'عمالة مدربة', 'ضمان الخدمة'],
    ['خدمة احترافية', 'سرعة في الإنجاز', 'أسعار تنافسية', 'فريق متخصص', 'دعم فني مستمر'],
    ['خبرة طويلة', 'معدات حديثة', 'فريق محترف', 'تواصل مستمر', 'خدمة ما بعد البيع'],
  ]
};

// Rating distribution - more businesses with higher ratings for better user experience
const ratingDistribution = [4.5, 4.7, 5.0, 4.8, 4.9, 4.6, 4.3, 4.7, 4.8, 5.0];

// Function to get random element from array
function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

// Function to get random number in range
function getRandomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Function to generate mock business data
function generateMockBusinesses(citySlug: string, serviceSlug: string, limit: number = 10) {
  const businesses = [];
  const cityData = getMockCities().find(city => city.englishSlug === citySlug);
  const serviceData = getMockServices().find(service => service.englishSlug === serviceSlug);
  
  if (!cityData || !serviceData) {
    return [];
  }
  
  const cityName = cityData.arabicName;
  const serviceName = serviceData.arabicName;
  
  // Get business names for this service type or use default
  const businessNames = businessNamesByService[serviceSlug] || businessNamesByService.default;
  const descriptions = serviceDescriptions[serviceSlug] || serviceDescriptions.default;
  const allFeatures = serviceFeatures[serviceSlug] || serviceFeatures.default;
  
  // Generate businesses
  for (let i = 0; i < limit; i++) {
    // Use modulo to repeat names if needed
    const businessName = businessNames[i % businessNames.length];
    const description = getRandomElement(descriptions);
    const features = getRandomElement(allFeatures);
    
    // Generate a relatively high rating (between 4.0 and 5.0)
    const rating = i < ratingDistribution.length 
      ? ratingDistribution[i] 
      : (4.0 + Math.random());
    
    const reviewsCount = getRandomNumber(5, 120);
    const isPromoted = i < 3; // Make first 3 businesses promoted
    const isPremium = i < 2; // Make first 2 businesses premium
    
    // Create business object
    businesses.push({
      id: `mock-business-${citySlug}-${serviceSlug}-${i + 1}`,
      name: businessName,
      description: `${description} في ${cityName} وضواحيها لخدمات ${serviceName}.`,
      address: `${cityName}، حي ${getRandomElement(['الوسط', 'الشمال', 'الجنوب', 'الشرق', 'الغرب'])}`,
      phone: `05${getRandomNumber(10000000, 59999999)}`,
      whatsapp: `966${getRandomNumber(500000000, 599999999)}`,
      website: 'https://www.example.com',
      email: 'info@example.com',
      rating,
      reviewsCount,
      features,
      openHours: '8:00 ص - 10:00 م',
      isOpen: true,
      isVerified: true,
      isPromoted,
      isPremium,
      logo: `https://placehold.co/400x400/orange/white?text=${encodeURIComponent(businessName.substring(0, 1))}`,
      coverImage: `https://placehold.co/800x400/darkblue/white?text=${encodeURIComponent(serviceName)}`,
      images: Array(3).fill(null).map((_, index) => 
        `https://placehold.co/600x400/darkgreen/white?text=${encodeURIComponent(`${serviceName} ${index + 1}`)}`
      ),
      location: {
        lat: 24.774265 + (Math.random() - 0.5) * 0.1,
        lng: 46.738586 + (Math.random() - 0.5) * 0.1,
      },
      // Add service information
      services: [serviceData],
      // Add city information
      cities: [cityData],
    });
  }
  
  return businesses;
}

export async function GET(req: NextRequest) {
  try {
    // Get search parameters
    const url = new URL(req.url);
    const citySlug = url.searchParams.get('citySlug') || '';
    const serviceSlug = url.searchParams.get('serviceSlug') || '';
    const limit = parseInt(url.searchParams.get('limit') || '10', 10);
    
    // Generate mock businesses
    const businesses = generateMockBusinesses(citySlug, serviceSlug, limit);
    
    // Return mock data
    return NextResponse.json({
      results: businesses,
      pagination: {
        page: 1,
        limit,
        total: businesses.length,
        totalPages: 1,
      },
      source: 'mock',
    });
  } catch (error) {
    console.error('Error generating mock places:', error);
    
    return NextResponse.json({ 
      error: 'Failed to generate mock data',
      results: [],
      source: 'error'
    }, { status: 500 });
  }
} 