'use client';

import React, { useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqCategory {
  id: string;
  name: string;
  items: FaqItem[];
}

interface FaqContentProps {
  categories: FaqCategory[];
}

export default function FaqContent({ categories }: FaqContentProps) {
  const [openCategory, setOpenCategory] = useState('general');
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);
  
  const toggleCategory = (categoryId: string) => {
    setOpenCategory(categoryId);
    setOpenQuestion(null);
  };
  
  const toggleQuestion = (questionId: string) => {
    setOpenQuestion(openQuestion === questionId ? null : questionId);
  };
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
      {/* Categories Sidebar */}
      <div className="md:col-span-1">
        <div className="sticky top-24">
          <h2 className="text-lg font-bold text-primary mb-4">الأقسام</h2>
          <ul className="space-y-2">
            {categories.map((category) => (
              <li key={category.id}>
                <button
                  className={`w-full text-right px-4 py-2 rounded-md ${
                    openCategory === category.id
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                  onClick={() => toggleCategory(category.id)}
                >
                  {category.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      
      {/* FAQ Content */}
      <div className="md:col-span-3">
        {categories.map((category) => (
          <div
            key={category.id}
            className={openCategory === category.id ? 'block' : 'hidden'}
          >
            <h2 className="text-2xl font-bold text-primary mb-6">{category.name}</h2>
            
            <div className="space-y-4">
              {category.items.map((item, index) => {
                const questionId = `${category.id}-q${index}`;
                return (
                  <div key={questionId} className="border border-gray-200 rounded-lg overflow-hidden">
                    <button
                      className="flex justify-between items-center w-full px-4 py-3 text-right bg-white hover:bg-gray-50 focus:outline-none"
                      onClick={() => toggleQuestion(questionId)}
                    >
                      <span className="font-medium text-primary">{item.question}</span>
                      {openQuestion === questionId ? (
                        <ChevronUpIcon className="h-5 w-5 text-primary" />
                      ) : (
                        <ChevronDownIcon className="h-5 w-5 text-primary" />
                      )}
                    </button>
                    
                    {openQuestion === questionId && (
                      <div className="px-4 py-3 bg-gray-50 text-gray-700">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
