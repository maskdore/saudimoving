import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { validateContent, sanitizeContent } from '@/lib/content-filter';

// مسار حفظ ملفات التقييمات
const REVIEWS_DIR = path.join(process.cwd(), 'data', 'reviews');

// التأكد من وجود مجلد التقييمات
if (!fs.existsSync(REVIEWS_DIR)) {
  fs.mkdirSync(REVIEWS_DIR, { recursive: true });
}

/**
 * الحصول على التقييمات لمدينة معينة
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const citySlug = searchParams.get('city');
    
    if (!citySlug) {
      return NextResponse.json(
        { success: false, message: 'يجب تحديد المدينة' },
        { status: 400 }
      );
    }
    
    // مسار ملف التقييمات للمدينة
    const reviewsFilePath = path.join(REVIEWS_DIR, `${citySlug}_reviews.json`);
    
    // التحقق من وجود الملف
    if (!fs.existsSync(reviewsFilePath)) {
      // إذا لم يكن الملف موجودًا، إنشاء ملف فارغ
      fs.writeFileSync(reviewsFilePath, JSON.stringify({ reviews: [] }));
      return NextResponse.json({ success: true, reviews: [] });
    }
    
    // قراءة ملف التقييمات
    const reviewsData = fs.readFileSync(reviewsFilePath, 'utf-8');
    const reviews = JSON.parse(reviewsData);
    
    return NextResponse.json({ success: true, ...reviews });
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return NextResponse.json(
      { success: false, message: 'حدث خطأ أثناء جلب التقييمات' },
      { status: 500 }
    );
  }
}

/**
 * إضافة تقييم جديد
 */
export async function POST(request: NextRequest) {
  try {
    const { citySlug, review } = await request.json();
    
    if (!citySlug || !review) {
      return NextResponse.json(
        { success: false, message: 'بيانات غير كاملة' },
        { status: 400 }
      );
    }
    
    // التحقق من محتوى التقييم
    const contentValidation = validateContent(review.content);
    if (!contentValidation.isValid) {
      return NextResponse.json(
        { success: false, message: contentValidation.reason },
        { status: 400 }
      );
    }
    
    // تنظيف محتوى التقييم
    review.content = sanitizeContent(review.content);
    
    // إضافة معرف فريد وتاريخ الإنشاء
    const newReview = {
      ...review,
      id: `review_${Date.now()}`,
      created_at: new Date().toISOString(),
    };
    
    // مسار ملف التقييمات للمدينة
    const reviewsFilePath = path.join(REVIEWS_DIR, `${citySlug}_reviews.json`);
    
    // قراءة ملف التقييمات الحالي أو إنشاء ملف جديد
    let reviews: { reviews: any[] } = { reviews: [] };
    if (fs.existsSync(reviewsFilePath)) {
      const reviewsData = fs.readFileSync(reviewsFilePath, 'utf-8');
      reviews = JSON.parse(reviewsData);
    }
    
    // إضافة التقييم الجديد
    reviews.reviews.push(newReview);
    
    // حفظ التقييمات
    fs.writeFileSync(reviewsFilePath, JSON.stringify(reviews, null, 2));
    
    return NextResponse.json({
      success: true,
      message: 'تم إضافة التقييم بنجاح',
      review: newReview,
    });
  } catch (error) {
    console.error('Error adding review:', error);
    return NextResponse.json(
      { success: false, message: 'حدث خطأ أثناء إضافة التقييم' },
      { status: 500 }
    );
  }
}

/**
 * إضافة رد على تقييم
 */
export async function PUT(request: NextRequest) {
  try {
    const { citySlug, reviewId, reply } = await request.json();
    
    if (!citySlug || !reviewId || !reply) {
      return NextResponse.json(
        { success: false, message: 'بيانات غير كاملة' },
        { status: 400 }
      );
    }
    
    // التحقق من محتوى الرد
    const contentValidation = validateContent(reply.content);
    if (!contentValidation.isValid) {
      return NextResponse.json(
        { success: false, message: contentValidation.reason },
        { status: 400 }
      );
    }
    
    // تنظيف محتوى الرد
    reply.content = sanitizeContent(reply.content);
    
    // مسار ملف التقييمات للمدينة
    const reviewsFilePath = path.join(REVIEWS_DIR, `${citySlug}_reviews.json`);
    
    // التحقق من وجود الملف
    if (!fs.existsSync(reviewsFilePath)) {
      return NextResponse.json(
        { success: false, message: 'لم يتم العثور على التقييمات' },
        { status: 404 }
      );
    }
    
    // قراءة ملف التقييمات
    const reviewsData = fs.readFileSync(reviewsFilePath, 'utf-8');
    const reviews = JSON.parse(reviewsData);
    
    // البحث عن التقييم
    const reviewIndex = reviews.reviews.findIndex((r: any) => r.id === reviewId);
    if (reviewIndex === -1) {
      return NextResponse.json(
        { success: false, message: 'لم يتم العثور على التقييم' },
        { status: 404 }
      );
    }
    
    // إضافة معرف فريد وتاريخ الإنشاء للرد
    const newReply = {
      ...reply,
      id: `reply_${Date.now()}`,
      created_at: new Date().toISOString(),
    };
    
    // إضافة الرد إلى التقييم
    if (!reviews.reviews[reviewIndex].replies) {
      reviews.reviews[reviewIndex].replies = [];
    }
    
    reviews.reviews[reviewIndex].replies.push(newReply);
    reviews.reviews[reviewIndex].reply_count = (reviews.reviews[reviewIndex].reply_count || 0) + 1;
    
    // حفظ التقييمات
    fs.writeFileSync(reviewsFilePath, JSON.stringify(reviews, null, 2));
    
    return NextResponse.json({
      success: true,
      message: 'تم إضافة الرد بنجاح',
      reply: newReply,
    });
  } catch (error) {
    console.error('Error adding reply:', error);
    return NextResponse.json(
      { success: false, message: 'حدث خطأ أثناء إضافة الرد' },
      { status: 500 }
    );
  }
}

/**
 * تحديث تفاعلات التقييم (إعجاب، عدم إعجاب)
 */
export async function PATCH(request: NextRequest) {
  try {
    const { citySlug, reviewId, reaction, value } = await request.json();
    
    if (!citySlug || !reviewId || !reaction || value === undefined) {
      return NextResponse.json(
        { success: false, message: 'بيانات غير كاملة' },
        { status: 400 }
      );
    }
    
    // التحقق من نوع التفاعل
    if (reaction !== 'like' && reaction !== 'dislike') {
      return NextResponse.json(
        { success: false, message: 'نوع تفاعل غير صالح' },
        { status: 400 }
      );
    }
    
    // مسار ملف التقييمات للمدينة
    const reviewsFilePath = path.join(REVIEWS_DIR, `${citySlug}_reviews.json`);
    
    // التحقق من وجود الملف
    if (!fs.existsSync(reviewsFilePath)) {
      return NextResponse.json(
        { success: false, message: 'لم يتم العثور على التقييمات' },
        { status: 404 }
      );
    }
    
    // قراءة ملف التقييمات
    const reviewsData = fs.readFileSync(reviewsFilePath, 'utf-8');
    const reviews = JSON.parse(reviewsData);
    
    // البحث عن التقييم
    const reviewIndex = reviews.reviews.findIndex((r: any) => r.id === reviewId);
    if (reviewIndex === -1) {
      return NextResponse.json(
        { success: false, message: 'لم يتم العثور على التقييم' },
        { status: 404 }
      );
    }
    
    // التأكد من وجود كائن التفاعلات
    if (!reviews.reviews[reviewIndex].reactions) {
      reviews.reviews[reviewIndex].reactions = { like: 0, dislike: 0 };
    }
    
    // تحديث عدد التفاعلات
    reviews.reviews[reviewIndex].reactions[reaction] = Math.max(
      0,
      (reviews.reviews[reviewIndex].reactions[reaction] || 0) + (value ? 1 : -1)
    );
    
    // حفظ التقييمات
    fs.writeFileSync(reviewsFilePath, JSON.stringify(reviews, null, 2));
    
    return NextResponse.json({
      success: true,
      message: 'تم تحديث التفاعل بنجاح',
      reactions: reviews.reviews[reviewIndex].reactions,
    });
  } catch (error) {
    console.error('Error updating reaction:', error);
    return NextResponse.json(
      { success: false, message: 'حدث خطأ أثناء تحديث التفاعل' },
      { status: 500 }
    );
  }
}
