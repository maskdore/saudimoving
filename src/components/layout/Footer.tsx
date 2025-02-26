'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const footerNavigation = {
  main: [
    { name: 'الرئيسية', href: '/' },
    { name: 'المدن', href: '/cities' },
    { name: 'الخدمات', href: '/services' },
    { name: 'حاسبة التكلفة', href: '/calculator' },
    { name: 'إضافة شركة', href: '/add-company' },
    { name: 'المدونة', href: '/blog' },
    { name: 'اتصل بنا', href: '/contact' },
  ],
  legal: [
    { name: 'سياسة الخصوصية', href: '/privacy' },
    { name: 'شروط الاستخدام', href: '/terms' },
  ],
  popular: [
    { name: 'نقل عفش في الرياض', href: '/riyadh/furniture-moving-company' },
    { name: 'نقل عفش في جدة', href: '/jeddah/furniture-moving-company' },
    { name: 'نقل عفش في مكة', href: '/makkah/furniture-moving-company' },
    { name: 'نقل عفش في المدينة', href: '/madinah/furniture-moving-company' },
    { name: 'نقل عفش في الدمام', href: '/dammam/furniture-moving-company' },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and About */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center">
              <Image
                src="/saudimoving_logo.png"
                alt="Saudi Moving Logo"
                width={150}
                height={40}
                style={{ height: '40px', width: 'auto' }}
              />
            </Link>
            <p className="mt-4 text-sm text-gray-200">
              دليل شامل لشركات نقل العفش في جميع مدن المملكة العربية السعودية مع التقييمات والأسعار
            </p>
          </div>
          
          {/* Main Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-accent tracking-wider uppercase">روابط سريعة</h3>
            <ul className="mt-4 space-y-4">
              {footerNavigation.main.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-base text-gray-200 hover:text-white">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Popular Links */}
          <div>
            <h3 className="text-sm font-semibold text-accent tracking-wider uppercase">الأكثر بحثاً</h3>
            <ul className="mt-4 space-y-4">
              {footerNavigation.popular.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-base text-gray-200 hover:text-white">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold text-accent tracking-wider uppercase">قانوني</h3>
            <ul className="mt-4 space-y-4">
              {footerNavigation.legal.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-base text-gray-200 hover:text-white">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="mt-12 border-t border-gray-700 pt-8">
          <p className="text-base text-gray-300 text-center">
            &copy; {currentYear} Saudi Moving Directory. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
