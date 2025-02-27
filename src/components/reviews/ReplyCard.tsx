'use client';

import React from 'react';
import Image from 'next/image';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';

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

interface ReplyCardProps {
  reply: Reply;
}

export default function ReplyCard({ reply }: ReplyCardProps) {
  // Format date
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return format(date, 'PPP', { locale: ar });
    } catch (error) {
      return dateString;
    }
  };
  
  return (
    <div className="py-3">
      {/* Reply Header */}
      <div className="flex items-center mb-2">
        <div className="flex-shrink-0 h-8 w-8 ml-2">
          {reply.user?.image ? (
            <Image
              src={reply.user.image}
              alt={reply.user.name}
              width={32}
              height={32}
              className="rounded-full"
            />
          ) : (
            <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
              <span className="text-gray-500 text-sm font-medium">
                {reply.user?.name?.charAt(0) || 'U'}
              </span>
            </div>
          )}
        </div>
        <div className="flex-1">
          <div className="flex items-center">
            <div className="text-sm font-medium text-gray-900">
              {reply.user?.name || 'مستخدم غير معروف'}
            </div>
            {reply.is_company_reply && (
              <span className="mr-2 px-2 py-0.5 text-xs bg-blue-100 text-blue-800 rounded-full">
                ممثل الشركة
              </span>
            )}
            {reply.user?.role === 'admin' && (
              <span className="mr-2 px-2 py-0.5 text-xs bg-purple-100 text-purple-800 rounded-full">
                مدير
              </span>
            )}
          </div>
          <div className="text-xs text-gray-500">
            {formatDate(reply.created_at)}
          </div>
        </div>
      </div>
      
      {/* Reply Content */}
      <div className="text-gray-700 text-sm whitespace-pre-line">
        {reply.content}
      </div>
      
      {/* Pending Status */}
      {reply.status === 'pending' && (
        <div className="mt-2 text-xs text-yellow-600 bg-yellow-50 px-2 py-1 rounded inline-block">
          قيد المراجعة
        </div>
      )}
    </div>
  );
}
