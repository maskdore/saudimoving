'use client';

import { useState, useEffect } from 'react';
import FreePricingForm from './FreePricingForm';

export default function PricingPopup() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // التحقق مما إذا كان المستخدم قد أغلق البوب أب من قبل
    const hasClosedPopup = localStorage.getItem('hasClosedPricingPopup');
    
    // عرض البوب أب بعد 30 ثانية فقط إذا لم يغلقه المستخدم من قبل
    if (!hasClosedPopup) {
      const timer = setTimeout(() => {
        console.log('Attempting to show popup');
        setIsVisible(true);
      }, 30000); // 30 seconds
      
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    // تخزين حالة إغلاق البوب أب في localStorage
    localStorage.setItem('hasClosedPricingPopup', 'true');
  };

  // دائمًا قم بتقديم المكون، ولكن مع تنسيق مختلف بناءً على حالة الرؤية
  return (
    <div 
      className={`fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm transition-all duration-500 ${
        isVisible ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}
    >
      <div 
        className="relative bg-white rounded-lg shadow-xl max-w-2xl w-full mx-auto overflow-hidden animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* زر الإغلاق */}
        <button 
          onClick={handleClose}
          className="absolute top-3 left-3 text-gray-500 hover:text-gray-700 transition-colors z-10"
          aria-label="إغلاق"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-6 w-6" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M6 18L18 6M6 6l12 12" 
            />
          </svg>
        </button>

        {/* رأس البوب أب */}
        <div className="bg-gradient-to-r from-primary to-secondary text-white p-6 text-center">
          <h2 className="text-2xl font-bold mb-2">احصل على تسعير مجاني لخدمات نقل العفش</h2>
          <p className="text-lg">نوفر لك أفضل عروض الأسعار من شركات نقل العفش المعتمدة</p>
        </div>

        {/* محتوى البوب أب */}
        <div className="p-6">
          <div className="mb-4 text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-yellow-100 text-yellow-800 p-3 rounded-full">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-8 w-8" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
                  />
                </svg>
              </div>
            </div>
            <p className="text-gray-700 mb-2">
              املأ النموذج أدناه للحصول على عروض أسعار مجانية من أفضل شركات نقل العفش
            </p>
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">أسعار تنافسية</span>
              <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">شركات معتمدة</span>
              <span className="bg-purple-100 text-purple-800 text-xs font-medium px-2.5 py-0.5 rounded">خدمة ممتازة</span>
              <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded">ضمان الجودة</span>
            </div>
          </div>

          {/* نموذج التسعير */}
          <FreePricingForm />
        </div>

        {/* تذييل البوب أب */}
        <div className="bg-gray-50 p-4 text-center text-sm text-gray-500 border-t">
          نحن نحترم خصوصيتك ولن نشارك بياناتك مع أي طرف ثالث
        </div>
      </div>

      {/* خلفية قابلة للنقر لإغلاق البوب أب */}
      <div 
        className="absolute inset-0 z-[-1]" 
        onClick={handleClose}
        aria-hidden="true"
      />
    </div>
  );
}
