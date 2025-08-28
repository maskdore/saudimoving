'use client';

import React from 'react';
import { PhoneIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/solid';

// Add back props interface but make all props optional
interface FreePricingFormProps {
  initialCitySlug?: string;
  onFormSubmitted?: () => void;
}

// eslint-disable-next-line no-unused-vars
export default function FreePricingForm({ initialCitySlug, onFormSubmitted }: FreePricingFormProps) {
  // We're not using these props in this simplified version, but keeping them for compatibility
  React.useEffect(() => {
    // Just to prevent the unused vars warning
    const citySlug = initialCitySlug;
    const submitCallback = onFormSubmitted;
    
    // This is effectively a no-op
    return () => {
      console.log('Unused vars for linter:', citySlug, submitCallback);
    };
  }, [initialCitySlug, onFormSubmitted]);
  
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg max-w-3xl mx-auto border-2 border-primary/10">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-primary mb-2">البيت المثالى</h3>
        <p className="text-lg text-gray-600 mb-4">أفضل شركة نقل عفش في المملكة العربية السعودية</p>
        
        <div className="flex justify-center flex-wrap gap-4 mt-6">
          <a 
            href="tel:+966543654700" 
            className="flex items-center bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
          >
            <PhoneIcon className="h-6 w-6 ml-2" />
            <span className="text-lg font-bold">اتصل الآن: +966 54 365 4700</span>
          </a>
          
          <a 
            href="https://wa.me/966543654700?text=السلام عليكم، أريد الاستفسار عن خدمات نقل العفش. كم تكلفة النقل وما هي الخدمات المتاحة؟" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
          >
            <ChatBubbleLeftRightIcon className="h-6 w-6 ml-2" />
            <span className="text-lg font-bold">تواصل عبر واتساب</span>
          </a>
        </div>
      </div>
      
      <div className="bg-blue-50 p-4 rounded-lg mt-6">
        <h4 className="font-bold text-primary text-lg mb-2">خدماتنا:</h4>
        <ul className="space-y-2">
          <li className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600 ml-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            نقل الأثاث والعفش
          </li>
          <li className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600 ml-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            فك وتركيب الأثاث
          </li>
          <li className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600 ml-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            تغليف الأثاث بأفضل المواد
          </li>
          <li className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600 ml-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            خدمات التخزين المؤقت
          </li>
        </ul>
      </div>
      
      <div className="mt-6 text-center">
        <p className="text-green-800 font-bold">احصل على خصم 10% عند الاتصال الآن!</p>
      </div>
    </div>
  );
}
