/**
 * وظائف فلترة المحتوى للتقييمات والردود
 * تتضمن فلترة الكلمات المسيئة والروابط وأرقام الهواتف
 */

// قائمة الكلمات المسيئة (يمكن توسيعها حسب الحاجة)
const offensiveWords = [
  // كلمات عربية مسيئة
  'غبي', 'أحمق', 'حقير', 'سخيف', 'تافه', 'لعنة', 'كلب', 'حمار', 'خنزير',
  'حيوان', 'وسخ', 'قذر', 'زبالة', 'نجس', 'فاسد', 'منحط', 'ساقط', 'عاهرة',
  'شرموطة', 'قحبة', 'منيوك', 'خول', 'لوطي', 'شاذ', 'متخلف', 'معتوه',
  
  // كلمات إنجليزية مسيئة
  'stupid', 'idiot', 'fool', 'dumb', 'moron', 'damn', 'shit', 'fuck', 'bitch',
  'asshole', 'bastard', 'cunt', 'dick', 'pussy', 'whore', 'slut', 'retard',
];

// نمط للكشف عن الروابط
const URL_PATTERN = /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/gi;

// نمط للكشف عن أرقام الهواتف السعودية
const SAUDI_PHONE_PATTERN = /(\+9665\d{8}|05\d{8}|5\d{8})/g;

// نمط للكشف عن أرقام الهواتف الدولية
const INTERNATIONAL_PHONE_PATTERN = /(\+\d{1,3}[-\s]?)?\(?\d{3}\)?[-\s]?\d{3}[-\s]?\d{4}/g;

/**
 * فحص النص للكشف عن الكلمات المسيئة
 * @param text النص المراد فحصه
 * @returns true إذا كان النص يحتوي على كلمات مسيئة، false إذا كان النص نظيفًا
 */
export function containsOffensiveWords(text: string): boolean {
  if (!text) return false;
  
  const lowerText = text.toLowerCase();
  
  return offensiveWords.some(word => {
    // البحث عن الكلمة كاملة (وليس كجزء من كلمة أخرى)
    const regex = new RegExp(`\\b${word}\\b`, 'i');
    return regex.test(lowerText);
  });
}

/**
 * فحص النص للكشف عن الروابط
 * @param text النص المراد فحصه
 * @returns true إذا كان النص يحتوي على روابط، false إذا كان النص لا يحتوي على روابط
 */
export function containsUrls(text: string): boolean {
  if (!text) return false;
  
  return URL_PATTERN.test(text);
}

/**
 * فحص النص للكشف عن أرقام الهواتف
 * @param text النص المراد فحصه
 * @returns true إذا كان النص يحتوي على أرقام هواتف، false إذا كان النص لا يحتوي على أرقام هواتف
 */
export function containsPhoneNumbers(text: string): boolean {
  if (!text) return false;
  
  return SAUDI_PHONE_PATTERN.test(text) || INTERNATIONAL_PHONE_PATTERN.test(text);
}

/**
 * فحص النص للكشف عن أي محتوى غير مسموح به (كلمات مسيئة، روابط، أرقام هواتف)
 * @param text النص المراد فحصه
 * @returns كائن يحتوي على نتيجة الفحص وسبب الرفض إن وجد
 */
export function validateContent(text: string): { isValid: boolean; reason?: string } {
  if (!text) return { isValid: true };
  
  if (containsOffensiveWords(text)) {
    return { 
      isValid: false, 
      reason: 'يحتوي النص على كلمات غير لائقة. يرجى تعديل المحتوى.' 
    };
  }
  
  if (containsUrls(text)) {
    return { 
      isValid: false, 
      reason: 'لا يسمح بإضافة روابط في التقييمات أو الردود.' 
    };
  }
  
  if (containsPhoneNumbers(text)) {
    return { 
      isValid: false, 
      reason: 'لا يسمح بإضافة أرقام هواتف في التقييمات أو الردود.' 
    };
  }
  
  return { isValid: true };
}

/**
 * تنظيف النص من المحتوى غير المسموح به
 * @param text النص المراد تنظيفه
 * @returns النص بعد التنظيف
 */
export function sanitizeContent(text: string): string {
  if (!text) return '';
  
  // استبدال الكلمات المسيئة بنجوم
  let sanitized = text;
  offensiveWords.forEach(word => {
    const regex = new RegExp(`\\b${word}\\b`, 'gi');
    sanitized = sanitized.replace(regex, '*'.repeat(word.length));
  });
  
  // إزالة الروابط
  sanitized = sanitized.replace(URL_PATTERN, '[تم حذف الرابط]');
  
  // إزالة أرقام الهواتف
  sanitized = sanitized.replace(SAUDI_PHONE_PATTERN, '[تم حذف رقم الهاتف]');
  sanitized = sanitized.replace(INTERNATIONAL_PHONE_PATTERN, '[تم حذف رقم الهاتف]');
  
  return sanitized;
}
