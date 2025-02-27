import { Metadata, ResolvingMetadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { connectToDatabase } from '@/lib/db/mongodb';
import { getMockCityBySlug, getMockServices, getMockCities } from '@/lib/mock-data';
import MainLayout from '@/components/layout/MainLayout';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import SearchForm from '@/components/ui/SearchForm';
import FreePricingForm from '@/components/ui/FreePricingForm';
import TopCompanies from '@/components/city/TopCompanies';
import SocialShareButtons from '@/components/ui/SocialShareButtons';

// Generate static params for all cities
export async function generateStaticParams() {
  try {
    try {
      // Try to get data from MongoDB
      const { db } = await connectToDatabase();
      
      // Get all cities
      const cities = await db.collection('cities').find({}).toArray();
      
      console.log(`Generating static params for ${cities.length} cities`);
      
      // Generate params for each city
      const params = cities.map((city: any) => ({
        city: city.englishSlug,
      }));
      
      console.log(`Generated ${params.length} static params`);
      return params;
    } catch (dbError) {
      console.error('MongoDB connection error, using mock data for static params:', dbError);
      
      // Use mock data as fallback
      const mockCities = getMockCities();
      
      // Generate params for each mock city
      const params = mockCities.map((city: any) => ({
        city: city.englishSlug,
      }));
      
      console.log(`Generated ${params.length} static params from mock data`);
      return params;
    }
  } catch (error) {
    console.error('Error generating static params:', error);
    return [];
  }
}

// Types
type Props = {
  params: { city: string };
};

// Generate metadata for the page
export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  // Get city data
  const city = await getCityData(params.city);
  
  if (!city) {
    return {
      title: 'Page Not Found',
      description: 'The requested page could not be found.',
    };
  }
  
  // Generate meta title and description
  const title = `شركات نقل عفش ${city.arabicName} | أفضل شركات نقل الأثاث في ${city.arabicName}`;
  const description = `دليل شامل لأفضل شركات نقل العفش في ${city.arabicName}. مقارنة بين الأسعار والخدمات والتقييمات لاختيار أفضل شركة نقل أثاث في ${city.arabicName}.`;
  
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

// Get city data from the database
async function getCityData(citySlug: string) {
  try {
    try {
      // Try to get data from MongoDB
      const { db } = await connectToDatabase();
      const city = await db.collection('cities').findOne({ englishSlug: citySlug });
      return city;
    } catch (dbError) {
      console.error('MongoDB connection error, using mock data:', dbError);
      
      // Use mock data as fallback
      const mockCity = getMockCityBySlug(citySlug);
      if (mockCity) {
        console.log(`Using mock data for city: ${citySlug}`);
        return mockCity;
      }
      
      // If no mock city found, return null
      return null;
    }
  } catch (error) {
    console.error('Error fetching city data:', error);
    return null;
  }
}

// Get top services from the database
async function getTopServices(limit = 100) {
  try {
    try {
      // Try to get data from MongoDB
      const { db } = await connectToDatabase();
      
      const services = await db
        .collection('services')
        .find({})
        .sort({ popularity: -1 }) // Assuming there's a popularity field, or you can use another sorting method
        .limit(limit)
        .toArray();
      
      return services;
    } catch (dbError) {
      console.error('MongoDB connection error, using mock data for services:', dbError);
      
      // Use mock data as fallback
      const mockServices = getMockServices(limit);
      console.log(`Using mock data for services, found ${mockServices.length} services`);
      return mockServices;
    }
  } catch (error) {
    console.error('Error fetching top services:', error);
    return [];
  }
}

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
    population: '7.6 مليون نسمة',
    area: '1,913 كم²',
    established: '1737',
    economy: ['التجارة', 'الخدمات المالية', 'السياحة', 'التعليم'],
    landmarks: ['برج المملكة', 'مركز الملك عبد الله المالي', 'متحف الرياض الوطني', 'الدرعية التاريخية'],
    universities: ['جامعة الملك سعود', 'جامعة الأميرة نورة', 'جامعة الإمام محمد بن سعود'],
    hospitals: ['مستشفى الملك فيصل التخصصي', 'مستشفى الملك خالد الجامعي', 'مدينة الملك فهد الطبية'],
    malls: ['الرياض بارك', 'النخيل مول', 'الرياض جاليري', 'حياة مول'],
    image: '/images/cities/riyadh.jpg',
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
    population: '4.2 مليون نسمة',
    area: '1,600 كم²',
    established: 'القرن السابع الميلادي',
    economy: ['التجارة البحرية', 'السياحة', 'الصناعة', 'الخدمات اللوجستية'],
    landmarks: ['نافورة الملك فهد', 'كورنيش جدة', 'جدة التاريخية', 'برج جدة'],
    universities: ['جامعة الملك عبد العزيز', 'جامعة جدة', 'جامعة الأعمال والتكنولوجيا'],
    hospitals: ['مستشفى الملك فهد العام', 'مستشفى الملك عبد العزيز', 'مستشفى الدكتور سليمان فقيه'],
    malls: ['رد سي مول', 'مول العرب', 'الأندلس مول', 'السلام مول'],
    image: '/images/cities/jeddah.jpg',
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
    population: '2 مليون نسمة',
    area: '1,200 كم²',
    established: 'قبل الإسلام',
    economy: ['السياحة الدينية', 'الخدمات الفندقية', 'التجارة', 'العقارات'],
    landmarks: ['المسجد الحرام', 'الكعبة المشرفة', 'جبل النور', 'جبل ثور'],
    universities: ['جامعة أم القرى', 'كلية خدمة المجتمع والتعليم المستمر'],
    hospitals: ['مستشفى الملك عبد الله الطبي', 'مستشفى النور التخصصي', 'مستشفى أجياد العام'],
    malls: ['مكة مول', 'الحجاز مول', 'مول الضيافة'],
    image: '/images/cities/makkah.jpg',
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
    population: '1.2 مليون نسمة',
    area: '800 كم²',
    established: '1950',
    economy: ['النفط والغاز', 'الصناعات البتروكيماوية', 'التجارة البحرية', 'الخدمات اللوجستية'],
    landmarks: ['كورنيش الدمام', 'حديقة الملك فهد', 'جزيرة المرجان', 'متحف الدمام الإقليمي'],
    universities: ['جامعة الإمام عبد الرحمن بن فيصل', 'كلية الجبيل الصناعية'],
    hospitals: ['مستشفى الملك فهد التخصصي', 'مستشفى الولادة والأطفال', 'مستشفى قوى الأمن'],
    malls: ['الراشد مول', 'الشاطئ مول', 'الظهران مول', 'الواحة مول'],
    image: '/images/cities/dammam.jpg',
  },
  madinah: {
    isHoly: true,
    climate: 'حار وجاف',
    famousFor: 'المسجد النبوي الشريف',
    neighborhoods: ['العنابية', 'قباء', 'العوالي', 'الحرة الشرقية', 'الحرة الغربية'],
    nearCities: ['ينبع', 'خيبر', 'العلا'],
    movingChallenges: ['الازدحام خلال مواسم العمرة والحج', 'الشوارع الضيقة في المنطقة المركزية'],
    popularMovingSeasons: ['ما بعد رمضان', 'ما بعد موسم الحج'],
    population: '1.5 مليون نسمة',
    area: '589 كم²',
    established: 'السنة الأولى للهجرة',
    economy: ['السياحة الدينية', 'الخدمات الفندقية', 'التجارة', 'الزراعة'],
    landmarks: ['المسجد النبوي', 'مسجد قباء', 'جبل أحد', 'البقيع'],
    universities: ['الجامعة الإسلامية', 'جامعة طيبة'],
    hospitals: ['مستشفى الملك فهد', 'مستشفى أحد', 'مستشفى الميقات'],
    malls: ['المدينة مول', 'النور مول', 'الراشد ميغا مول'],
    image: '/images/cities/madinah.jpg',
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
    population: ['أكثر من 100 ألف نسمة', 'حوالي 50 ألف نسمة', 'أقل من 30 ألف نسمة'][nameLength % 3],
    area: [`${(nameLength + 1) * 100} كم²`, `${(nameLength + 1) * 50} كم²`, `${(nameLength + 1) * 30} كم²`][nameLength % 3],
    established: ['في العصر الحديث', 'منذ عدة قرون', 'منذ العصر الإسلامي المبكر'][nameLength % 3],
    economy: [
      ['التجارة', 'الزراعة', 'السياحة', 'الصناعات الخفيفة'][nameLength % 4],
      ['الخدمات', 'الحرف اليدوية', 'الثروة الحيوانية'][nameLength % 3],
    ],
    landmarks: [
      `جامع ${cityName} الكبير`,
      `متنزه ${cityName} العام`,
      `سوق ${cityName} الشعبي`,
      `قلعة ${cityName} التاريخية`,
    ],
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
    image: `/images/cities/default${(nameLength % 5) + 1}.jpg`,
  };
}

// Generate unique city description
function generateCityDescription(citySlug: string, cityName: string) {
  const characteristics = getCityCharacteristics(citySlug, cityName);
  
  let description = `<p class="mb-4">تعتبر مدينة ${cityName} من المدن `;
  
  if (citySlug === 'riyadh') {
    description += `الرئيسية في المملكة العربية السعودية، وهي العاصمة ومركز الأعمال والتجارة. تتميز الرياض بمساحتها الكبيرة التي تبلغ حوالي 1,913 كم² وتنوع أحيائها السكنية والتجارية، مما يجعل خدمات نقل العفش ذات أهمية كبيرة لسكانها البالغ عددهم حوالي 7.6 مليون نسمة. تشهد المدينة حركة انتقال نشطة بين الأحياء المختلفة مثل حي النخيل وحي الياسمين وحي الملز، خاصة مع التوسع العمراني المستمر.</p>
    
    <p class="mb-4">تأسست الرياض عام 1737م، وأصبحت عاصمة المملكة العربية السعودية الحديثة. تتميز المدينة بمناخها الصحراوي الحار والجاف صيفاً والبارد شتاءً، مما يتطلب عناية خاصة عند نقل الأثاث والعفش خلال فصل الصيف حيث ترتفع درجات الحرارة بشكل كبير.</p>
    
    <p class="mb-4">تضم الرياض العديد من المعالم البارزة مثل برج المملكة ومركز الملك عبد الله المالي ومتحف الرياض الوطني والدرعية التاريخية. كما تحتضن المدينة عدداً من الجامعات المرموقة مثل جامعة الملك سعود وجامعة الأميرة نورة وجامعة الإمام محمد بن سعود، مما يجعلها مركزاً تعليمياً هاماً.</p>
    
    <p class="mb-4">يعتمد اقتصاد الرياض بشكل أساسي على التجارة والخدمات المالية والسياحة والتعليم، وتضم المدينة العديد من المراكز التجارية الكبرى مثل الرياض بارك والنخيل مول والرياض جاليري وحياة مول. كما تتميز بوجود شبكة طرق حديثة تربط بين أحيائها المختلفة وتسهل حركة التنقل داخل المدينة.</p>`;
  } else if (citySlug === 'jeddah') {
    description += `الساحلية الهامة على البحر الأحمر، وتعتبر بوابة الحرمين الشريفين والميناء الرئيسي للمملكة العربية السعودية. تتميز جدة بتنوع ثقافي كبير وتاريخ عريق يعود إلى القرن السابع الميلادي، مما يجعل خدمات نقل العفش فيها تتطلب خبرة خاصة للتعامل مع المباني القديمة في جدة التاريخية والمجمعات السكنية الحديثة.</p>
    
    <p class="mb-4">تبلغ مساحة جدة حوالي 1,600 كم² ويسكنها ما يقارب 4.2 مليون نسمة، وتشهد المدينة حركة انتقال مستمرة بين أحيائها المختلفة مثل حي الروضة وحي الشاطئ وحي الحمراء. يتميز مناخ جدة بالحرارة والرطوبة العالية على مدار العام، مما يتطلب عناية خاصة عند نقل الأثاث لحمايته من الرطوبة.</p>
    
    <p class="mb-4">تضم جدة العديد من المعالم السياحية البارزة مثل نافورة الملك فهد التي تعد من أطول النوافير في العالم، وكورنيش جدة الذي يمتد على طول ساحل البحر الأحمر، ومنطقة جدة التاريخية المدرجة ضمن قائمة التراث العالمي لليونسكو، بالإضافة إلى برج جدة الذي سيكون أطول مبنى في العالم عند اكتماله.</p>
    
    <p class="mb-4">يعتمد اقتصاد جدة بشكل أساسي على التجارة البحرية والسياحة والصناعة والخدمات اللوجستية، وتضم المدينة العديد من المراكز التجارية الكبرى مثل رد سي مول ومول العرب والأندلس مول والسلام مول. كما تحتضن جدة عدداً من الجامعات المرموقة مثل جامعة الملك عبد العزيز وجامعة جدة وجامعة الأعمال والتكنولوجيا.</p>`;
  } else if (citySlug === 'makkah') {
    description += `المقدسة في المملكة العربية السعودية، وهي مهوى أفئدة المسلمين من جميع أنحاء العالم. تتميز مكة المكرمة بطبيعتها الجبلية وأهميتها الدينية، حيث تضم المسجد الحرام والكعبة المشرفة، مما يجعل خدمات نقل العفش فيها تتطلب معرفة خاصة بطبيعة المدينة وطرقها.</p>
    
    <p class="mb-4">تبلغ مساحة مكة المكرمة حوالي 1,200 كم² ويسكنها ما يقارب 2 مليون نسمة، وتشهد المدينة حركة سكانية نشطة خاصة في المناطق القريبة من الحرم المكي مثل العزيزية والرصيفة والعوالي. يتميز مناخ مكة بالحرارة العالية معظم أيام السنة، مما يتطلب تخطيطاً جيداً لعمليات نقل العفش خاصة في فصل الصيف.</p>
    
    <p class="mb-4">تعود نشأة مكة المكرمة إلى ما قبل الإسلام، وقد اكتسبت أهميتها الدينية والتاريخية مع ظهور الإسلام. تضم المدينة العديد من المعالم الدينية والتاريخية الهامة مثل المسجد الحرام والكعبة المشرفة وجبل النور الذي يضم غار حراء وجبل ثور.</p>
    
    <p class="mb-4">يعتمد اقتصاد مكة المكرمة بشكل أساسي على السياحة الدينية والخدمات الفندقية والتجارة والعقارات، وتشهد المدينة تطوراً عمرانياً مستمراً لاستيعاب الأعداد المتزايدة من الحجاج والمعتمرين. تضم مكة عدداً من المراكز التجارية الحديثة مثل مكة مول والحجاز مول ومول الضيافة، كما تحتضن جامعة أم القرى التي تعد من أقدم الجامعات في المملكة.</p>`;
  } else if (citySlug === 'dammam') {
    description += `الصناعية الهامة في المنطقة الشرقية، وتعتبر مركزاً اقتصادياً حيوياً. تتميز الدمام بموقعها الاستراتيجي على الخليج العربي وقربها من مدن هامة مثل الخبر والظهران والقطيف، مما يجعل خدمات نقل العفش فيها مطلوبة بشكل كبير.</p>
    
    <p class="mb-4">تبلغ مساحة الدمام حوالي 800 كم² ويسكنها ما يقارب 1.2 مليون نسمة، وتشهد المدينة حركة انتقال مستمرة بين أحيائها المختلفة مثل حي الشاطئ وحي الفيصلية وحي الروضة. تأسست الدمام الحديثة في عام 1950 مع اكتشاف النفط في المنطقة الشرقية، وأصبحت منذ ذلك الحين مركزاً هاماً لصناعة النفط والغاز في المملكة.</p>
    
    <p class="mb-4">يتميز مناخ الدمام بالحرارة والرطوبة العالية خاصة في فصل الصيف، مما يتطلب عناية خاصة عند نقل الأثاث لحمايته من الرطوبة. تضم المدينة العديد من المعالم السياحية مثل كورنيش الدمام وحديقة الملك فهد وجزيرة المرجان ومتحف الدمام الإقليمي.</p>
    
    <p class="mb-4">يعتمد اقتصاد الدمام بشكل أساسي على النفط والغاز والصناعات البتروكيماوية والتجارة البحرية والخدمات اللوجستية، وتضم المدينة ميناء الملك عبد العزيز الذي يعد من أكبر الموانئ في الخليج العربي. كما تحتضن الدمام عدداً من المؤسسات التعليمية الهامة مثل جامعة الإمام عبد الرحمن بن فيصل وكلية الجبيل الصناعية.</p>`;
  } else if (citySlug === 'madinah') {
    description += `المقدسة في المملكة العربية السعودية، وثاني أقدس مدينة في الإسلام بعد مكة المكرمة. تتميز المدينة المنورة بأهميتها الدينية والتاريخية، حيث تضم المسجد النبوي الشريف ومقام الرسول صلى الله عليه وسلم، مما يجعل خدمات نقل العفش فيها تتطلب معرفة خاصة بطبيعة المدينة وطرقها.</p>
    
    <p class="mb-4">تبلغ مساحة المدينة المنورة حوالي 589 كم² ويسكنها ما يقارب 1.5 مليون نسمة، وتشهد المدينة حركة سكانية نشطة خاصة في المناطق القريبة من المسجد النبوي مثل العنابية وقباء والعوالي. تأسست المدينة المنورة في السنة الأولى للهجرة عندما هاجر إليها الرسول صلى الله عليه وسلم من مكة المكرمة.</p>
    
    <p class="mb-4">يتميز مناخ المدينة المنورة بالحرارة والجفاف في فصل الصيف والبرودة المعتدلة في فصل الشتاء. تضم المدينة العديد من المعالم الدينية والتاريخية الهامة مثل المسجد النبوي ومسجد قباء وجبل أحد والبقيع.</p>
    
    <p class="mb-4">يعتمد اقتصاد المدينة المنورة بشكل أساسي على السياحة الدينية والخدمات الفندقية والتجارة والزراعة، وتشهد المدينة تطوراً عمرانياً مستمراً لاستيعاب الأعداد المتزايدة من الزوار. تضم المدينة عدداً من المراكز التجارية الحديثة مثل المدينة مول والنور مول والراشد ميغا مول، كما تحتضن الجامعة الإسلامية وجامعة طيبة.</p>`;
  } else {
    // Generate generic description for other cities
    const climate = characteristics.climate || 'معتدل';
    const population = characteristics.population || 'عدد من السكان';
    const area = characteristics.area || 'مساحة معينة';
    const established = characteristics.established || 'تاريخ معين';
    const landmarks = characteristics.landmarks || [];
    const economy = Array.isArray(characteristics.economy) ? characteristics.economy : ['التجارة', 'الزراعة'];
    
    if (characteristics.isLarge) {
      description += `الكبيرة في المملكة العربية السعودية، وتعتبر من المدن الهامة في المنطقة. تتميز ${cityName} بمساحتها الكبيرة التي تبلغ حوالي ${area} ويسكنها ${population}، مما يجعل خدمات نقل العفش ذات أهمية كبيرة لسكانها.</p>`;
    } else {
      description += `الهامة في المملكة العربية السعودية. تبلغ مساحة ${cityName} حوالي ${area} ويسكنها ${population}، وتتميز بطابعها الفريد وأهميتها في المنطقة.</p>`;
    }
    
    description += `
    <p class="mb-4">تأسست ${cityName} ${established}، وقد شهدت تطوراً عمرانياً ملحوظاً في السنوات الأخيرة. يتميز مناخها بأنه ${climate}، مما يتطلب عناية خاصة عند نقل الأثاث والعفش خاصة في فصول السنة المختلفة.</p>
    
    <p class="mb-4">تضم ${cityName} العديد من المعالم البارزة مثل ${landmarks.slice(0, 3).join(' و')}. كما تتميز المدينة بنشاطها الاقتصادي المتنوع الذي يعتمد بشكل أساسي على ${economy.slice(0, 3).join(' و')}.</p>
    
    <p class="mb-4">تشهد ${cityName} حركة انتقال نشطة بين أحيائها المختلفة، خاصة مع التوسع العمراني المستمر وزيادة عدد السكان. وهذا ما يجعل خدمات نقل العفش في المدينة مطلوبة بشكل كبير، حيث يبحث السكان عن شركات موثوقة ومحترفة لنقل أثاثهم بأمان وسهولة.</p>`;
  }
  
  return description;
}

// Generate moving tips for the city
function generateMovingTips(citySlug: string, cityName: string) {
  const characteristics = getCityCharacteristics(citySlug, cityName);
  const tips = [];
  
  // Common tips for all cities
  tips.push({
    title: 'التخطيط المسبق',
    content: `قم بالتخطيط لعملية نقل العفش في ${cityName} قبل موعد النقل بفترة كافية، وحدد الشركة المناسبة بعد مقارنة الأسعار والخدمات.`,
    icon: 'calendar',
  });
  
  tips.push({
    title: 'اختيار التوقيت المناسب',
    content: `تجنب نقل العفش في ${cityName} خلال أوقات الذروة وفي الظروف المناخية الصعبة، واختر الأوقات التي يكون فيها الازدحام أقل.`,
    icon: 'clock',
  });
  
  tips.push({
    title: 'التغليف الجيد',
    content: 'احرص على تغليف الأثاث بشكل جيد لحمايته من الخدوش والكسر أثناء النقل، واستخدم مواد تغليف عالية الجودة.',
    icon: 'package',
  });
  
  // City-specific tips
  if (citySlug === 'riyadh') {
    tips.push({
      title: 'مراعاة درجات الحرارة',
      content: 'في فصل الصيف، احرص على نقل العفش في الصباح الباكر أو المساء لتجنب درجات الحرارة المرتفعة التي قد تؤثر على بعض قطع الأثاث.',
      icon: 'sun',
    });
    
    tips.push({
      title: 'تجنب الازدحام المروري',
      content: 'تجنب نقل العفش في الرياض خلال ساعات الذروة المرورية، خاصة في الطرق الرئيسية مثل طريق الملك فهد وطريق الملك عبد العزيز.',
      icon: 'truck',
    });
  } else if (citySlug === 'jeddah' || citySlug === 'dammam') {
    tips.push({
      title: 'الحماية من الرطوبة',
      content: `نظراً للرطوبة العالية في ${cityName}، احرص على تغليف الأثاث الخشبي والأجهزة الإلكترونية بشكل جيد لحمايتها من الرطوبة.`,
      icon: 'cloud-rain',
    });
  } else if (citySlug === 'makkah' || citySlug === 'madinah') {
    tips.push({
      title: 'تجنب مواسم الحج والعمرة',
      content: `تجنب نقل العفش في ${cityName} خلال مواسم الحج والعمرة، حيث يزداد الازدحام بشكل كبير في هذه الفترات.`,
      icon: 'users',
    });
    
    tips.push({
      title: 'مراعاة الطبيعة الجبلية',
      content: `نظراً للطبيعة الجبلية لمدينة ${cityName}، اختر شركة نقل عفش لديها خبرة في التعامل مع المباني على المنحدرات والطرق الضيقة.`,
      icon: 'mountain',
    });
  }
  
  // Add more generic tips based on characteristics
  if (characteristics.isCoastal) {
    tips.push({
      title: 'الحماية من الرطوبة الساحلية',
      content: `نظراً لموقع ${cityName} الساحلي، احرص على حماية الأثاث من الرطوبة العالية باستخدام مواد تغليف مناسبة.`,
      icon: 'water',
    });
  }
  
  if (characteristics.isDesert) {
    tips.push({
      title: 'الحماية من الغبار',
      content: `نظراً للطبيعة الصحراوية لمدينة ${cityName}، احرص على تغطية الأثاث جيداً لحمايته من الغبار والرمال.`,
      icon: 'wind',
    });
  }
  
  return tips;
}

// Generate FAQ items for the city
function generateCityFaqs(citySlug: string, cityName: string) {
  const characteristics = getCityCharacteristics(citySlug, cityName);
  const faqs = [];
  
  // Common FAQs for all cities
  faqs.push({
    question: `ما هي أفضل شركات نقل العفش في ${cityName}؟`,
    answer: `هناك العديد من شركات نقل العفش المميزة في ${cityName}. يمكنك الاطلاع على قائمة أفضل الشركات مع التقييمات والأسعار من خلال موقعنا. نوصي بالتعامل مع الشركات ذات التقييمات العالية والتي تقدم ضمانات على خدماتها.`,
  });
  
  faqs.push({
    question: `كم تكلفة نقل العفش في ${cityName}؟`,
    answer: `تختلف تكلفة نقل العفش في ${cityName} حسب عدة عوامل مثل حجم الأثاث والمسافة وخدمات الفك والتركيب. يمكنك استخدام حاسبة التكلفة في موقعنا للحصول على تقدير تقريبي. بشكل عام، تتراوح الأسعار بين 300 إلى 1500 ريال سعودي حسب حجم المنزل والخدمات المطلوبة.`,
  });
  
  faqs.push({
    question: `ما هي أفضل الأوقات لنقل العفش في ${cityName}؟`,
    answer: `أفضل الأوقات لنقل العفش في ${cityName} هي الفترة الصباحية الباكرة لتجنب الازدحام المروري وارتفاع درجات الحرارة، خاصة في فصل الصيف. كما يفضل تجنب أوقات الذروة مثل بداية ونهاية الدوام.`,
  });
  
  faqs.push({
    question: `هل يمكنني الحصول على ضمان عند التعامل مع شركات نقل العفش في ${cityName}؟`,
    answer: `نعم، معظم شركات نقل العفش في ${cityName} تقدم ضمانات على خدماتها. ننصح بالتأكد من تفاصيل الضمان قبل التعاقد مع أي شركة.`,
  });
  
  // City-specific FAQs
  if (citySlug === 'riyadh') {
    faqs.push({
      question: `هل هناك أحياء في الرياض يصعب فيها نقل العفش؟`,
      answer: `نعم، بعض الأحياء القديمة في وسط الرياض مثل الملز والديرة قد تشكل تحدياً لخدمات نقل العفش بسبب الشوارع الضيقة والازدحام. كما أن بعض المجمعات السكنية الجديدة قد تكون لديها قيود على مواعيد النقل والتحميل. من المهم التنسيق مع شركة متخصصة لديها خبرة في التعامل مع مختلف أحياء الرياض.`,
    });
  } else if (citySlug === 'jeddah') {
    faqs.push({
      question: `كيف أحمي أثاثي من الرطوبة أثناء نقل العفش في جدة؟`,
      answer: `لحماية أثاثك من الرطوبة العالية في جدة، اختر شركة نقل عفش تستخدم مواد تغليف مقاومة للرطوبة مثل البلاستيك الفقاعي والأغطية البلاستيكية المحكمة. كما يفضل تنظيف وتجفيف الأثاث جيداً قبل التغليف، واستخدام مواد مجففة مثل السيليكا جيل مع القطع الحساسة. تأكد أيضاً من أن سيارات النقل مغلقة بإحكام لمنع تسرب الرطوبة.`,
    });
  } else if (citySlug === 'makkah' || citySlug === 'madinah') {
    faqs.push({
      question: `هل هناك قيود على مواعيد نقل العفش في المناطق القريبة من الحرم؟`,
      answer: `نعم، توجد قيود على مواعيد النقل والتحميل في المناطق المحيطة بالحرم، خاصة خلال أوقات الصلاة وفي شهر رمضان ومواسم الحج والعمرة. يفضل التنسيق مع الجهات المختصة أو الاستعانة بشركة نقل عفش لديها تصاريح للعمل في هذه المناطق وعلى دراية بالأوقات المسموح فيها بالنقل.`,
    });
  }
  
  return faqs;
}

// Main page component
export default async function CityPage({ params }: Props) {
  // Get city data
  const city = await getCityData(params.city);
  
  // If city not found, return 404
  if (!city) {
    notFound();
  }
  
  // Get top services
  const topServices = await getTopServices(23);
  
  // Generate city content
  const cityDescription = generateCityDescription(params.city, city.arabicName);
  const movingTips = generateMovingTips(params.city, city.arabicName);
  const faqs = generateCityFaqs(params.city, city.arabicName);
  
  // Get city characteristics
  const characteristics = getCityCharacteristics(params.city, city.arabicName);
  
  // Generate breadcrumb items
  const breadcrumbItems = [
    { name: 'الرئيسية', href: '/' },
    { name: 'المدن', href: '/cities' },
    { name: city.arabicName, href: `/${params.city}`, current: true },
  ];
  
  // Generate structured data for SEO
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'City',
    name: city.arabicName,
    description: `معلومات عن مدينة ${city.arabicName} وخدمات نقل العفش فيها`,
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://saudimoving.com'}/${params.city}`,
    containedInPlace: {
      '@type': 'Country',
      name: 'المملكة العربية السعودية',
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
        
        {/* Hero Section */}
        <section className="relative h-80 mb-8 overflow-hidden rounded-lg">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-secondary/80 z-10"></div>
          <Image
            src={characteristics.image || '/images/cities/default1.jpg'}
            alt={`مدينة ${city.arabicName}`}
            fill
            className="object-cover"
            priority
          />
          <div className="relative z-20 flex flex-col items-center justify-center h-full text-white text-center px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fadeIn">
              شركات نقل عفش {city.arabicName}
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl animate-slideUp">
              دليل شامل لأفضل شركات نقل العفش في {city.arabicName} مع مقارنة الأسعار والخدمات
            </p>
          </div>
        </section>
        
        {/* Search Form */}
        <section className="bg-white shadow-md rounded-lg p-6 mb-8 animate-fadeIn">
          <h2 className="text-2xl font-bold text-primary mb-4 text-center">
            ابحث عن شركات نقل العفش في {city.arabicName}
          </h2>
          <SearchForm
            initialCitySlug={params.city}
            initialServiceSlug="furniture-moving-company"
            className="max-w-3xl mx-auto"
          />
        </section>
        
        {/* City Information */}
        <section className="mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-primary border-r-4 border-accent pr-4">
                  مدينة {city.arabicName}
                </h2>
                <SocialShareButtons 
                  url={`${process.env.NEXT_PUBLIC_SITE_URL || 'https://saudimoving.com'}/${params.city}`}
                  title={`شركات نقل عفش ${city.arabicName} | أفضل شركات نقل الأثاث في ${city.arabicName}`}
                  description={`دليل شامل لأفضل شركات نقل العفش في ${city.arabicName}. مقارنة بين الأسعار والخدمات والتقييمات لاختيار أفضل شركة نقل أثاث في ${city.arabicName}.`}
                  iconSize={28}
                  showLabel={true}
                />
              </div>
              
              <div className="prose max-w-none rtl" dangerouslySetInnerHTML={{ __html: cityDescription }}></div>
              
              {/* City Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-8">
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <div className="text-primary text-4xl mb-2">
                    <i className="fas fa-users"></i>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-1">عدد السكان</h3>
                  <p className="text-gray-600">{characteristics.population}</p>
                </div>
                
                <div className="bg-green-50 p-4 rounded-lg text-center">
                  <div className="text-primary text-4xl mb-2">
                    <i className="fas fa-map-marked-alt"></i>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-1">المساحة</h3>
                  <p className="text-gray-600">{characteristics.area}</p>
                </div>
                
                <div className="bg-yellow-50 p-4 rounded-lg text-center">
                  <div className="text-primary text-4xl mb-2">
                    <i className="fas fa-temperature-high"></i>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-1">المناخ</h3>
                  <p className="text-gray-600">{characteristics.climate}</p>
                </div>
                
                <div className="bg-purple-50 p-4 rounded-lg text-center">
                  <div className="text-primary text-4xl mb-2">
                    <i className="fas fa-calendar-alt"></i>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-1">التأسيس</h3>
                  <p className="text-gray-600">{characteristics.established}</p>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-1">
              <div className="bg-white shadow-md rounded-lg overflow-hidden sticky top-24">
                <div className="bg-primary text-white p-4">
                  <h3 className="text-xl font-bold">معلومات سريعة عن {city.arabicName}</h3>
                </div>
                
                <div className="p-4">
                  <ul className="space-y-3">
                    {characteristics.neighborhoods && (
                      <li>
                        <span className="font-bold text-primary">الأحياء الرئيسية: </span>
                        <span className="text-gray-700">{Array.isArray(characteristics.neighborhoods) ? characteristics.neighborhoods.slice(0, 5).join('، ') : characteristics.neighborhoods}</span>
                      </li>
                    )}
                    
                    {characteristics.nearCities && (
                      <li>
                        <span className="font-bold text-primary">المدن القريبة: </span>
                        <span className="text-gray-700">{Array.isArray(characteristics.nearCities) ? characteristics.nearCities.join('، ') : characteristics.nearCities}</span>
                      </li>
                    )}
                    
                    {characteristics.landmarks && (
                      <li>
                        <span className="font-bold text-primary">المعالم البارزة: </span>
                        <span className="text-gray-700">{Array.isArray(characteristics.landmarks) ? characteristics.landmarks.slice(0, 3).join('، ') : characteristics.landmarks}</span>
                      </li>
                    )}
                    
                    {characteristics.economy && (
                      <li>
                        <span className="font-bold text-primary">النشاط الاقتصادي: </span>
                        <span className="text-gray-700">{Array.isArray(characteristics.economy) ? characteristics.economy.slice(0, 3).join('، ') : characteristics.economy}</span>
                      </li>
                    )}
                    
                    {characteristics.movingChallenges && (
                      <li>
                        <span className="font-bold text-primary">تحديات نقل العفش: </span>
                        <span className="text-gray-700">{Array.isArray(characteristics.movingChallenges) ? characteristics.movingChallenges.slice(0, 2).join('، ') : characteristics.movingChallenges}</span>
                      </li>
                    )}
                  </ul>
                  
                  <div className="mt-6">
                    <Link
                      href={`/${params.city}/furniture-moving-company`}
                      className="block w-full bg-accent hover:bg-accent/90 text-white text-center py-3 rounded-md transition-colors"
                    >
                      عرض شركات نقل العفش
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Moving Tips */}
        <section className="mb-12 bg-gray-50 p-6 rounded-lg">
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">
            نصائح هامة لنقل العفش في {city.arabicName}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {movingTips.map((tip, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <div className="text-accent text-3xl mb-4">
                  <i className={`fas fa-${tip.icon}`}></i>
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">{tip.title}</h3>
                <p className="text-gray-600">{tip.content}</p>
              </div>
            ))}
          </div>
        </section>
        
        {/* Services Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">
            خدمات نقل العفش في {city.arabicName}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {topServices.map((service: any) => (
              <Link
                key={service._id}
                href={`/${params.city}/${service.englishSlug}`}
                className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 text-center"
              >
                <div className="text-accent text-3xl mb-3">
                  <i className="fas fa-truck"></i>
                </div>
                <h3 className="font-bold text-primary hover:text-accent transition-colors">
                  {service.arabicName}
                </h3>
              </Link>
            ))}
          </div>
        </section>
        
        {/* Top Companies Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">
            شركات نقل العفش في {city.arabicName}
          </h2>
          
          <TopCompanies citySlug={params.city} cityName={city.arabicName} />
        </section>
        
        {/* Free Pricing Form Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">
            احصل على تسعير مجاني لنقل العفش في {city.arabicName}
          </h2>
          
          <FreePricingForm initialCitySlug={params.city} />
        </section>
        
        {/* FAQ Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">
            أسئلة شائعة حول نقل العفش في {city.arabicName}
          </h2>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white shadow-md rounded-lg overflow-hidden">
                <div className="p-4 bg-gray-50 font-bold text-primary">
                  {faq.question}
                </div>
                <div className="p-4 text-gray-600">
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
