'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';

// Component that uses useSearchParams, wrapped in Suspense
function AuthErrorContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    const error = searchParams.get('error');
    
    if (error) {
      switch (error) {
        case 'AccessDenied':
          setErrorMessage('تم رفض الوصول. لا تملك الصلاحيات الكافية.');
          break;
        case 'Verification':
          setErrorMessage('لم يتم التحقق من البريد الإلكتروني. يرجى التحقق من بريدك الإلكتروني.');
          break;
        case 'OAuthSignin':
        case 'OAuthCallback':
        case 'OAuthCreateAccount':
        case 'EmailCreateAccount':
        case 'Callback':
          setErrorMessage('حدث خطأ أثناء محاولة تسجيل الدخول. يرجى المحاولة مرة أخرى.');
          break;
        case 'OAuthAccountNotLinked':
          setErrorMessage('لتأكيد هويتك، يرجى تسجيل الدخول بنفس الحساب الذي استخدمته في البداية.');
          break;
        case 'EmailSignin':
          setErrorMessage('فشل في إرسال رابط تسجيل الدخول. يرجى التحقق من عنوان البريد الإلكتروني.');
          break;
        case 'CredentialsSignin':
          setErrorMessage('فشل تسجيل الدخول. يرجى التحقق من بيانات الاعتماد الخاصة بك.');
          break;
        case 'SessionRequired':
          setErrorMessage('يجب تسجيل الدخول للوصول إلى هذه الصفحة.');
          break;
        default:
          setErrorMessage('حدث خطأ غير معروف أثناء المصادقة. يرجى المحاولة مرة أخرى.');
      }
    } else {
      setErrorMessage('حدث خطأ غير معروف أثناء المصادقة. يرجى المحاولة مرة أخرى.');
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <Image
            src="/saudimoving_logo.png"
            alt="Saudi Moving Logo"
            width={150}
            height={150}
            className="mx-auto"
          />
          <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">
            خطأ في تسجيل الدخول
          </h2>
        </div>
        
        <div className="bg-red-50 border border-red-200 text-red-800 rounded-md p-4 my-4">
          <p>{errorMessage}</p>
        </div>
        
        <div className="flex flex-col space-y-4">
          <button
            onClick={() => router.push('/auth/signin')}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
          >
            العودة إلى صفحة تسجيل الدخول
          </button>
          
          <button
            onClick={() => router.push('/')}
            className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
          >
            العودة إلى الصفحة الرئيسية
          </button>
        </div>
      </div>
    </div>
  );
}

// Loading fallback for Suspense
function AuthErrorLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto"></div>
        <p className="mt-4 text-gray-600">جاري تحميل صفحة الخطأ...</p>
      </div>
    </div>
  );
}

// Main component that wraps the content in Suspense
export default function AuthError() {
  return (
    <Suspense fallback={<AuthErrorLoading />}>
      <AuthErrorContent />
    </Suspense>
  );
}
