import React from 'react';
import MainLayout from '@/components/layout/MainLayout';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import FaqContent from './FaqContent';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'الأسئلة الشائعة | سعودي موفينج',
  description: 'الأسئلة الشائعة حول خدمات نقل العفش في المملكة العربية السعودية',
};

export default function FaqPage() {
  // Import FAQ data inside component to avoid page export issues
  const { faqCategories } = require('./faqData');
  
  // Generate structured data for SEO
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqCategories.flatMap((category: any) => 
      category.items.map((item: any) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      }))
    ),
  };
  
  const breadcrumbItems = [
    { name: 'الرئيسية', href: '/' },
    { name: 'الأسئلة الشائعة', href: '/faq', current: true },
  ];
  
  return (
    <MainLayout>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      
      <div className="container py-8">
        <Breadcrumbs items={breadcrumbItems} />
        
        <div className="py-8">
          <h1 className="text-3xl font-bold text-primary mb-6">الأسئلة الشائعة</h1>
          <p className="text-gray-600 mb-8">
            إليك إجابات على الأسئلة الأكثر شيوعًا حول خدمات نقل العفش في المملكة العربية السعودية
          </p>
          
          {/* Client component for interactive FAQ */}
          <FaqContent categories={faqCategories} />
        </div>
      </div>
    </MainLayout>
  );
}
