'use client';

import { useState, useEffect } from 'react';
import FreePricingForm from './FreePricingForm';

export default function SimplePricingPopup() {
  const [isVisible, setIsVisible] = useState(false); // تعيين القيمة الافتراضية إلى false لعدم إظهار البوب أب فورًا
  const [hasClosedBefore, setHasClosedBefore] = useState(false);

  // تحقق من حالة الإغلاق المخزنة في localStorage وإعداد المؤقت
  useEffect(() => {
    // تحقق من localStorage عند تحميل المكون
    const hasClosedBeforeValue = localStorage.getItem('pricingPopupClosed');
    console.log('Initial pricingPopupClosed value:', hasClosedBeforeValue);
    
    if (hasClosedBeforeValue === 'true') {
      console.log('Popup was closed before, not showing again');
      setHasClosedBefore(true);
      return; // لا تظهر البوب أب إذا تم إغلاقه من قبل
    }
    
    // تحقق من حالة إرسال النموذج
    const formSubmitted = localStorage.getItem('pricingFormSubmitted');
    console.log('Form submitted value:', formSubmitted);
    
    if (formSubmitted === 'true') {
      console.log('Form was submitted before, not showing popup');
      return; // لا تظهر البوب أب إذا تم إرسال النموذج بنجاح
    }
    
    console.log('Setting up timer to show popup after 30 seconds');
    // إظهار البوب أب بعد 30 ثانية فقط إذا لم يغلقه المستخدم من قبل
    const timer = setTimeout(() => {
      console.log('Showing pricing popup after 30 seconds');
      // تحقق مرة أخرى من localStorage قبل إظهار البوب أب
      // هذا للتأكد من أن المستخدم لم يقم بإغلاق البوب أب في نافذة أخرى
      const currentClosedValue = localStorage.getItem('pricingPopupClosed');
      const currentSubmittedValue = localStorage.getItem('pricingFormSubmitted');
      
      if (currentClosedValue !== 'true' && currentSubmittedValue !== 'true') {
        setIsVisible(true);
      } else {
        console.log('Not showing popup because it was closed or form was submitted in another tab/window');
      }
    }, 30000); // 30 seconds
    
    return () => {
      console.log('Clearing popup timer');
      clearTimeout(timer);
    };
  }, []);

  // دالة لإغلاق البوب أب وتخزين حالة الإغلاق
  const handleClose = () => {
    console.log('Closing popup and setting localStorage');
    setIsVisible(false);
    setHasClosedBefore(true);
    localStorage.setItem('pricingPopupClosed', 'true');
    console.log('Popup closed, localStorage updated');
  };

  // إذا تم إغلاق البوب أب من قبل، لا تظهره مرة أخرى
  if (hasClosedBefore || !isVisible) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        padding: '1rem',
        overflowY: 'auto' // السماح بالتمرير إذا كان المحتوى أطول من الشاشة
      }}
    >
      <div 
        style={{
          backgroundColor: 'white',
          borderRadius: '0.5rem',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          width: '100%',
          maxWidth: '42rem',
          position: 'relative',
          overflow: 'auto', // السماح بالتمرير داخل البوب أب
          maxHeight: '90vh', // تحديد الارتفاع الأقصى بنسبة من ارتفاع الشاشة
          margin: 'auto' // توسيط البوب أب
        }}
      >
        {/* زر الإغلاق */}
        <button 
          onClick={handleClose}
          style={{
            position: 'absolute',
            top: '0.75rem',
            left: '0.75rem',
            backgroundColor: 'transparent',
            border: 'none',
            cursor: 'pointer',
            zIndex: 10
          }}
          aria-label="إغلاق"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        {/* رأس البوب أب */}
        <div 
          style={{
            background: 'linear-gradient(to right, #1e40af, #3b82f6)',
            color: 'white',
            padding: '1.5rem',
            textAlign: 'center'
          }}
        >
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
            احصل على تسعير مجاني لخدمات نقل العفش
          </h2>
          <p style={{ fontSize: '1.125rem' }}>
            نوفر لك أفضل عروض الأسعار من شركات نقل العفش المعتمدة
          </p>
        </div>

        {/* محتوى البوب أب */}
        <div style={{ padding: '1.5rem' }}>
          <div style={{ marginBottom: '1rem', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
              <div style={{ 
                backgroundColor: '#fef9c3', 
                color: '#854d0e', 
                padding: '0.75rem', 
                borderRadius: '9999px' 
              }}>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="32" 
                  height="32" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M12 6v6l4 2"></path>
                </svg>
              </div>
            </div>
            <p style={{ color: '#374151', marginBottom: '0.5rem' }}>
              املأ النموذج أدناه للحصول على عروض أسعار مجانية من أفضل شركات نقل العفش
            </p>
            <div style={{ 
              display: 'flex', 
              flexWrap: 'wrap', 
              justifyContent: 'center', 
              gap: '0.5rem', 
              marginBottom: '1rem' 
            }}>
              <span style={{ 
                backgroundColor: '#dcfce7', 
                color: '#166534', 
                fontSize: '0.75rem', 
                fontWeight: '500', 
                padding: '0.25rem 0.625rem', 
                borderRadius: '0.25rem' 
              }}>أسعار تنافسية</span>
              <span style={{ 
                backgroundColor: '#dbeafe', 
                color: '#1e40af', 
                fontSize: '0.75rem', 
                fontWeight: '500', 
                padding: '0.25rem 0.625rem', 
                borderRadius: '0.25rem' 
              }}>شركات معتمدة</span>
              <span style={{ 
                backgroundColor: '#f3e8ff', 
                color: '#6b21a8', 
                fontSize: '0.75rem', 
                fontWeight: '500', 
                padding: '0.25rem 0.625rem', 
                borderRadius: '0.25rem' 
              }}>خدمة ممتازة</span>
              <span style={{ 
                backgroundColor: '#fef9c3', 
                color: '#854d0e', 
                fontSize: '0.75rem', 
                fontWeight: '500', 
                padding: '0.25rem 0.625rem', 
                borderRadius: '0.25rem' 
              }}>ضمان الجودة</span>
            </div>
          </div>

          {/* نموذج التسعير */}
          <FreePricingForm onFormSubmitted={handleClose} />
        </div>

        {/* تذييل البوب أب */}
        <div style={{ 
          backgroundColor: '#f9fafb', 
          padding: '1rem', 
          textAlign: 'center', 
          fontSize: '0.875rem', 
          color: '#6b7280', 
          borderTop: '1px solid #e5e7eb' 
        }}>
          نحن نحترم خصوصيتك ولن نشارك بياناتك مع أي طرف ثالث
        </div>
      </div>

      {/* خلفية قابلة للنقر لإغلاق البوب أب */}
      <div 
        onClick={handleClose}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: -1
        }}
      />
    </div>
  );
}
