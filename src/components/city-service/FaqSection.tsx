'use client';

import React from 'react';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  faqs: FaqItem[];
  cityName: string;
  serviceName: string;
}

export default function FaqSection({ faqs, cityName, serviceName }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Generate structured data for SEO
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="py-8">
      <h2 className="text-2xl font-bold text-primary mb-6">الأسئلة الشائعة حول {serviceName} في {cityName}</h2>
      
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
            <button
              className="flex justify-between items-center w-full px-4 py-3 text-right bg-white hover:bg-gray-50 focus:outline-none"
              onClick={() => toggleFaq(index)}
            >
              <span className="font-medium text-primary">{faq.question}</span>
              {openIndex === index ? (
                <ChevronUpIcon className="h-5 w-5 text-primary" />
              ) : (
                <ChevronDownIcon className="h-5 w-5 text-primary" />
              )}
            </button>
            
            {openIndex === index && (
              <div className="px-4 py-3 bg-gray-50 text-gray-700">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
      
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </section>
  );
}
