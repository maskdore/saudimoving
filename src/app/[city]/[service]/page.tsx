import { Metadata, ResolvingMetadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import MainLayout from '@/components/layout/MainLayout';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import BusinessList from '@/components/city-service/BusinessList';
import EnhancedBusinessList from '@/components/city-service/EnhancedBusinessList';
import FaqSection from '@/components/city-service/FaqSection';
import RelatedLinks from '@/components/city-service/RelatedLinks';
import SearchForm from '@/components/ui/SearchForm';
import FreePricingForm from '@/components/ui/FreePricingForm';
import SocialShareButtons from '@/components/ui/SocialShareButtons';
import ReviewSection from '@/components/reviews/ReviewSection';
import { connectToDatabase } from '@/lib/db/mongodb';
import { mockCities, mockServices } from '@/lib/mock-data';

// Define generateStaticParams directly in the page component
export async function generateStaticParams() {
  try {
    // Try to get cities and services from the database
    const { db } = await connectToDatabase('cities');
    
    // Get all cities
    const cities = await db
      .collection('cities')
      .find({})
      .sort({ population: -1 })
      .limit(50) // Limit to top 50 cities for static generation
      .toArray();
    
    // Get all services
    const services = await db
      .collection('services')
      .find({})
      .sort({ popularity: -1 })
      .limit(20) // Limit to top 20 services for static generation
      .toArray();
    
    // Generate combinations for the most popular cities and services
    const params = [];
    
    // Add the most important combinations first
    for (const city of cities.slice(0, 10)) { // Top 10 cities
      for (const service of services.slice(0, 5)) { // Top 5 services
        params.push({
          city: city.englishSlug,
          service: service.englishSlug
        });
      }
    }
    
    // Add some additional combinations for coverage
    for (const city of cities.slice(10, 20)) { // Next 10 cities
      for (const service of services.slice(0, 3)) { // Top 3 services
        params.push({
          city: city.englishSlug,
          service: service.englishSlug
        });
      }
    }
    
    console.log(`Generated ${params.length} static params for city-service pages`);
    return params;
  } catch (error) {
    console.error('Error generating static params:', error);
    
    // Fallback to hardcoded combinations for the most important cities and services
    return [
      // Furniture moving - Major cities
      { city: 'riyadh', service: 'furniture-moving' },
      { city: 'jeddah', service: 'furniture-moving' },
      { city: 'makkah', service: 'furniture-moving' },
      { city: 'dammam', service: 'furniture-moving' },
      { city: 'khobar', service: 'furniture-moving' },
      { city: 'taif', service: 'furniture-moving' },
      { city: 'madinah', service: 'furniture-moving' },
      { city: 'tabuk', service: 'furniture-moving' },
      { city: 'buraidah', service: 'furniture-moving' },
      { city: 'hofuf', service: 'furniture-moving' },
      
      // Furniture moving company - Major cities
      { city: 'riyadh', service: 'furniture-moving-company' },
      { city: 'jeddah', service: 'furniture-moving-company' },
      { city: 'makkah', service: 'furniture-moving-company' },
      { city: 'dammam', service: 'furniture-moving-company' },
      { city: 'khobar', service: 'furniture-moving-company' },
      
      // Other popular services for major cities
      { city: 'riyadh', service: 'furniture-storage' },
      { city: 'jeddah', service: 'furniture-storage' },
      { city: 'riyadh', service: 'furniture-packaging' },
      { city: 'jeddah', service: 'furniture-packaging' },
      { city: 'riyadh', service: 'house-moving' },
      { city: 'jeddah', service: 'house-moving' },
      { city: 'riyadh', service: 'office-moving' },
      { city: 'jeddah', service: 'office-moving' },
      
      // Add more combinations as needed
    ];
  }
}

// Types for Next.js App Router page component
type Props = {
  params: { city: string; service: string };
  searchParams?: Record<string, string | string[] | undefined>;
};

// Generate varied SEO titles for better CTR
function generateSeoTitle(citySlug: string, cityName: string, serviceName: string, serviceSlug: string): string {
  // Create a hash based on city and service to ensure consistent but varied titles
  const hash = (citySlug + serviceSlug).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const titleVariant = hash % 10; // Use modulo to get a number between 0-9
  
  // Array of title templates
  const titleTemplates = [
    `أفضل 10 شركات ${serviceName} في ${cityName} | تقييمات حقيقية ومراجعات`,
    `احسن شركات ${serviceName} في ${cityName} | الأعلى تقييماً لعام ${new Date().getFullYear()}`,
    `الأكثر طلباً من شركات ${serviceName} في ${cityName} | احصل على عرض سعر`,
    `دليل شامل لأفضل شركات ${serviceName} في ${cityName} | مقارنة الأسعار والخدمات`,
    `شركات ${serviceName} الموثوقة في ${cityName} | تجارب العملاء والتقييمات`,
    `أرخص شركات ${serviceName} في ${cityName} مع ضمان الجودة | قارن الأسعار`,
    `خبراء ${serviceName} في ${cityName} | أفضل 10 شركات بأسعار تنافسية`,
    `اختر أفضل شركة ${serviceName} في ${cityName} | مقارنة شاملة وتقييمات`,
    `شركات ${serviceName} المعتمدة في ${cityName} | ضمان الخدمة وجودة العمل`,
    `تجارب حقيقية مع شركات ${serviceName} في ${cityName} | الأكثر موثوقية`
  ];
  
  // Return a title based on the hash
  return titleTemplates[titleVariant];
}

// Generate metadata for the page
export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  // Get city and service data
  const { city, service } = await getCityAndService(params.city, params.service);
  
  if (!city || !service) {
    return {
      title: 'Page Not Found',
      description: 'The requested page could not be found.',
    };
  }
  
  // Generate meta title and description with varied formats
  const title = generateSeoTitle(params.city, city.arabicName, service.arabicName, params.service);
  const description = `ابحث عن أفضل شركات ${service.arabicName} في ${city.arabicName}. قارن بين الأسعار والتقييمات واختر الشركة المناسبة لك.`;
  
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      locale: 'ar_SA',
      type: 'website',
    },
  };
}

// Check if a service is city-specific and if it matches the current city
function isServiceValidForCity(serviceSlug: string, citySlug: string) {
  // Only handle city-specific services
  // For example, "furniture-moving-riyadh" should only be valid for Riyadh
  if (serviceSlug === 'furniture-moving-riyadh' && citySlug !== 'riyadh') {
    return false;
  }
  
  // All other services are valid for all cities
  return true;
}

// Get city and service data from the database or mock data
async function getCityAndService(citySlug: string, serviceSlug: string) {
  try {
    // Check if the service is valid for this city
    if (!isServiceValidForCity(serviceSlug, citySlug)) {
      console.log(`Service ${serviceSlug} is not valid for city ${citySlug}`);
      return { city: null, service: null };
    }
    
    // Try to get from database first
    try {
      // Cities and services are in the primary database
      const { db } = await connectToDatabase('cities');
      
      const city = await db.collection('cities').findOne({ englishSlug: citySlug });
      const service = await db.collection('services').findOne({ englishSlug: serviceSlug });
      
      // If both city and service are found in the database, return them
      if (city && service) {
        return { city, service };
      }
      
      // If only city is found, try to get service from mock data
      if (city) {
        // Import getMockServiceBySlug dynamically to avoid circular dependencies
        const { getMockServiceBySlug } = await import('@/lib/mock-data');
        const mockService = getMockServiceBySlug(serviceSlug);
        
        if (mockService) {
          return { city, service: mockService };
        }
      }
      
      // If only service is found, try to get city from mock data
      if (service) {
        // Import getMockCityBySlug dynamically to avoid circular dependencies
        const { getMockCityBySlug } = await import('@/lib/mock-data');
        const mockCity = getMockCityBySlug(citySlug);
        
        if (mockCity) {
          return { city: mockCity, service };
        }
      }
    } catch (dbError) {
      console.error('Error connecting to database:', dbError);
      // Fall back to mock data if database connection fails
    }
    
    // If we get here, either the database connection failed or one or both of city and service were not found
    // Try to get both from mock data
    const { getMockCityBySlug, getMockServiceBySlug } = await import('@/lib/mock-data');
    
    const mockCity = getMockCityBySlug(citySlug);
    const mockService = getMockServiceBySlug(serviceSlug);
    
    return { city: mockCity, service: mockService };
  } catch (error) {
    console.error('Error fetching city and service:', error);
    return { city: null, service: null };
  }
}

// Get top cities and services for related links
async function getTopCitiesAndServices() {
  try {
    try {
      // Cities and services are in the primary database
      const { db } = await connectToDatabase('cities');
      
      // Get top 20 cities
      const citiesResult = await db.collection('cities')
        .find({})
        .sort({ population: -1 }) // Sort by population if available
        .limit(20)
        .toArray();
      
      // Get all services
      const servicesResult = await db.collection('services')
        .find({})
        .toArray();
      
      // If we have results from the database, use them
      if (citiesResult.length > 0 && servicesResult.length > 0) {
        // Map the results to the expected types
        const topCities = citiesResult.map(city => ({
          englishSlug: city.englishSlug as string,
          arabicName: city.arabicName as string
        }));
        
        const topServices = servicesResult.map(service => ({
          englishSlug: service.englishSlug as string,
          arabicName: service.arabicName as string
        }));
        
        return { topCities, topServices };
      }
    } catch (dbError) {
      console.error('Error connecting to database for top cities and services:', dbError);
      // Fall back to mock data if database connection fails
    }
    
    // If we get here, either the database connection failed or we didn't get results
    // Try to get from mock data
    const { getMockCities, getMockServices } = await import('@/lib/mock-data');
    
    const mockCities = getMockCities(20);
    const mockServices = getMockServices(100);
    
    const topCities = mockCities.map(city => ({
      englishSlug: city.englishSlug,
      arabicName: city.arabicName
    }));
    
    const topServices = mockServices.map(service => ({
      englishSlug: service.englishSlug,
      arabicName: service.arabicName
    }));
    
    return { topCities, topServices };
  } catch (error) {
    console.error('Error fetching top cities and services:', error);
    return { topCities: [], topServices: [] };
  }
}

// Get Google Places API results for the city-service combination
async function getPlaces(citySlug: string, serviceSlug: string, forceRefresh: boolean = false) {
  try {
    // Add a longer timeout for the fetch request (30 seconds)
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000); // Increased timeout to 30 seconds
    
    // Add useMockData=false parameter to use real Google Maps API data
    const useMockData = false; // Set to false to use real Google Maps API data
    
    console.log(`Fetching places for ${citySlug}/${serviceSlug} with forceRefresh=${forceRefresh}`);
    
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
    const apiUrl = `${siteUrl}/api/places?citySlug=${citySlug}&serviceSlug=${serviceSlug}&forceRefresh=${forceRefresh}&limit=10${useMockData ? '&useMockData=true' : ''}`;
    
    console.log(`API URL: ${apiUrl}`);
    
    const response = await fetch(
      apiUrl,
      { 
        next: { revalidate: 60 * 60 * 6 }, // Revalidate every 6 hours (reduced from 24)
        signal: controller.signal
        // Removed cache: 'no-store' as it conflicts with revalidate
      }
    );
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      console.error(`Failed to fetch places: ${response.status} ${response.statusText}`);
      // Try again with mock data
      return getMockPlacesData(citySlug, serviceSlug);
    }
    
    const data = await response.json();
    console.log(`Received data with ${data?.results?.length || 0} results. Source: ${data?.source || 'API'}`);
    
    // If no results were returned, try to get mock data
    if (!data || !data.results || data.results.length === 0) {
      console.log('No results returned from API, using mock data');
      return getMockPlacesData(citySlug, serviceSlug);
    }
    
    // If only one result is returned, log it but still return the data
    if (data.results && data.results.length === 1) {
      console.log('Only one result returned from API:', data.results[0]);
    }
    
    return data;
  } catch (error) {
    console.error('Error fetching places:', error);
    
    // Try to get mock data as a fallback
    return getMockPlacesData(citySlug, serviceSlug);
  }
}

// Get mock places data as a fallback
async function getMockPlacesData(citySlug: string, serviceSlug: string) {
  try {
    // Make a direct request to the API with useMockData=true
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/api/places?citySlug=${citySlug}&serviceSlug=${serviceSlug}&useMockData=true&limit=10`,
      { next: { revalidate: 0 } } // Use revalidate: 0 to avoid caching
    );
    
    if (!response.ok) {
      throw new Error(`Failed to fetch mock places: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (mockError) {
    console.error('Error fetching mock places:', mockError);
    
    // Return a structured error object that can be handled by the BusinessList component
    return { 
      error: 'Failed to fetch companies. Please try again later.',
      results: [],
      source: 'error'
    };
  }
}

// Define useMockData variable
const useMockData = false; // Set to false to use real Google Maps API data

// City characteristics for generating unique content
const cityCharacteristics: Record<string, any> = {
  riyadh: {
    isCapital: true,
    isLarge: true,
    hasTraffic: true,
    climate: 'حار وجاف',
    famousFor: 'برج المملكة ومركز الملك عبد الله المالي',
    neighborhoods: ['حي الملز', 'حي النخيل', 'حي الورود', 'حي الياسمين', 'حي الملك فهد'],
    nearCities: ['الخرج', 'المزاحمية', 'الدرعية'],
    movingChallenges: ['الازدحام المروري', 'المسافات الطويلة بين الأحياء', 'ارتفاع درجات الحرارة في الصيف'],
    popularMovingSeasons: ['فصل الربيع', 'بداية العام الدراسي'],
  },
  jeddah: {
    isCoastal: true,
    isLarge: true,
    hasTraffic: true,
    climate: 'حار ورطب',
    famousFor: 'نافورة الملك فهد وكورنيش جدة',
    neighborhoods: ['حي الروضة', 'حي الشاطئ', 'حي الحمراء', 'حي النزهة', 'حي الصفا'],
    nearCities: ['مكة المكرمة', 'الطائف', 'رابغ'],
    movingChallenges: ['الرطوبة العالية', 'الازدحام المروري', 'تنوع تضاريس المدينة'],
    popularMovingSeasons: ['فصل الشتاء', 'بعد موسم الحج'],
  },
  makkah: {
    isHoly: true,
    isHilly: true,
    hasTraffic: true,
    climate: 'حار',
    famousFor: 'الحرم المكي والكعبة المشرفة',
    neighborhoods: ['العزيزية', 'الرصيفة', 'الششة', 'العوالي', 'الزاهر'],
    nearCities: ['جدة', 'الطائف'],
    movingChallenges: ['الازدحام خلال مواسم العمرة والحج', 'التضاريس الجبلية', 'الشوارع الضيقة في بعض المناطق'],
    popularMovingSeasons: ['ما بعد رمضان', 'ما بعد موسم الحج'],
  },
  dammam: {
    isCoastal: true,
    isIndustrial: true,
    climate: 'حار ورطب',
    famousFor: 'كورنيش الدمام والواجهة البحرية',
    neighborhoods: ['حي الشاطئ', 'حي الفيصلية', 'حي الروضة', 'حي الجلوية', 'حي النزهة'],
    nearCities: ['الخبر', 'الظهران', 'القطيف'],
    movingChallenges: ['الرطوبة العالية', 'المناطق الصناعية', 'حركة الشاحنات'],
    popularMovingSeasons: ['فصل الشتاء', 'بداية العام الدراسي'],
  },
};

// Get city characteristics or generate default ones
function getCityCharacteristics(citySlug: string, cityName: string) {
  // Return predefined characteristics if available
  if (cityCharacteristics[citySlug]) {
    return cityCharacteristics[citySlug];
  }
  
  // Generate default characteristics based on city name
  const firstLetter = cityName.charCodeAt(0) % 3;
  const nameLength = cityName.length % 5;
  
  return {
    isLarge: nameLength > 3,
    isCoastal: firstLetter === 0,
    isDesert: firstLetter === 1,
    isMountainous: firstLetter === 2,
    climate: ['حار وجاف', 'معتدل', 'حار ورطب'][firstLetter],
    movingChallenges: [
      'الطرق الضيقة في بعض الأحياء',
      'المسافات بين الأحياء السكنية',
      'قلة مواقف السيارات في بعض المناطق',
      'التضاريس المتنوعة للمدينة',
      'الظروف المناخية في بعض المواسم',
    ],
    popularMovingSeasons: [
      'فصل الربيع',
      'بداية العام الدراسي',
      'نهاية فصل الصيف',
      'بداية فصل الشتاء',
    ],
  };
}

// Generate unique city description
function generateCityDescription(citySlug: string, cityName: string, serviceName: string) {
  const characteristics = getCityCharacteristics(citySlug, cityName);
  
  let description = `تعتبر مدينة ${cityName} من المدن `;
  
  if (citySlug === 'riyadh') {
    description += `الرئيسية في المملكة العربية السعودية، وهي العاصمة ومركز الأعمال والتجارة. تتميز الرياض بمساحتها الكبيرة وتنوع أحيائها السكنية والتجارية، مما يجعل خدمات ${serviceName} ذات أهمية كبيرة لسكانها. تشهد المدينة حركة انتقال نشطة بين الأحياء المختلفة مثل حي النخيل وحي الياسمين وحي الملز، خاصة مع التوسع العمراني المستمر.`;
  } else if (citySlug === 'jeddah') {
    description += `الساحلية الهامة على البحر الأحمر، وتعتبر بوابة الحرمين الشريفين. تتميز جدة بتنوع ثقافي كبير وتاريخ عريق، مما يجعل خدمات ${serviceName} فيها تتطلب خبرة خاصة للتعامل مع المباني القديمة في جدة التاريخية والمجمعات السكنية الحديثة. تشهد المدينة حركة انتقال مستمرة بين أحيائها المختلفة مثل حي الروضة وحي الشاطئ وحي الحمراء.`;
  } else if (citySlug === 'makkah') {
    description += `المقدسة في المملكة العربية السعودية، وهي مهوى أفئدة المسلمين من جميع أنحاء العالم. تتميز مكة المكرمة بطبيعتها الجبلية وأهميتها الدينية، مما يجعل خدمات ${serviceName} فيها تتطلب معرفة خاصة بطبيعة المدينة وطرقها. تشهد المدينة حركة سكانية نشطة خاصة في المناطق القريبة من الحرم المكي مثل العزيزية والرصيفة والعوالي.`;
  } else if (citySlug === 'dammam') {
    description += `الصناعية الهامة في المنطقة الشرقية، وتعتبر مركزاً اقتصادياً حيوياً. تتميز الدمام بموقعها الاستراتيجي على الخليج العربي وقربها من مدن هامة مثل الخبر والظهران، مما يجعل خدمات ${serviceName} فيها مطلوبة بشكل كبير. تشهد المدينة حركة انتقال مستمرة بين أحيائها المختلفة مثل حي الشاطئ وحي الفيصلية وحي الروضة.`;
  } else {
    // Generate generic but unique description for other cities
    description += characteristics.isLarge ? 'الكبيرة' : 'الهامة';
    description += ' في المملكة العربية السعودية. ';
    
    if (characteristics.isCoastal) {
      description += `تتميز ${cityName} بموقعها الساحلي الجميل، مما يجعلها وجهة سياحية مميزة. `;
    } else if (characteristics.isDesert) {
      description += `تتميز ${cityName} بطابعها الصحراوي الأصيل وتراثها العريق. `;
    } else if (characteristics.isMountainous) {
      description += `تتميز ${cityName} بتضاريسها الجبلية الخلابة ومناخها المعتدل. `;
    }
    
    description += `تشهد المدينة نمواً عمرانياً ملحوظاً في السنوات الأخيرة، مما زاد الطلب على خدمات ${serviceName} المتخصصة. يبحث سكان ${cityName} عن شركات موثوقة ومحترفة لتقديم هذه الخدمات بجودة عالية وأسعار منافسة.`;
  }
  
  return description;
}

// Generate unique service description for the city
function generateServiceDescription(citySlug: string, cityName: string, serviceName: string, serviceSlug: string) {
  const characteristics = getCityCharacteristics(citySlug, cityName);
  
  let description = '';
  
  // Different descriptions based on service type
  if (serviceSlug.includes('furniture-moving')) {
    description = `تقدم شركات ${serviceName} في ${cityName} خدمات متكاملة تشمل فك وتغليف ونقل وتركيب الأثاث بطرق احترافية. `;
    
    if (characteristics.isLarge || citySlug === 'riyadh' || citySlug === 'jeddah') {
      description += `نظراً لكبر مساحة ${cityName} وتنوع أحيائها، تمتلك هذه الشركات أسطولاً من السيارات المجهزة خصيصاً لنقل الأثاث بأمان عبر مسافات طويلة داخل المدينة. `;
    }
    
    if (characteristics.climate === 'حار وجاف' || citySlug === 'riyadh') {
      description += `كما تولي هذه الشركات اهتماماً خاصاً بحماية الأثاث من الغبار والحرارة المرتفعة التي تتميز بها ${cityName}، من خلال استخدام مواد تغليف عالية الجودة. `;
    } else if (characteristics.climate === 'حار ورطب' || citySlug === 'jeddah' || citySlug === 'dammam') {
      description += `كما تولي هذه الشركات اهتماماً خاصاً بحماية الأثاث من الرطوبة العالية التي تتميز بها ${cityName}، من خلال استخدام مواد تغليف مقاومة للرطوبة. `;
    }
  } else if (serviceSlug.includes('packaging')) {
    description = `تتخصص شركات ${serviceName} في ${cityName} في تغليف الأثاث والمقتنيات بمواد عالية الجودة لحمايتها أثناء النقل. `;
    
    if (characteristics.climate === 'حار وجاف') {
      description += `تستخدم هذه الشركات مواد تغليف خاصة مقاومة للغبار والحرارة المرتفعة التي تتميز بها ${cityName}. `;
    } else if (characteristics.climate === 'حار ورطب') {
      description += `تستخدم هذه الشركات مواد تغليف خاصة مقاومة للرطوبة العالية التي تتميز بها ${cityName}. `;
    }
    
    description += `كما توفر خدمات تغليف متخصصة للقطع الثمينة والأجهزة الإلكترونية والتحف والأعمال الفنية، مع ضمان سلامتها أثناء النقل.`;
  } else if (serviceSlug.includes('storage')) {
    description = `توفر شركات ${serviceName} في ${cityName} مستودعات آمنة ومجهزة لتخزين الأثاث والمقتنيات لفترات متفاوتة. `;
    
    if (characteristics.climate === 'حار وجاف') {
      description += `تتميز هذه المستودعات بأنظمة تحكم في درجات الحرارة والرطوبة لحماية الأثاث من الجفاف والحرارة المرتفعة التي تتميز بها ${cityName}. `;
    } else if (characteristics.climate === 'حار ورطب') {
      description += `تتميز هذه المستودعات بأنظمة تحكم في درجات الحرارة والرطوبة لحماية الأثاث من الرطوبة العالية التي تتميز بها ${cityName}. `;
    }
    
    description += `كما توفر أنظمة أمان متطورة وتأمين شامل على المقتنيات المخزنة، مع إمكانية الوصول إليها عند الحاجة.`;
  } else {
    // Generic description for other services
    description = `تقدم شركات ${serviceName} في ${cityName} خدمات متميزة تلبي احتياجات السكان المتنوعة. تتميز هذه الشركات بالاحترافية والخبرة في مجالها، مع توفير أسعار تنافسية وعروض مميزة. `;
    
    if (characteristics.movingChallenges && characteristics.movingChallenges.length > 0) {
      const challenge = characteristics.movingChallenges[0];
      description += `تتعامل هذه الشركات بكفاءة مع تحديات ${cityName} مثل ${challenge}، من خلال توفير حلول مبتكرة وفريق عمل مدرب. `;
    }
    
    description += `يمكنك الاعتماد على هذه الشركات للحصول على خدمة متكاملة تضمن راحتك وتوفر وقتك وجهدك.`;
  }
  
  return description;
}

// Generate unique tips for the city-service combination
function generateTips(citySlug: string, cityName: string, serviceName: string) {
  const characteristics = getCityCharacteristics(citySlug, cityName);
  const tips = [];
  
  // Common tips for all cities
  tips.push(`قم بالحجز المسبق لخدمات ${serviceName} في ${cityName}، خاصة في مواسم الذروة مثل ${characteristics.popularMovingSeasons ? characteristics.popularMovingSeasons[0] : 'بداية العام الدراسي'}.`);
  tips.push(`احصل على عروض أسعار من عدة شركات ${serviceName} في ${cityName} للمقارنة واختيار الأنسب.`);
  tips.push(`تأكد من وجود ضمان على خدمات ${serviceName} المقدمة، واسأل عن سياسة التعويض في حالة حدوث أي ضرر.`);
  
  // City-specific tips
  if (citySlug === 'riyadh') {
    tips.push(`نظراً للمساحة الكبيرة لمدينة الرياض، حدد موعد ${serviceName} في الأوقات التي يكون فيها الازدحام المروري أقل، مثل الفترة الصباحية.`);
    tips.push(`في فصل الصيف، اختر الأوقات الأقل حرارة لخدمات ${serviceName} في الرياض، مثل الصباح الباكر أو المساء.`);
  } else if (citySlug === 'jeddah') {
    tips.push(`نظراً للرطوبة العالية في جدة، تأكد من تغليف الأثاث الخشبي جيداً لحمايته من التأثر بالرطوبة أثناء ${serviceName}.`);
    tips.push(`تجنب مواعيد ${serviceName} في جدة خلال فترات الذروة السياحية أو موسم الحج لتفادي الازدحام المروري.`);
  } else if (citySlug === 'makkah') {
    tips.push(`تجنب جدولة خدمات ${serviceName} في مكة المكرمة خلال مواسم الحج والعمرة لتفادي الازدحام الشديد.`);
    tips.push(`نظراً للطبيعة الجبلية لمكة المكرمة، تأكد من أن شركة ${serviceName} لديها خبرة في التعامل مع المباني على المنحدرات والطرق الضيقة.`);
  } else if (citySlug === 'dammam') {
    tips.push(`نظراً للرطوبة العالية في الدمام، احرص على اختيار شركة ${serviceName} تستخدم مواد تغليف مقاومة للرطوبة.`);
    tips.push(`إذا كنت تنتقل بين الدمام والمدن المجاورة مثل الخبر أو الظهران، اختر شركة ${serviceName} تغطي المنطقة الشرقية بالكامل.`);
  } else {
    // Generic tips based on characteristics
    if (characteristics.isCoastal) {
      tips.push(`نظراً لموقع ${cityName} الساحلي، احرص على اختيار شركة ${serviceName} تستخدم مواد تغليف مقاومة للرطوبة.`);
    }
    
    if (characteristics.isDesert) {
      tips.push(`نظراً للطبيعة الصحراوية لمدينة ${cityName}، احرص على اختيار شركة ${serviceName} تستخدم مواد تغليف مقاومة للغبار.`);
    }
    
    if (characteristics.isMountainous) {
      tips.push(`نظراً للطبيعة الجبلية لمدينة ${cityName}، تأكد من أن شركة ${serviceName} لديها خبرة في التعامل مع المباني على المنحدرات والطرق الضيقة.`);
    }
  }
  
  // Add a tip about local regulations if it's a major city
  if (['riyadh', 'jeddah', 'makkah', 'dammam'].includes(citySlug) || characteristics.isLarge) {
    tips.push(`تعرف على اللوائح المحلية في ${cityName} المتعلقة بمواعيد النقل والتحميل في الأحياء السكنية لتجنب أي مخالفات.`);
  }
  
  return tips;
}

// Generate enhanced FAQ items for the city-service combination
function generateFaqs(citySlug: string, cityName: string, serviceName: string, serviceSlug: string) {
  const characteristics = getCityCharacteristics(citySlug, cityName);
  const faqs = [];
  
  // Common FAQs for all cities
  faqs.push({
    question: `ما هي أفضل شركات ${serviceName} في ${cityName}؟`,
    answer: `هناك العديد من شركات ${serviceName} المميزة في ${cityName}. يمكنك الاطلاع على قائمة أفضل الشركات مع التقييمات والأسعار من خلال موقعنا. نوصي بالتعامل مع الشركات ذات التقييمات العالية والتي تقدم ضمانات على خدماتها.`,
  });
  
  faqs.push({
    question: `كم تكلفة ${serviceName} في ${cityName}؟`,
    answer: `تختلف تكلفة ${serviceName} في ${cityName} حسب عدة عوامل مثل حجم الأثاث والمسافة وخدمات الفك والتركيب. يمكنك استخدام حاسبة التكلفة في موقعنا للحصول على تقدير تقريبي. بشكل عام، تتراوح الأسعار بين 300 إلى 1500 ريال سعودي حسب حجم المنزل والخدمات المطلوبة.`,
  });
  
  faqs.push({
    question: `هل يمكنني الحصول على ضمان عند التعامل مع شركات ${serviceName} في ${cityName}؟`,
    answer: `نعم، معظم شركات ${serviceName} في ${cityName} تقدم ضمانات على خدماتها. ننصح بالتأكد من تفاصيل الضمان قبل التعاقد مع أي شركة.`,
  });
  
  faqs.push({
    question: `ما هي أفضل طريقة لاختيار شركة ${serviceName} في ${cityName}؟`,
    answer: `لاختيار أفضل شركة ${serviceName} في ${cityName}، ننصح بمقارنة الأسعار والتقييمات والخدمات المقدمة. كما يمكنك قراءة تجارب العملاء السابقين للحصول على فكرة أفضل عن جودة الخدمة.`,
  });
  
  faqs.push({
    question: `كم من الوقت يستغرق ${serviceName} في ${cityName}؟`,
    answer: `يعتمد الوقت المستغرق في ${serviceName} في ${cityName} على حجم الأثاث والمسافة. عادة ما تستغرق العملية من 4 إلى 8 ساعات للمنازل المتوسطة.`,
  });
  
  // City-specific FAQs
  if (citySlug === 'riyadh') {
    faqs.push({
      question: `ما هي أفضل الأوقات لخدمات ${serviceName} في الرياض؟`,
      answer: `أفضل الأوقات لخدمات ${serviceName} في الرياض هي الفترة الصباحية الباكرة لتجنب الازدحام المروري وارتفاع درجات الحرارة، خاصة في فصل الصيف. كما يفضل تجنب أوقات الذروة مثل بداية ونهاية الدوام. في فصل الشتاء، يمكن جدولة الخدمة في أي وقت خلال النهار.`,
    });
    
    faqs.push({
      question: `هل هناك أحياء في الرياض يصعب فيها ${serviceName}؟`,
      answer: `نعم، بعض الأحياء القديمة في وسط الرياض مثل الملز والديرة قد تشكل تحدياً لخدمات ${serviceName} بسبب الشوارع الضيقة والازدحام. كما أن بعض المجمعات السكنية الجديدة قد تكون لديها قيود على مواعيد النقل والتحميل. من المهم التنسيق مع شركة متخصصة لديها خبرة في التعامل مع مختلف أحياء الرياض.`,
    });
  } else if (citySlug === 'jeddah') {
    faqs.push({
      question: `كيف أحمي أثاثي من الرطوبة أثناء ${serviceName} في جدة؟`,
      answer: `لحماية أثاثك من الرطوبة العالية في جدة، اختر شركة ${serviceName} تستخدم مواد تغليف مقاومة للرطوبة مثل البلاستيك الفقاعي والأغطية البلاستيكية المحكمة. كما يفضل تنظيف وتجفيف الأثاث جيداً قبل التغليف، واستخدام مواد مجففة مثل السيليكا جيل مع القطع الحساسة. تأكد أيضاً من أن سيارات النقل مغلقة بإحكام لمنع تسرب الرطوبة.`,
    });
    
    faqs.push({
      question: `هل يمكن ${serviceName} بين جدة والمدن المجاورة مثل مكة والطائف؟`,
      answer: `نعم، تقدم العديد من شركات ${serviceName} في جدة خدمات النقل إلى المدن المجاورة مثل مكة المكرمة والطائف ورابغ. تختلف التكلفة حسب المسافة وحجم الأثاث، وعادة ما تكون أعلى من خدمات النقل داخل المدينة. يفضل التنسيق مع الشركة قبل موعد النقل بفترة كافية، خاصة في مواسم الحج والعمرة التي تشهد ازدحاماً على الطرق بين هذه المدن.`,
    });
  } else if (citySlug === 'makkah') {
    faqs.push({
      question: `ما هي التحديات الخاصة بخدمات ${serviceName} في مكة المكرمة؟`,
      answer: `تواجه خدمات ${serviceName} في مكة المكرمة عدة تحديات، أبرزها الطبيعة الجبلية للمدينة والشوارع الضيقة في بعض الأحياء، خاصة القريبة من الحرم. كما أن الازدحام الشديد خلال مواسم الحج والعمرة يمثل تحدياً آخر. لذلك، من المهم اختيار شركة ذات خبرة في مكة المكرمة ولديها معدات مناسبة للتعامل مع هذه التحديات، وتجنب جدولة النقل خلال المواسم المزدحمة.`,
    });
    
    faqs.push({
      question: `هل هناك قيود على مواعيد ${serviceName} في المناطق القريبة من الحرم المكي؟`,
      answer: `نعم، توجد قيود على مواعيد النقل والتحميل في المناطق المحيطة بالحرم المكي، خاصة خلال أوقات الصلاة وفي شهر رمضان ومواسم الحج والعمرة. يفضل التنسيق مع الجهات المختصة أو الاستعانة بشركة ${serviceName} لديها تصاريح للعمل في هذه المناطق وعلى دراية بالأوقات المسموح فيها بالنقل.`,
    });
  } else if (citySlug === 'dammam') {
    faqs.push({
      question: `كيف أختار شركة ${serviceName} مناسبة في الدمام؟`,
      answer: `لاختيار شركة ${serviceName} مناسبة في الدمام، ابحث عن شركة لديها خبرة في المنطقة الشرقية وتقدم خدمات متكاملة تشمل الفك والتغليف والنقل والتركيب. تأكد من أن الشركة تستخدم مواد تغليف مقاومة للرطوبة نظراً للمناخ الرطب في الدمام، وأن لديها أسطول من السيارات المجهزة. اطلع على تقييمات العملاء السابقين واسأل عن الضمانات المقدمة على الخدمة.`,
    });
    
    faqs.push({
      question: `هل تختلف أسعار ${serviceName} في الدمام عن المدن الأخرى؟`,
      answer: `تتقارب أسعار ${serviceName} في الدمام مع المدن الرئيسية الأخرى مثل الرياض وجدة، لكنها قد تكون أقل قليلاً نظراً لانخفاض تكاليف التشغيل في بعض الأحيان. تتراوح الأسعار بشكل عام بين 300 إلى 1200 ريال سعودي حسب حجم المنزل والخدمات المطلوبة. يمكن أن تزيد التكلفة إذا كان النقل بين الدمام ومدن أخرى في المنطقة الشرقية مثل الخبر أو الظهران.`,
    });
  }
  
  return faqs;
}

// Main page component
export default async function CityServicePage({ params }: Props) {
  const { city, service } = await getCityAndService(params.city, params.service);
  
  // If city or service not found, return 404
  if (!city || !service) {
    notFound();
  }
  
  // Get places data with force refresh to ensure we get the latest data with detailed information
  const placesData = await getPlaces(params.city, params.service, true);
  // Limit to 10 results
  const businesses = (placesData?.results || []).slice(0, 10);
  
  // Get top cities and services for related links
  const { topCities, topServices } = await getTopCitiesAndServices();
  
  // Generate unique content for the city-service combination
  const cityDescription = generateCityDescription(params.city, city.arabicName, service.arabicName);
  const serviceDescription = generateServiceDescription(params.city, city.arabicName, service.arabicName, params.service);
  const tips = generateTips(params.city, city.arabicName, service.arabicName);
  
  // Generate FAQs
  const faqs = generateFaqs(params.city, city.arabicName, service.arabicName, params.service);
  
  // Generate breadcrumb items
  const breadcrumbItems = [
    { name: 'الرئيسية', href: '/' },
    { name: 'المدن', href: '/cities' },
    { name: city.arabicName, href: `/${params.city}` },
    { name: service.arabicName, href: `/${params.city}/${params.service}`, current: true },
  ];
  
  // Generate structured data for SEO
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: `شركات ${service.arabicName} في ${city.arabicName}`,
    description: `أفضل شركات ${service.arabicName} في ${city.arabicName} مع التقييمات والأسعار`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: city.arabicName,
      addressRegion: 'المملكة العربية السعودية',
      addressCountry: 'SA',
    },
  };
  
  return (
    <MainLayout>
          {/* Structured Data */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ 
              __html: JSON.stringify({
                ...structuredData,
                name: generateSeoTitle(params.city, city.arabicName, service.arabicName, params.service).split('|')[0].trim()
              })
            }}
          />
      
      <div className="container py-8">
        {/* Breadcrumbs */}
        <Breadcrumbs items={breadcrumbItems} />
        
        {/* Page Header */}
        <div className="py-8">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-bold text-primary animate-fadeIn" dangerouslySetInnerHTML={{ 
              __html: generateSeoTitle(params.city, city.arabicName, service.arabicName, params.service)
                .split('|')[0] // Only use the first part of the title before the pipe symbol
                .replace(/أفضل 10/g, '<span class="text-accent">أفضل 10</span>')
                .replace(/أفضل/g, '<span class="text-accent">أفضل</span>')
                .replace(/احسن/g, '<span class="text-accent">احسن</span>')
                .replace(/الأكثر طلباً/g, '<span class="text-accent">الأكثر طلباً</span>')
                .replace(/الأعلى تقييماً/g, '<span class="text-accent">الأعلى تقييماً</span>')
                .replace(/أرخص/g, '<span class="text-accent">أرخص</span>')
                .replace(/خبراء/g, '<span class="text-accent">خبراء</span>')
            }} />
            <SocialShareButtons 
              url={`${process.env.NEXT_PUBLIC_SITE_URL || 'https://saudimoving.com'}/${params.city}/${params.service}`}
              title={generateSeoTitle(params.city, city.arabicName, service.arabicName, params.service)}
              description={`ابحث عن أفضل شركات ${service.arabicName} في ${city.arabicName}. قارن بين الأسعار والتقييمات واختر الشركة المناسبة لك.`}
              iconSize={28}
              showLabel={true}
            />
          </div>
          <p className="text-gray-700 mb-8 text-lg animate-slideUp">
            دليل شامل لأفضل شركات {service.arabicName} في {city.arabicName} مع مقارنة الأسعار والتقييمات والخدمات المقدمة
          </p>
          
          {/* Search Form */}
          <div className="mb-8">
            <SearchForm
              initialCitySlug={params.city}
              initialServiceSlug={params.service}
              className="max-w-3xl mx-auto"
            />
          </div>
        </div>
        
        {/* Business Listings */}
        <section className="py-8">
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-4 rounded-lg mb-6">
            <h2 className="text-2xl font-bold text-primary mb-2 animate-fadeIn">
              قائمة <span className="text-accent">أفضل شركات {service.arabicName}</span> في {city.arabicName} لعام {new Date().getFullYear()}
            </h2>
            <p className="text-gray-700">
              تم تحديث القائمة بتاريخ {new Date().toLocaleDateString('ar-SA')} بناءً على تقييمات العملاء وجودة الخدمة
            </p>
          </div>
          
          {/* Use EnhancedBusinessList for all cities */}
          <EnhancedBusinessList
            citySlug={params.city}
            serviceSlug={params.service}
            businesses={businesses}
            useMockCompanies={false}
            loading={false}
            error={placesData?.error}
          />
        </section>
        
        {/* Content Section */}
        <section className="py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold text-primary mb-4">
                دليل شامل لخدمات {service.arabicName} في {city.arabicName}
              </h2>
              
              <div className="prose max-w-none">
                <p>{cityDescription}</p>
                
                <p>{serviceDescription}</p>
                
                <h3>كيفية اختيار شركة {service.arabicName} في {city.arabicName}</h3>
                
                <p>
                  عند اختيار شركة {service.arabicName} في {city.arabicName}، هناك عدة عوامل يجب مراعاتها:
                </p>
                
                <ul>
                  <li>سمعة الشركة وتقييمات العملاء السابقين</li>
                  <li>الأسعار والعروض المقدمة</li>
                  <li>الخدمات الإضافية مثل الفك والتركيب والتغليف</li>
                  <li>توفر الضمانات على الخدمات المقدمة</li>
                  <li>خبرة الشركة في مجال {service.arabicName}</li>
                </ul>
                
                <h3>نصائح هامة قبل التعامل مع شركات {service.arabicName} في {city.arabicName}</h3>
                
                <p>
                  إليك بعض النصائح الهامة قبل التعامل مع شركات {service.arabicName} في {city.arabicName}:
                </p>
                
                <ul>
                  {tips.map((tip, index) => (
                    <li key={index}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="md:col-span-1">
              <div className="sticky top-24">
                <div className="card p-6 bg-white shadow-md rounded-lg">
                  <h3 className="text-xl font-bold text-primary mb-4">
                    خدمات {service.arabicName} في {city.arabicName}
                  </h3>
                  
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary ml-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      فك وتركيب الأثاث
                    </li>
                    <li className="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary ml-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      تغليف الأثاث
                    </li>
                    <li className="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary ml-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      نقل الأثاث
                    </li>
                    <li className="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary ml-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      تخزين الأثاث
                    </li>
                    <li className="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary ml-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      تنظيف الأثاث
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Free Pricing Form Section */}
        <section className="py-8 mb-8">
          <h2 className="text-2xl font-bold text-primary mb-6 text-center">
            احصل على تسعير مجاني لخدمات {service.arabicName} في {city.arabicName}
          </h2>
          
          <FreePricingForm initialCitySlug={params.city} />
        </section>
        
        {/* FAQ Section */}
        <FaqSection
          faqs={faqs}
          cityName={city.arabicName}
          serviceName={service.arabicName}
        />
        
        {/* Reviews Section */}
        <section className="py-8">
          <ReviewSection
            companyId={businesses[0]?.place_id || 'sample-company-id'}
            cityId={params.city}
            companyName={businesses[0]?.name || `شركة ${service.arabicName}`}
            cityName={city.arabicName}
          />
        </section>
        
        {/* Related Links Section */}
        <section className="py-8">
          <h2 className="text-2xl font-bold text-primary mb-6 text-center">
            خدمات وروابط ذات صلة
          </h2>
          
          <RelatedLinks
            citySlug={params.city}
            cityName={city.arabicName}
            serviceSlug={params.service}
            serviceName={service.arabicName}
            topCities={topCities}
            topServices={topServices}
          />
        </section>
      </div>
    </MainLayout>
  );
}
