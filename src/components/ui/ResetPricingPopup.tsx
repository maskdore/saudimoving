'use client';

import { useEffect } from 'react';

export default function ResetPricingPopup() {
  useEffect(() => {
    // إعادة تعيين حالة النافذة المنبثقة في localStorage
    localStorage.removeItem('pricingPopupClosed');
    localStorage.removeItem('pricingFormSubmitted');
    
    // إعادة تحميل الصفحة لإظهار النافذة المنبثقة
    window.location.reload();
  }, []);
  
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[9999]">
      <div className="bg-white p-6 rounded-lg shadow-xl">
        <p className="text-lg font-cairo font-bold mb-4">جاري إعادة تعيين النافذة المنبثقة...</p>
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
      </div>
    </div>
  );
}
