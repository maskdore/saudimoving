'use client';

import React from 'react';

export default function ContactForm() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('تم إرسال الرسالة بنجاح!');
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          الاسم
        </label>
        <input
          type="text"
          id="name"
          name="name"
          className="input w-full"
          required
        />
      </div>
      
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          البريد الإلكتروني
        </label>
        <input
          type="email"
          id="email"
          name="email"
          className="input w-full"
          required
        />
      </div>
      
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
          رقم الهاتف
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          className="input w-full"
        />
      </div>
      
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
          الموضوع
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          className="input w-full"
          required
        />
      </div>
      
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
          الرسالة
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className="input w-full"
          required
        ></textarea>
      </div>
      
      <div>
        <button type="submit" className="btn btn-primary w-full">
          إرسال
        </button>
      </div>
    </form>
  );
}
