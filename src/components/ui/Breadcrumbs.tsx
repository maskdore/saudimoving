'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronLeftIcon } from '@heroicons/react/24/solid';

interface BreadcrumbItem {
  name: string;
  href: string;
  current?: boolean;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  // Generate structured data for SEO
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://saudimoving.com'}${item.href}`,
    })),
  };

  return (
    <nav className="flex py-4" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-4 space-x-reverse">
        {items.map((item, index) => (
          <li key={item.href}>
            <div className="flex items-center">
              {index !== 0 && (
                <ChevronLeftIcon className="ml-2 h-5 w-5 text-gray-400 flex-shrink-0" aria-hidden="true" />
              )}
              
              {item.current ? (
                <span className="text-sm font-almarai font-medium text-text-muted">{item.name}</span>
              ) : (
                <Link
                  href={item.href}
                  className="text-sm font-almarai font-medium text-primary-600 hover:text-primary-800 transition-colors duration-200"
                >
                  {item.name}
                </Link>
              )}
            </div>
          </li>
        ))}
      </ol>
      
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </nav>
  );
}
