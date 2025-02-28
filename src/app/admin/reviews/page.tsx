'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  CheckCircleIcon,
  XCircleIcon,
  EyeIcon,
  TrashIcon,
  ArrowPathIcon,
  StarIcon,
  FunnelIcon,
  MagnifyingGlassIcon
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
  reply_count: number;
  reaction_count: number;
  user?: {
    name: string;
    image?: string;
  };
  company?: {
    name: string;
  };
  city?: {
    name: string;
  };
}

// Loading component for Suspense
function AdminReviewsLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
    </div>
  );
}

// Main content component that uses useSearchParams
function AdminReviewsContent() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filterStatus, setFilterStatus] = useState(searchParams.get('status') || 'all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalAction, setModalAction] = useState<'approve' | 'reject' | 'delete' | null>(null);
  
  // Check if user is authenticated and is an admin
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin?callbackUrl=/admin/reviews');
    } else if (status === 'authenticated') {
      if (!session?.user?.role || !['admin', 'super_admin'].includes(session.user.role as string)) {
        router.push('/');
      } else {
        fetchReviews();
      }
    }
  }, [status, session, router, currentPage, filterStatus]);
  
  // Fetch reviews
  const fetchReviews = async () => {
    try {
      setLoading(true);
      
      // Prepare query parameters
      const params = new URLSearchParams();
      params.append('page', currentPage.toString());
      params.append('limit', '10');
      
      if (filterStatus !== 'all') {
        params.append('status', filterStatus);
      }
      
      if (searchTerm) {
        params.append('search', searchTerm);
      }
      
      // Fetch reviews
      const response = await fetch(`/api/admin/reviews?${params.toString()}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch reviews');
      }
      
      const data = await response.json();
      setReviews(data.reviews || []);
      setTotalPages(data.pagination.pages || 1);
      setError('');
    } catch (err) {
      console.error('Error fetching reviews:', err);
      setError(err instanceof Error ? err.message : 'حدث خطأ أثناء تحميل التقييمات');
    } finally {
      setLoading(false);
    }
  };
  
  // Handle status filter change
  const handleFilterChange = (status: string) => {
    setFilterStatus(status);
    setCurrentPage(1);
    
    // Update URL query parameters
    const params = new URLSearchParams(searchParams.toString());
    
    if (status === 'all') {
      params.delete('status');
    } else {
      params.set('status', status);
    }
    
    router.push(`/admin/reviews?${params.toString()}`);
  };
  
  // Handle search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchReviews();
  };
  
  // Open modal for review action
  const openModal = (review: Review, action: 'approve' | 'reject' | 'delete') => {
    setSelectedReview(review);
    setModalAction(action);
    setRejectionReason('');
    setShowModal(true);
  };
  
  // Close modal
  const closeModal = () => {
    setShowModal(false);
    setSelectedReview(null);
    setModalAction(null);
    setRejectionReason('');
  };
  
  // Handle review action
  const handleReviewAction = async () => {
    if (!selectedReview) return;
    
    try {
      if (modalAction === 'delete') {
        // Delete review
        const response = await fetch(`/api/admin/reviews/${selectedReview._id}`, {
          method: 'DELETE'
        });
        
        if (!response.ok) {
          throw new Error('Failed to delete review');
        }
        
        // Remove review from list
        setReviews(prevReviews => prevReviews.filter(review => review._id !== selectedReview._id));
      } else {
        // Update review status
        const response = await fetch(`/api/admin/reviews/${selectedReview._id}`, {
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
        
        // Update review in list
        setReviews(prevReviews => 
          prevReviews.map(review => 
            review._id === selectedReview._id
              ? { ...review, status: modalAction === 'approve' ? 'approved' : 'rejected' }
              : review
          )
        );
      }
      
      closeModal();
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
            className={`h-4 w-4 ${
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
      day: 'numeric'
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
        <h1 className="text-2xl font-bold text-primary">إدارة التقييمات</h1>
        
        <Link href="/admin" className="text-primary hover:text-primary-dark">
          العودة للوحة التحكم
        </Link>
      </div>
      
      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Status Filter */}
          <div className="flex items-center">
            <FunnelIcon className="h-5 w-5 text-gray-500 ml-2" />
            <span className="text-gray-700 ml-2">تصفية:</span>
            <div className="flex space-x-2 space-x-reverse">
              <button
                onClick={() => handleFilterChange('all')}
                className={`px-3 py-1 rounded-md text-sm ${
                  filterStatus === 'all'
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                الكل
              </button>
              <button
                onClick={() => handleFilterChange('pending')}
                className={`px-3 py-1 rounded-md text-sm ${
                  filterStatus === 'pending'
                    ? 'bg-yellow-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                قيد المراجعة
              </button>
              <button
                onClick={() => handleFilterChange('approved')}
                className={`px-3 py-1 rounded-md text-sm ${
                  filterStatus === 'approved'
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                مقبول
              </button>
              <button
                onClick={() => handleFilterChange('rejected')}
                className={`px-3 py-1 rounded-md text-sm ${
                  filterStatus === 'rejected'
                    ? 'bg-red-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                مرفوض
              </button>
            </div>
          </div>
          
          {/* Search */}
          <form onSubmit={handleSearch} className="flex w-full md:w-auto">
            <div className="relative flex-1">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="بحث عن تقييم..."
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-primary"
                title="بحث"
              >
                <MagnifyingGlassIcon className="h-5 w-5" />
              </button>
            </div>
          </form>
        </div>
      </div>
      
      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 rounded-lg p-4 mb-6">
          <p>{error}</p>
        </div>
      )}
      
      {/* Reviews Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden mb-6">
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : reviews.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p className="text-lg">لا توجد تقييمات</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    المستخدم
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    الشركة / المدينة
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    التقييم
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    التاريخ
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    الحالة
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    الإجراءات
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {reviews.map((review) => (
                  <tr key={review._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 ml-3">
                          {review.user?.image ? (
                            <Image
                              src={review.user.image}
                              alt={review.user.name}
                              width={40}
                              height={40}
                              className="rounded-full"
                            />
                          ) : (
                            <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                              <span className="text-gray-500 font-medium">
                                {review.user?.name?.charAt(0) || 'U'}
                              </span>
                            </div>
                          )}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {review.user?.name || 'مستخدم غير معروف'}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{review.company?.name || 'شركة غير معروفة'}</div>
                      <div className="text-sm text-gray-500">{review.city?.name || 'مدينة غير معروفة'}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-col">
                        {renderStars(review.rating)}
                        <span className="text-sm text-gray-500 mt-1">
                          {review.reply_count} رد | {review.reaction_count} تفاعل
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(review.created_at)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(review.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2 space-x-reverse">
                        <button
                          onClick={() => router.push(`/admin/reviews/${review._id}`)}
                          className="text-indigo-600 hover:text-indigo-900"
                          title="عرض التفاصيل"
                        >
                          <EyeIcon className="h-5 w-5" />
                        </button>
                        
                        {review.status === 'pending' && (
                          <>
                            <button
                              onClick={() => openModal(review, 'approve')}
                              className="text-green-600 hover:text-green-900"
                              title="قبول"
                            >
                              <CheckCircleIcon className="h-5 w-5" />
                            </button>
                            <button
                              onClick={() => openModal(review, 'reject')}
                              className="text-red-600 hover:text-red-900"
                              title="رفض"
                            >
                              <XCircleIcon className="h-5 w-5" />
                            </button>
                          </>
                        )}
                        
                        <button
                          onClick={() => openModal(review, 'delete')}
                          className="text-gray-600 hover:text-gray-900"
                          title="حذف"
                        >
                          <TrashIcon className="h-5 w-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-6">
          <nav className="flex items-center space-x-2 space-x-reverse">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className={`px-3 py-1 rounded-md ${
                currentPage === 1
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              السابق
            </button>
            
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 rounded-md ${
                  currentPage === i + 1
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {i + 1}
              </button>
            ))}
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className={`px-3 py-1 rounded-md ${
                currentPage === totalPages
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              التالي
            </button>
          </nav>
        </div>
      )}
      
      {/* Action Modal */}
      {showModal && selectedReview && (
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
      
      {/* Refresh Button */}
      <div className="fixed bottom-6 right-6">
        <button
          onClick={fetchReviews}
          className="bg-primary text-white p-3 rounded-full shadow-lg hover:bg-primary-dark transition-colors"
          title="تحديث"
        >
          <ArrowPathIcon className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
}

// Main component that wraps the content in Suspense
export default function AdminReviews() {
  return (
    <Suspense fallback={<AdminReviewsLoading />}>
      <AdminReviewsContent />
    </Suspense>
  );
}
