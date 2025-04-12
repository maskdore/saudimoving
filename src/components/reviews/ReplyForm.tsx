'use client';

import React, { useState } from 'react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import { PaperAirplaneIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { validateAndFilterContent } from '@/lib/content-filter';

interface Reply {
  _id: string;
  review_id: string;
  user_id: string;
  content: string;
  created_at: string;
  updated_at: string;
  status: 'pending' | 'approved' | 'rejected';
  is_company_reply: boolean;
  user?: {
    name: string;
    image?: string;
    role?: string;
  };
}

interface ReplyFormProps {
  reviewId: string;
  onSubmit: (reply: Reply) => void;
  onCancel: () => void;
}

export default function ReplyForm({ reviewId, onSubmit, onCancel }: ReplyFormProps) {
  const { data: session } = useSession();
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate content
    if (!content.trim()) {
      setError('يرجى كتابة رد');
      return;
    }
    
    // Validate and filter content
    const { isValid, filteredText, errors } = validateAndFilterContent(content, {
      minLength: 3,
      maxLength: 500,
      filterProfanity: true,
      allowUrls: false
    });
    
    if (!isValid) {
      setError(errors.join(' '));
      return;
    }
    
    try {
      setLoading(true);
      
      // Submit reply
      const response = await fetch(`/api/reviews/${reviewId}/replies`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          content: filteredText
        })
      });
      
      if (!response.ok) {
        throw new Error('فشل في إرسال الرد');
      }
      
      const data = await response.json();
      
      // Call onSubmit callback
      onSubmit(data);
      
      // Reset form
      setContent('');
      setError('');
    } catch (err) {
      console.error('Error submitting reply:', err);
      setError(err instanceof Error ? err.message : 'حدث خطأ أثناء إرسال الرد');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="bg-gray-50 rounded-md p-4">
      <div className="flex items-center mb-3">
        <div className="flex-shrink-0 h-8 w-8 ml-2">
          {session?.user?.image ? (
            <Image
              src={session.user.image}
              alt={session.user.name || 'المستخدم'}
              width={32}
              height={32}
              className="rounded-full"
            />
          ) : (
            <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
              <span className="text-gray-500 text-sm font-medium">
                {session?.user?.name?.charAt(0) || 'U'}
              </span>
            </div>
          )}
        </div>
        <div>
          <div className="text-sm font-medium text-gray-900">
            {session?.user?.name || 'مستخدم'}
          </div>
        </div>
      </div>
      
      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 rounded-md p-2 mb-3 text-sm">
          <p>{error}</p>
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="اكتب ردك هنا..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            rows={3}
            required
            minLength={3}
            maxLength={500}
            disabled={loading}
            aria-label="محتوى الرد"
          ></textarea>
          <div className="text-xs text-gray-500 mt-1 flex justify-between">
            <span>الحد الأدنى 3 أحرف</span>
            <span>{content.length}/500</span>
          </div>
        </div>
        
        <div className="flex justify-end space-x-2 space-x-reverse">
          <button
            type="button"
            onClick={onCancel}
            className="px-3 py-1.5 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
            disabled={loading}
          >
            <XMarkIcon className="h-5 w-5" />
            <span className="sr-only">إلغاء</span>
          </button>
          <button
            type="submit"
            className="px-3 py-1.5 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            disabled={loading}
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white ml-1"></div>
                <span>جاري الإرسال...</span>
              </>
            ) : (
              <>
                <PaperAirplaneIcon className="h-5 w-5 ml-1" />
                <span>إرسال</span>
              </>
            )}
          </button>
        </div>
      </form>
      
      <div className="mt-3 text-xs text-gray-500">
        <p>
          سيتم مراجعة ردك قبل النشر. يرجى الالتزام بقواعد المجتمع.
          {session?.user?.role === 'admin' || session?.user?.role === 'company' ? ' سيتم نشر ردك مباشرة.' : ''}
        </p>
      </div>
    </div>
  );
}
