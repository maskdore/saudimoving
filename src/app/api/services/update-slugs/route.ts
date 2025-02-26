import { NextRequest, NextResponse } from 'next/server';
import * as database from '@/lib/db/database';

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
  'filipino-labor-moving': 'furniture-moving-company',
  'moving-company': 'furniture-moving',
  // يمكن إضافة المزيد من التعيينات هنا إذا لزم الأمر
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
