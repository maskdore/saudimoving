'use client';

import { PhoneIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/solid';

export default function CompanyPromoCard() {
  return (
    <div className="bg-gradient-to-r from-blue-500 to-primary text-white rounded-lg shadow-lg p-6 my-8 text-center transform transition-transform hover:scale-105">
      <div className="flex flex-col items-center justify-center space-y-4">
        <div className="bg-white rounded-full p-4 shadow-md">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold">احصل على عروض أسعار مجانية</h3>
        <p className="text-lg">نوفر لك أفضل عروض الأسعار من شركات نقل العفش المعتمدة</p>
        
        <div className="bg-white text-primary p-5 rounded-lg w-full shadow-md max-w-md mx-auto">
          <div className="flex flex-col">
            <div className="text-center mb-3">
              <h3 className="text-xl font-bold">البيت المثالى</h3>
              <div className="flex justify-center items-center mt-2 space-x-2 rtl:space-x-reverse">
                <a href="tel:+966543654700" className="flex items-center bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition-colors">
                  <PhoneIcon className="h-5 w-5 ml-1" />
                  <span>اتصل</span>
                </a>
                <a href="https://wa.me/966543654700?text=السلام عليكم، أريد الاستفسار عن خدمات نقل العفش. كم تكلفة النقل وما هي الخدمات المتاحة؟" target="_blank" rel="noopener noreferrer" className="flex items-center bg-green-500 text-white px-4 py-2 rounded-full hover:bg-green-600 transition-colors">
                  <ChatBubbleLeftRightIcon className="h-5 w-5 ml-1" />
                  <span>واتساب</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <a 
          href="tel:+966543654700" 
          className="bg-yellow-400 hover:bg-yellow-500 text-primary font-bold py-3 px-6 rounded-full shadow-md transition-colors mt-2 flex items-center"
        >
          <span>احصل على تسعير مجاني الآن</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </a>
      </div>
    </div>
  );
} 