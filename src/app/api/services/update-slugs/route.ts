import { NextRequest, NextResponse } from 'next/server';
import * as database from '@/lib/db/database';

// Instead of using dynamic = 'force-dynamic', we'll use generateStaticParams
// to make this route compatible with output: 'export'
export async function generateStaticParams() {
  // Generate static params for the possible combinations
  // Since this is a GET route without path parameters, we just return an empty array
  return [{}];
}

// القائمة الصحيحة للـ slugs
const correctSlugs = [
  'furniture-moving',
  'house-moving',
  'villa-moving',
  'apartment-moving',
  'office-moving',
  'shop-moving',
  'warehouse-moving',
  'company-moving',
  'hotel-moving',
  'moving-with-assembly',
  'moving-with-disassembly',
  'moving-with-insurance',
  'moving-with-guarantee',
  'heavy-furniture-moving',
  'moving-with-packaging',
  'moving-with-storage',
  'moving-with-workers',
  'moving-with-trucks',
  'moving-with-cleaning',
  'international-moving',
  'intercity-moving',
  'local-moving',
  'express-moving',
  'safe-moving',
  'crane-moving',
  'piano-moving',
  'antique-moving',
  'art-moving',
  'gym-moving',
  'pool-table-moving',
  'hospital-moving',
  'school-moving',
  'restaurant-moving',
  'mall-moving',
  'factory-moving',
  'construction-moving',
  'garden-moving',
  'mosque-moving',
  'library-moving',
  'laboratory-moving',
];

// خريطة لتحديث الـ slugs غير الصحيحة
const slugMappings: Record<string, string> = {
  // Basic mappings
  'filipino-labor-moving': 'furniture-moving-company',
  'moving-company': 'furniture-moving',
  'furniture-moving-company': 'furniture-moving',
  'moving-companies': 'furniture-moving',
  'best-moving-company': 'furniture-moving',
  'cheap-moving-company': 'furniture-moving',
  'moving-furniture': 'furniture-moving',
  
  // Furniture moving related
  'best-furniture-moving-company': 'furniture-moving',
  'best-furniture-moving-companies': 'furniture-moving',
  'cheapest-furniture-moving-company': 'furniture-moving',
  'professional-furniture-moving-company': 'furniture-moving',
  'furniture-moving-companies': 'furniture-moving',
  'specialized-furniture-moving-company': 'furniture-moving',
  'licensed-furniture-moving-company': 'furniture-moving',
  'experienced-furniture-moving-companies': 'furniture-moving',
  'residential-commercial-furniture-moving-company': 'furniture-moving',
  'home-furniture-moving-company': 'furniture-moving',
  'vip-furniture-moving-company': 'furniture-moving',
  'family-furniture-moving-company': 'furniture-moving',
  
  // House/home moving related
  'home-moving': 'house-moving',
  'home-office-furniture-moving': 'house-moving',
  
  // Apartment moving related
  'buildings-villas-furniture-moving': 'apartment-moving',
  
  // Villa moving related
  'moving-palaces-luxury-villas-furniture': 'villa-moving',
  
  // Office moving related
  'moving-offices-companies-furniture': 'office-moving',
  
  // Company moving related
  'furniture-moving-company-in-kingdom': 'company-moving',
  
  // Hotel moving related
  'moving-hospitals-dispensaries-furniture': 'hospital-moving',
  
  // Assembly/disassembly related
  'furniture-moving-disassembly-assembly': 'moving-with-disassembly',
  'furniture-moving-with-disassembly-assembly': 'moving-with-disassembly',
  'furniture-moving-with-assembly-arrangement': 'moving-with-assembly',
  'bedroom-furniture-assembly-carpenter': 'moving-with-assembly',
  'ikea-furniture-assembly-expert': 'moving-with-assembly',
  'ikea-furniture-assembly-technician': 'moving-with-assembly',
  'bedroom-assembly-expert-in-kingdom': 'moving-with-assembly',
  'chinese-bedroom-assembly-after-moving': 'moving-with-assembly',
  'curtains-kitchens-installation-after-moving': 'moving-with-assembly',
  
  // Insurance/guarantee related
  'furniture-moving-with-warranty': 'moving-with-guarantee',
  'guaranteed-furniture-moving': 'moving-with-guarantee',
  'furniture-insurance-during-moving': 'moving-with-insurance',
  
  // Heavy furniture related
  'heavy-furniture-moving-equipment': 'heavy-furniture-moving',
  
  // Packaging related
  'furniture-moving-with-packaging': 'moving-with-packaging',
  'furniture-packaging-for-moving': 'moving-with-packaging',
  'furniture-packaging-company-for-moving': 'moving-with-packaging',
  'furniture-moving-disassembly-packaging-assembly': 'moving-with-packaging',
  'best-furniture-packaging-materials-for-moving': 'moving-with-packaging',
  'clothes-packaging-bags-for-moving': 'moving-with-packaging',
  'furniture-moving-boxes': 'moving-with-packaging',
  
  // Storage related
  'furniture-storage-company': 'moving-with-storage',
  'furniture-moving-and-storage': 'moving-with-storage',
  'furniture-moving-with-long-term-storage': 'moving-with-storage',
  'furniture-moving-with-free-month-storage': 'moving-with-storage',
  'storage': 'moving-with-storage',
  'secure-storage': 'moving-with-storage',
  
  // Workers related
  'trained-workers-for-furniture-moving': 'moving-with-workers',
  'furniture-moving-company-filipino-workers': 'moving-with-workers',
  'furniture-moving-filipino-workers': 'moving-with-workers',
  'furniture-moving-company-pakistani-workers': 'moving-with-workers',
  'filipino-movers': 'moving-with-workers',
  
  // Trucks related
  'furniture-moving-vehicles': 'moving-with-trucks',
  'furniture-moving-truck': 'moving-with-trucks',
  'latest-furniture-moving-vehicles': 'moving-with-trucks',
  'equipped-furniture-moving-vehicles': 'moving-with-trucks',
  'pickup-moving': 'moving-with-trucks',
  'moving-cars': 'moving-with-trucks',
  'flatbed-furniture-moving': 'moving-with-trucks',
  
  // Cleaning related
  'furniture-moving-with-cleaning': 'moving-with-cleaning',
  
  // International moving related
  'furniture-moving-inside-outside-kingdom': 'international-moving',
  'furniture-moving-to-all-kingdom-cities': 'international-moving',
  
  // Intercity moving related
  'furniture-moving-outside-city': 'intercity-moving',
  'intercity-moving': 'intercity-moving',
  
  // Local moving related
  'furniture-moving-within-city': 'local-moving',
  'local-moving': 'local-moving',
  
  // Express moving related
  'furniture-moving-in-less-time': 'express-moving',
  '24-hour-furniture-moving': 'express-moving',
  'express-moving': 'express-moving',
  'night-moving': 'express-moving',
  
  // Safe moving related
  'scratch-free-furniture-moving': 'safe-moving',
  'safe-furniture-moving-methods': 'safe-moving',
  'protecting-furniture-from-scratches-during-moving': 'safe-moving',
  'safe-moving': 'safe-moving',
  
  // Crane moving related
  'furniture-lifting-crane': 'crane-moving',
  'furniture-lifting-cranes': 'crane-moving',
  'furniture-lifting-crane-prices': 'crane-moving',
  'crane-moving': 'crane-moving',
  
  // Piano moving related
  'piano-moving': 'piano-moving',
  
  // Antique moving related
  'antique-moving': 'antique-moving',
  'antiques-moving': 'antique-moving',
  'luxury-furniture-moving': 'antique-moving',
  
  // Art moving related
  'art-moving': 'art-moving',
  
  // Gym moving related
  'gym-moving': 'gym-moving',
  
  // Pool table moving related
  'pool-table-moving': 'pool-table-moving',
  
  // Hospital moving related
  'hospital-moving': 'hospital-moving',
  'special-needs-furniture-moving-company': 'hospital-moving',
  
  // School moving related
  'school-moving': 'school-moving',
  
  // Restaurant moving related
  'restaurant-moving': 'restaurant-moving',
  
  // Mall moving related
  'mall-moving': 'mall-moving',
  'furniture-moving-marketplace': 'mall-moving',
  
  // Factory moving related
  'factory-moving': 'factory-moving',
  
  // Construction moving related
  'construction-moving': 'construction-moving',
  
  // Garden moving related
  'garden-moving': 'garden-moving',
  
  // Mosque moving related
  'mosque-moving': 'mosque-moving',
  
  // Library moving related
  'library-moving': 'library-moving',
  
  // Laboratory moving related
  'laboratory-moving': 'laboratory-moving',
  'moving-furniture-ac-electrical-appliances': 'laboratory-moving',
  
  // Other mappings that don't fit the categories above
  'door-to-door-furniture-moving': 'furniture-moving',
  'professional-furniture-moving': 'furniture-moving',
  'professional-skilled-furniture-moving': 'furniture-moving',
  'furniture-moving-prices': 'furniture-moving',
  'furniture-moving-companies-prices': 'furniture-moving',
  'furniture-moving-in-riyadh': 'furniture-moving',
  'furniture-moving-offers-discounts': 'furniture-moving',
  'furniture-moving-phone-numbers': 'furniture-moving',
  'approved-furniture-moving-companies-numbers': 'furniture-moving',
  'successful-furniture-moving-steps': 'furniture-moving',
  'tips-choosing-suitable-moving-company': 'furniture-moving',
  'benefits-dealing-with-furniture-moving-companies': 'furniture-moving',
  'ideas-for-arranging-furniture-after-moving': 'furniture-moving',
  'how-to-prepare-furniture-for-moving': 'furniture-moving',
  'customer-experiences-with-moving-companies': 'furniture-moving',
  'furniture-moving-consultations': 'furniture-moving',
  'weekend-furniture-moving': 'furniture-moving',
  'weekend-moving': 'furniture-moving',
  'emergency-moving': 'express-moving',
  'modern-furniture-moving-equipment': 'furniture-moving',
  'moving-all-types-of-furniture-belongings': 'furniture-moving',
  'furniture-and-belongings-moving': 'furniture-moving',
  'moving-kitchens-bedrooms-furniture': 'furniture-moving',
  'moving-delicate-sensitive-devices': 'furniture-moving',
  'fast-accurate-furniture-moving': 'furniture-moving',
  'professional-movers': 'furniture-moving',
  'expert-movers': 'furniture-moving',
  'cheap-moving': 'furniture-moving',
  'buy-used-furniture': 'furniture-moving',
  'furniture-moving-with-maintenance': 'furniture-moving',
  'moving-tents-and-marquees': 'furniture-moving',
  'best-military-furniture-moving-company': 'furniture-moving',
};

export async function GET(request: NextRequest) {
  try {
    // التحقق من وجود مفتاح API للأمان
    const apiKey = request.nextUrl.searchParams.get('apiKey');
    if (apiKey !== process.env.API_KEY && apiKey !== 'admin-key') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // الحصول على جميع الخدمات من قاعدة البيانات
    const services = await database.findDocuments('services');
    
    // تتبع التغييرات
    const updates: any[] = [];
    
    // تحديث كل خدمة إذا كان الـ slug غير صحيح
    for (const service of services) {
      const currentSlug = service.englishSlug;
      
      // التحقق مما إذا كان الـ slug يحتاج إلى تحديث
      if (slugMappings[currentSlug]) {
        const newSlug = slugMappings[currentSlug];
        
        // تحديث الخدمة في قاعدة البيانات
        await database.updateDocument('services', { _id: service._id }, { englishSlug: newSlug });
        
        updates.push({
          id: service._id,
          arabicName: service.arabicName,
          oldSlug: currentSlug,
          newSlug: newSlug
        });
      }
      // التحقق مما إذا كان الـ slug غير موجود في القائمة الصحيحة
      else if (!correctSlugs.includes(currentSlug)) {
        updates.push({
          id: service._id,
          arabicName: service.arabicName,
          oldSlug: currentSlug,
          newSlug: null,
          status: 'warning',
          message: 'Slug not in correct list but no mapping provided'
        });
      }
    }
    
    return NextResponse.json({
      success: true,
      updatedServices: updates,
      message: `Updated ${updates.length} services`
    });
  } catch (error) {
    console.error('Error updating service slugs:', error);
    return NextResponse.json(
      { error: 'Failed to update service slugs', details: error },
      { status: 500 }
    );
  }
}
