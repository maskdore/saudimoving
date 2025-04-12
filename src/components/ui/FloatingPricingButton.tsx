'use client';

import { useState, useEffect, useRef } from 'react';

export default function FloatingPricingButton() {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isClosed, setIsClosed] = useState(false);
  const buttonRef = useRef(null);

  // تتبع موقع التمرير وإظهار الزر عند الابتعاد عن نموذج التسعير
  useEffect(() => {
    // استرجاع وقت الإغلاق من التخزين المحلي
    const storedClosedTime = localStorage.getItem('pricingButtonClosedTime');
    
    if (storedClosedTime) {
      const closedTime = parseInt(storedClosedTime, 10);
      const currentTime = new Date().getTime();
      const timeDifference = currentTime - closedTime;
      
      // إذا مر أقل من 30 دقيقة منذ الإغلاق، استمر في إخفاء الزر
      // وإلا أظهره مرة أخرى (30 دقيقة = 1800000 مللي ثانية)
      if (timeDifference < 1800000) {
        setIsClosed(true);
      }
    }

    const handleScroll = () => {
      const pricingForm = document.getElementById('pricing-form');
      if (pricingForm) {
        const formRect = pricingForm.getBoundingClientRect();
        const isFormVisible = 
          formRect.top < window.innerHeight && 
          formRect.bottom > 0;
        
        // إظهار الزر عندما يكون النموذج غير مرئي أو بعيد عن منتصف الشاشة
        setIsVisible(!isFormVisible || (formRect.top < -300 || formRect.bottom > window.innerHeight + 300));
      } else {
        setIsVisible(true);
      }
    };

    // تأخير ظهور الزر لبضع ثوان بعد تحميل الصفحة
    const initialTimer = setTimeout(() => {
      handleScroll();
      window.addEventListener('scroll', handleScroll);
    }, 2000);

    // تشغيل الأنيميشن كل 5 ثوان
    const animationTimer = setInterval(() => {
      if (isVisible && !isClosed) {
        setIsAnimating(true);
        setTimeout(() => setIsAnimating(false), 1000);
      }
    }, 5000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(animationTimer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isVisible, isClosed]);

  const scrollToForm = () => {
    const form = document.getElementById('pricing-form');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsClosed(true);
    // تخزين وقت الإغلاق بدلاً من حالة الإغلاق فقط
    localStorage.setItem('pricingButtonClosedTime', new Date().getTime().toString());
  };

  if (!isVisible || isClosed) return null;

  return (
    <div 
      ref={buttonRef}
      className={`fixed right-0 top-1/2 transform -translate-y-1/2 z-50 transition-all duration-500 ${
        isAnimating ? 'scale-110' : 'scale-100'
      }`}
    >
      <div className="relative">
        <button
          onClick={scrollToForm}
          className="flex flex-col items-center bg-gradient-to-r from-primary to-secondary text-white py-3 px-3 rounded-l-lg shadow-lg hover:shadow-xl transition-all duration-300 group"
          aria-label="احصل على تسعير مجاني"
        >
          <div className="relative mb-2">
            {/* أيقونة أصغر */}
            <div className="relative">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-10 w-10 text-white" 
                viewBox="0 0 24 24" 
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
                <path d="M16 16l-4-2" />
                <path d="M8 16l4-2" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white text-lg font-bold">$</span>
              </div>
            </div>
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-yellow-500"></span>
            </span>
          </div>
          <div className="text-base font-bold text-center whitespace-nowrap">
            احصل على<br/>تسعير مجاني
          </div>
        </button>
        
        {/* زر الإغلاق */}
        <button 
          onClick={handleClose}
          className="absolute -top-2 -left-2 bg-gray-800 text-white rounded-full w-5 h-5 flex items-center justify-center shadow-md hover:bg-gray-700 transition-colors"
          aria-label="إغلاق"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-3 w-3" 
            viewBox="0 0 20 20" 
            fill="currentColor"
          >
            <path 
              fillRule="evenodd" 
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" 
              clipRule="evenodd" 
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
