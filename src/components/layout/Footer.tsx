'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  FaFacebook,
  FaTwitter,
  FaTiktok,
  FaInstagram,
  FaYoutube,
  FaSnapchatGhost
} from 'react-icons/fa';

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
                alt="سعودي موفينج Logo"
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
        
        {/* Social Media */}
        <div className="mt-12 border-t border-gray-700 pt-8">
          <h3 className="text-sm font-semibold text-accent tracking-wider uppercase text-center mb-6">تابعنا على وسائل التواصل الاجتماعي</h3>
          <div className="flex justify-center space-x-6 space-x-reverse">
            <a href="https://www.facebook.com/saudimoving" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-white">
              <span className="sr-only">Facebook</span>
              <FaFacebook className="h-6 w-6" />
            </a>
            <a href="https://x.com/i/flow/login?redirect_after_login=%2Fsaudimoving" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-white">
              <span className="sr-only">Twitter</span>
              <FaTwitter className="h-6 w-6" />
            </a>
            <a href="https://www.tiktok.com/@saudimoving" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-white">
              <span className="sr-only">TikTok</span>
              <FaTiktok className="h-6 w-6" />
            </a>
            <a href="https://www.instagram.com/saudimoving/" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-white">
              <span className="sr-only">Instagram</span>
              <FaInstagram className="h-6 w-6" />
            </a>
            <a href="https://www.youtube.com/@saudimoving" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-white">
              <span className="sr-only">YouTube</span>
              <FaYoutube className="h-6 w-6" />
            </a>
            <a href="https://www.snapchat.com/add/saudimoving" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-white">
              <span className="sr-only">Snapchat</span>
              <FaSnapchatGhost className="h-6 w-6" />
            </a>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="mt-8 pt-4">
          <p className="text-base text-gray-300 text-center">
            &copy; {currentYear} سعودي موفينج. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
