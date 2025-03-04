'use client';

import SimplePricingPopup from '@/components/ui/SimplePricingPopup';

export default function ShowPopupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full text-center">
        <h1 className="text-2xl font-cairo font-bold mb-4">نافذة التسعير المجاني</h1>
        <p className="text-gray-600 mb-6">ستظهر نافذة التسعير المجاني تلقائيًا. إذا لم تظهر، انقر على الزر أدناه.</p>
        <button 
          onClick={() => {
            // إعادة تعيين حالة النافذة المنبثقة في localStorage
            localStorage.removeItem('pricingPopupClosed');
            localStorage.removeItem('pricingFormSubmitted');
            // إعادة تحميل الصفحة
            window.location.reload();
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          إظهار نافذة التسعير
        </button>
      </div>
      <SimplePricingPopup forceShow={true} />
    </div>
  );
}
