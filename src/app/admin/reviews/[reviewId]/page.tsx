'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowUturnLeftIcon,
  CheckCircleIcon,
  XCircleIcon,
  TrashIcon,
  StarIcon,
  ChatBubbleLeftIcon,
  HandThumbUpIcon,
  HandThumbDownIcon,
  PhotoIcon
} from '@heroicons/react/24/outline';

interface Review {
  _id: string;
  user_id: string;
  company_id: string;
  city_id: string;
  rating: number;
  content: string;
  images?: string[];
  created_at: string;
  updated_at: string;
  status: 'pending' | 'approved' | 'rejected';
  user?: {
    name: string;
    image?: string;
    email?: string;
  };
  company?: {
    name: string;
  };
  city?: {
    name: string;
  };
}

interface Reply {
  _id: string;
  review_id: string;
  user_id: string;
  content: string;
  created_at: string;
  updated_at: string;
  status: 'pending' | 'approved' | 'rejected';
  user?: {
    name: string;
    image?: string;
    role?: string;
  };
}

export default function ReviewDetail({ params }: { params: { reviewId: string } }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { reviewId } = params;
  
  const [review, setReview] = useState<Review | null>(null);
  const [replies, setReplies] = useState<Reply[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalAction, setModalAction] = useState<'approve' | 'reject' | 'delete' | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  
  // Check if user is authenticated and is an admin
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin?callbackUrl=/admin/reviews');
    } else if (status === 'authenticated') {
      if (!session?.user?.role || !['admin', 'super_admin'].includes(session.user.role as string)) {
        router.push('/');
      } else {
        fetchReviewDetails();
      }
    }
  }, [status, session, router, reviewId]);
  
  // Fetch review details
  const fetchReviewDetails = async () => {
    try {
      setLoading(true);
      
      // Fetch review
      const response = await fetch(`/api/admin/reviews/${reviewId}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch review details');
      }
      
      const data = await response.json();
      
      setReview(data.review || null);
      setReplies(data.replies || []);
      setError('');
    } catch (err) {
      console.error('Error fetching review details:', err);
      setError(err instanceof Error ? err.message : 'حدث خطأ أثناء تحميل تفاصيل التقييم');
    } finally {
      setLoading(false);
    }
  };
  
  // Open modal for review action
  const openModal = (action: 'approve' | 'reject' | 'delete') => {
    setModalAction(action);
    setRejectionReason('');
    setShowModal(true);
  };
  
  // Close modal
  const closeModal = () => {
    setShowModal(false);
    setModalAction(null);
    setRejectionReason('');
  };
  
  // Handle review action
  const handleReviewAction = async () => {
    if (!review) return;
    
    try {
      if (modalAction === 'delete') {
        // Delete review
        const response = await fetch(`/api/admin/reviews/${reviewId}`, {
          method: 'DELETE'
        });
        
        if (!response.ok) {
          throw new Error('Failed to delete review');
        }
        
        // Redirect to reviews list
        router.push('/admin/reviews');
      } else {
        // Update review status
        const response = await fetch(`/api/admin/reviews/${reviewId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            status: modalAction,
            reason: modalAction === 'reject' ? rejectionReason : undefined
          })
        });
        
        if (!response.ok) {
          throw new Error(`Failed to ${modalAction} review`);
        }
        
        // Update review status
        setReview(prev => 
          prev ? { 
            ...prev, 
            status: modalAction === 'approve' ? 'approved' : 'rejected' 
          } : null
        );
        
        closeModal();
      }
    } catch (err) {
      console.error(`Error ${modalAction}ing review:`, err);
      setError(err instanceof Error ? err.message : `حدث خطأ أثناء ${modalAction === 'approve' ? 'قبول' : modalAction === 'reject' ? 'رفض' : 'حذف'} التقييم`);
    }
  };
  
  // Render stars for rating
  const renderStars = (rating: number) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <StarIcon
            key={i}
            className={`h-5 w-5 ${
              i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };
  
  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  // Get status badge
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">قيد المراجعة</span>;
      case 'approved':
        return <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">مقبول</span>;
      case 'rejected':
        return <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">مرفوض</span>;
      default:
        return null;
    }
  };
  
  // If loading and not authenticated yet
  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }
  
  // If not authenticated or not admin
  if (status === 'unauthenticated' || (status === 'authenticated' && !['admin', 'super_admin'].includes(session?.user?.role as string))) {
    return null; // Will redirect in useEffect
  }
  
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-primary">تفاصيل التقييم</h1>
        
        <Link href="/admin/reviews" className="flex items-center text-primary hover:text-primary-dark">
          <ArrowUturnLeftIcon className="h-5 w-5 ml-1" />
          العودة للتقييمات
        </Link>
      </div>
      
      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 rounded-lg p-4 mb-6">
          <p>{error}</p>
        </div>
      )}
      
      {/* Loading State */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : !review ? (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg">لم يتم العثور على التقييم</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Review Card */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="p-6">
              {/* Header */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-12 w-12 ml-3">
                    {review.user?.image ? (
                      <Image
                        src={review.user.image}
                        alt={review.user.name}
                        width={48}
                        height={48}
                        className="rounded-full"
                      />
                    ) : (
                      <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center">
                        <span className="text-gray-500 font-medium">
                          {review.user?.name?.charAt(0) || 'U'}
                        </span>
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="text-lg font-medium text-gray-900">
                      {review.user?.name || 'مستخدم غير معروف'}
                    </div>
                    {review.user?.email && (
                      <div className="text-sm text-gray-500">
                        {review.user.email}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <div className="mb-1">
                    {getStatusBadge(review.status)}
                  </div>
                  <div className="text-sm text-gray-500">
                    {formatDate(review.created_at)}
                  </div>
                </div>
              </div>
              
              {/* Company and City */}
              <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                <div className="flex justify-between">
                  <div>
                    <span className="text-sm font-medium text-gray-500 ml-2">الشركة:</span>
                    <span className="text-gray-900">{review.company?.name || 'شركة غير معروفة'}</span>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-500 ml-2">المدينة:</span>
                    <span className="text-gray-900">{review.city?.name || 'مدينة غير معروفة'}</span>
                  </div>
                </div>
              </div>
              
              {/* Rating */}
              <div className="mb-4">
                <div className="flex items-center">
                  <span className="text-sm font-medium text-gray-500 ml-2">التقييم:</span>
                  {renderStars(review.rating)}
                  <span className="text-lg font-bold text-gray-900 mr-2">{review.rating}/5</span>
                </div>
              </div>
              
              {/* Content */}
              <div className="mb-6">
                <div className="text-sm font-medium text-gray-500 mb-2">المحتوى:</div>
                <div className="p-4 bg-gray-50 rounded-lg text-gray-800 whitespace-pre-wrap">
                  {review.content}
                </div>
              </div>
              
              {/* Images */}
              {review.images && review.images.length > 0 && (
                <div className="mb-6">
                  <div className="text-sm font-medium text-gray-500 mb-2">الصور:</div>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {review.images.map((image, index) => (
                      <div key={index} className="relative aspect-square overflow-hidden rounded-lg border border-gray-200">
                        <Image
                          src={image}
                          alt={`صورة ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Action Buttons */}
              <div className="flex justify-end space-x-2 space-x-reverse">
                {review.status === 'pending' && (
                  <>
                    <button
                      onClick={() => openModal('approve')}
                      className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                    >
                      <CheckCircleIcon className="h-5 w-5 ml-1" />
                      قبول
                    </button>
                    <button
                      onClick={() => openModal('reject')}
                      className="flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                    >
                      <XCircleIcon className="h-5 w-5 ml-1" />
                      رفض
                    </button>
                  </>
                )}
                <button
                  onClick={() => openModal('delete')}
                  className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
                >
                  <TrashIcon className="h-5 w-5 ml-1" />
                  حذف
                </button>
              </div>
            </div>
          </div>
          
          {/* Replies Section */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="p-6">
              <h2 className="text-xl font-bold text-primary mb-4">
                الردود ({replies.length})
              </h2>
              
              {replies.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <ChatBubbleLeftIcon className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                  <p>لا توجد ردود على هذا التقييم</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {replies.map((reply) => (
                    <div key={reply._id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 ml-3">
                            {reply.user?.image ? (
                              <Image
                                src={reply.user.image}
                                alt={reply.user.name}
                                width={40}
                                height={40}
                                className="rounded-full"
                              />
                            ) : (
                              <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                                <span className="text-gray-500 font-medium">
                                  {reply.user?.name?.charAt(0) || 'U'}
                                </span>
                              </div>
                            )}
                          </div>
                          <div>
                            <div className="flex items-center">
                              <div className="text-sm font-medium text-gray-900">
                                {reply.user?.name || 'مستخدم غير معروف'}
                              </div>
                              {reply.user?.role === 'company' && (
                                <span className="mr-2 px-2 py-0.5 text-xs rounded-full bg-blue-100 text-blue-800">
                                  ممثل الشركة
                                </span>
                              )}
                              {(reply.user?.role === 'admin' || reply.user?.role === 'super_admin') && (
                                <span className="mr-2 px-2 py-0.5 text-xs rounded-full bg-purple-100 text-purple-800">
                                  مدير
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-gray-500">
                              {formatDate(reply.created_at)}
                            </div>
                          </div>
                        </div>
                        <div>
                          {getStatusBadge(reply.status)}
                        </div>
                      </div>
                      <div className="text-gray-800 whitespace-pre-wrap">
                        {reply.content}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      
      {/* Action Modal */}
      {showModal && review && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
            </div>
            
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            
            <div className="inline-block align-bottom bg-white rounded-lg text-right overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mt-3 text-center sm:mt-0 sm:text-right sm:w-full">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">
                      {modalAction === 'approve'
                        ? 'قبول التقييم'
                        : modalAction === 'reject'
                        ? 'رفض التقييم'
                        : 'حذف التقييم'}
                    </h3>
                    <div className="mt-2">
                      {modalAction === 'delete' ? (
                        <p className="text-sm text-gray-500">
                          هل أنت متأكد من رغبتك في حذف هذا التقييم؟ لا يمكن التراجع عن هذا الإجراء.
                        </p>
                      ) : modalAction === 'approve' ? (
                        <p className="text-sm text-gray-500">
                          هل أنت متأكد من رغبتك في قبول هذا التقييم؟ سيظهر للمستخدمين بعد القبول.
                        </p>
                      ) : (
                        <div>
                          <p className="text-sm text-gray-500 mb-2">
                            هل أنت متأكد من رغبتك في رفض هذا التقييم؟ لن يظهر للمستخدمين بعد الرفض.
                          </p>
                          <div className="mt-3">
                            <label htmlFor="rejection-reason" className="block text-sm font-medium text-gray-700">
                              سبب الرفض
                            </label>
                            <textarea
                              id="rejection-reason"
                              value={rejectionReason}
                              onChange={(e) => setRejectionReason(e.target.value)}
                              rows={3}
                              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                              placeholder="اذكر سبب رفض التقييم..."
                              required={modalAction === 'reject'}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  onClick={handleReviewAction}
                  disabled={modalAction === 'reject' && !rejectionReason.trim()}
                  className={`w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 text-base font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 sm:ml-3 sm:w-auto sm:text-sm ${
                    modalAction === 'approve'
                      ? 'bg-green-600 hover:bg-green-700 focus:ring-green-500'
                      : modalAction === 'reject'
                      ? 'bg-red-600 hover:bg-red-700 focus:ring-red-500'
                      : 'bg-red-600 hover:bg-red-700 focus:ring-red-500'
                  } ${
                    modalAction === 'reject' && !rejectionReason.trim()
                      ? 'opacity-50 cursor-not-allowed'
                      : ''
                  }`}
                >
                  {modalAction === 'approve'
                    ? 'قبول'
                    : modalAction === 'reject'
                    ? 'رفض'
                    : 'حذف'}
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  إلغاء
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
