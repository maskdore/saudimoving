'use client';

import React, { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';
import { 
  CheckCircleIcon, 
  XCircleIcon, 
  ClockIcon,
  HandThumbUpIcon,
  MagnifyingGlassIcon,
  ArrowPathIcon,
  ExclamationTriangleIcon,
  BuildingOfficeIcon
} from '@heroicons/react/24/solid';

// Admin dashboard for managing replies
export default function AdminRepliesPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  const [replies, setReplies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pendingCount, setPendingCount] = useState(0);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    pages: 1
  });
  
  // Filter states
  const [statusFilter, setStatusFilter] = useState<string>('pending');
  const [reviewFilter, setReviewFilter] = useState<string>('');
  const [userFilter, setUserFilter] = useState<string>('');
  const [isCompanyReplyFilter, setIsCompanyReplyFilter] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Check if user is authenticated and is an admin
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin?callbackUrl=/admin/replies');
    } else if (status === 'authenticated') {
      if (!session?.user?.role || !['admin', 'super_admin'].includes(session.user.role as string)) {
        router.push('/');
      }
    }
  }, [status, session, router]);
  
  // Fetch replies based on filters
  useEffect(() => {
    const fetchReplies = async () => {
      if (status !== 'authenticated' || !session?.user) return;
      
      try {
        setLoading(true);
        
        // Build query parameters
        const params = new URLSearchParams();
        if (statusFilter) params.append('status', statusFilter);
        if (reviewFilter) params.append('review_id', reviewFilter);
        if (userFilter) params.append('user_id', userFilter);
        if (isCompanyReplyFilter) params.append('is_company_reply', isCompanyReplyFilter);
        if (searchQuery) params.append('search', searchQuery);
        params.append('page', pagination.page.toString());
        params.append('limit', pagination.limit.toString());
        
        const response = await fetch(`/api/admin/replies?${params.toString()}`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch replies');
        }
        
        const data = await response.json();
        setReplies(data.replies || []);
        setPendingCount(data.pendingCount || 0);
        setPagination(data.pagination || {
          total: 0,
          page: 1,
          limit: 10,
          pages: 1
        });
        
        setError('');
      } catch (err: any) {
        console.error('Error fetching replies:', err);
        setError(err.message || 'حدث خطأ أثناء تحميل الردود');
      } finally {
        setLoading(false);
      }
    };
    
    fetchReplies();
  }, [session, status, statusFilter, reviewFilter, userFilter, isCompanyReplyFilter, searchQuery, pagination.page, pagination.limit]);
  
  // Handle reply approval
  const handleApproveReply = async (replyId: string) => {
    try {
      const response = await fetch('/api/admin/replies', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          reply_id: replyId,
          status: 'approved'
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to approve reply');
      }
      
      // Update the replies list
      setReplies(replies.map(reply => 
        reply._id === replyId 
          ? { ...reply, status: 'approved' } 
          : reply
      ));
      
      // Update pending count
      setPendingCount(prev => Math.max(0, prev - 1));
      
      alert('تم الموافقة على الرد بنجاح');
    } catch (err: any) {
      console.error('Error approving reply:', err);
      alert(`حدث خطأ أثناء الموافقة على الرد: ${err.message}`);
    }
  };
  
  // Handle reply rejection
  const handleRejectReply = async (replyId: string) => {
    try {
      const reason = prompt('يرجى إدخال سبب الرفض:');
      if (reason === null) return; // User cancelled
      
      const response = await fetch('/api/admin/replies', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          reply_id: replyId,
          status: 'rejected',
          reason
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to reject reply');
      }
      
      // Update the replies list
      setReplies(replies.map(reply => 
        reply._id === replyId 
          ? { ...reply, status: 'rejected' } 
          : reply
      ));
      
      // Update pending count
      setPendingCount(prev => Math.max(0, prev - 1));
      
      alert('تم رفض الرد بنجاح');
    } catch (err: any) {
      console.error('Error rejecting reply:', err);
      alert(`حدث خطأ أثناء رفض الرد: ${err.message}`);
    }
  };
  
  // Handle page change
  const handlePageChange = (newPage: number) => {
    setPagination(prev => ({
      ...prev,
      page: newPage
    }));
  };
  
  // Handle search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Reset to first page when searching
    setPagination(prev => ({
      ...prev,
      page: 1
    }));
  };
  
  // Format date
  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'dd MMMM yyyy', { locale: ar });
    } catch (e) {
      return dateString;
    }
  };
  
  // Get status badge
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            <ClockIcon className="h-3 w-3 ml-1" />
            قيد المراجعة
          </span>
        );
      case 'approved':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <CheckCircleIcon className="h-3 w-3 ml-1" />
            تمت الموافقة
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            <XCircleIcon className="h-3 w-3 ml-1" />
            مرفوض
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            {status}
          </span>
        );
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
      <h1 className="text-2xl font-bold text-primary mb-6">لوحة إدارة الردود</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">الردود قيد المراجعة</h2>
          <div className="flex items-center">
            <ClockIcon className="h-8 w-8 text-yellow-500 ml-2" />
            <span className="text-2xl font-bold">{pendingCount}</span>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">إجمالي الردود</h2>
          <div className="flex items-center">
            <HandThumbUpIcon className="h-8 w-8 text-primary ml-2" />
            <span className="text-2xl font-bold">{pagination.total}</span>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">الصفحة الحالية</h2>
          <div className="flex items-center">
            <span className="text-2xl font-bold">{pagination.page} من {pagination.pages}</span>
          </div>
        </div>
      </div>
      
      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">تصفية الردود</h2>
        
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Status Filter */}
          <div>
            <label htmlFor="status-filter" className="block text-sm font-medium text-gray-700 mb-1">
              الحالة
            </label>
            <select
              id="status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">جميع الحالات</option>
              <option value="pending">قيد المراجعة</option>
              <option value="approved">تمت الموافقة</option>
              <option value="rejected">مرفوض</option>
            </select>
          </div>
          
          {/* Company Reply Filter */}
          <div>
            <label htmlFor="company-reply-filter" className="block text-sm font-medium text-gray-700 mb-1">
              نوع الرد
            </label>
            <select
              id="company-reply-filter"
              value={isCompanyReplyFilter}
              onChange={(e) => setIsCompanyReplyFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">جميع الردود</option>
              <option value="true">ردود الشركات</option>
              <option value="false">ردود المستخدمين</option>
            </select>
          </div>
          
          {/* Search */}
          <div className="md:col-span-2">
            <label htmlFor="search-query" className="block text-sm font-medium text-gray-700 mb-1">
              بحث
            </label>
            <div className="relative">
              <input
                id="search-query"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث في محتوى الردود..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary pl-10"
              />
              <button
                type="submit"
                className="absolute inset-y-0 left-0 px-3 flex items-center"
              >
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </button>
            </div>
          </div>
        </form>
      </div>
      
      {/* Replies List */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-700">قائمة الردود</h2>
          
          <button
            onClick={() => {
              // Refresh the current page
              setLoading(true);
              setTimeout(() => setLoading(false), 500);
            }}
            className="flex items-center text-primary hover:text-primary-dark"
          >
            <ArrowPathIcon className="h-5 w-5 ml-1" />
            تحديث
          </button>
        </div>
        
        {error && (
          <div className="p-4 bg-red-50 border-b border-red-100">
            <div className="flex items-center text-red-800">
              <ExclamationTriangleIcon className="h-5 w-5 ml-2" />
              <p>{error}</p>
            </div>
          </div>
        )}
        
        {loading ? (
          <div className="p-8 text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <p className="mt-2 text-gray-500">جاري تحميل الردود...</p>
          </div>
        ) : replies.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-gray-500">لا توجد ردود مطابقة للفلاتر المحددة</p>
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
                    النوع
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    المحتوى
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    التقييم الأصلي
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
                {replies.map((reply) => (
                  <tr key={reply._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          {reply.user.image ? (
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
                                {reply.user.name.charAt(0)}
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="mr-4">
                          <div className="text-sm font-medium text-gray-900">
                            {reply.user.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {reply.user.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {reply.is_company_reply ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          <BuildingOfficeIcon className="h-3 w-3 ml-1" />
                          رد شركة
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          رد مستخدم
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 max-w-xs truncate">
                        {reply.content}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {reply.review ? (
                        <div className="text-sm text-gray-500">
                          <div className="flex items-center">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <svg
                                key={i}
                                className={`h-4 w-4 ${
                                  i < reply.review.rating ? 'text-yellow-400' : 'text-gray-300'
                                }`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M10 15.585l-7.07 3.707 1.35-7.857L.587 7.292l7.886-1.146L10 0l2.527 6.146 7.886 1.146-5.693 5.543 1.35 7.857z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            ))}
                          </div>
                          <div className="mt-1 text-xs truncate max-w-[200px]">
                            {reply.review.content}
                          </div>
                        </div>
                      ) : (
                        <span className="text-gray-400 text-sm">غير متوفر</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(reply.createdAt)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(reply.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2 space-x-reverse">
                        {reply.status === 'pending' && (
                          <>
                            <button
                              onClick={() => handleApproveReply(reply._id)}
                              className="text-green-600 hover:text-green-900"
                            >
                              موافقة
                            </button>
                            <button
                              onClick={() => handleRejectReply(reply._id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              رفض
                            </button>
                          </>
                        )}
                        {reply.status === 'approved' && (
                          <button
                            onClick={() => handleRejectReply(reply._id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            رفض
                          </button>
                        )}
                        {reply.status === 'rejected' && (
                          <button
                            onClick={() => handleApproveReply(reply._id)}
                            className="text-green-600 hover:text-green-900"
                          >
                            موافقة
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        
        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-gray-700">
                  عرض <span className="font-medium">{(pagination.page - 1) * pagination.limit + 1}</span> إلى{' '}
                  <span className="font-medium">
                    {Math.min(pagination.page * pagination.limit, pagination.total)}
                  </span>{' '}
                  من <span className="font-medium">{pagination.total}</span> نتيجة
                </p>
              </div>
              <div>
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                  <button
                    onClick={() => handlePageChange(Math.max(1, pagination.page - 1))}
                    disabled={pagination.page === 1}
                    className={`relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium ${
                      pagination.page === 1
                        ? 'text-gray-300 cursor-not-allowed'
                        : 'text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    <span className="sr-only">السابق</span>
                    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </button>
                  
                  {/* Page numbers */}
                  {Array.from({ length: Math.min(5, pagination.pages) }, (_, i) => {
                    // Show pages around current page
                    let pageNum;
                    if (pagination.pages <= 5) {
                      // If 5 or fewer pages, show all
                      pageNum = i + 1;
                    } else if (pagination.page <= 3) {
                      // If near start, show first 5
                      pageNum = i + 1;
                    } else if (pagination.page >= pagination.pages - 2) {
                      // If near end, show last 5
                      pageNum = pagination.pages - 4 + i;
                    } else {
                      // Otherwise show current and 2 on each side
                      pageNum = pagination.page - 2 + i;
                    }
                    
                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        className={`relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium ${
                          pagination.page === pageNum
                            ? 'z-10 bg-primary text-white border-primary'
                            : 'text-gray-500 hover:bg-gray-50'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                  
                  <button
                    onClick={() => handlePageChange(Math.min(pagination.pages, pagination.page + 1))}
                    disabled={pagination.page === pagination.pages}
                    className={`relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium ${
                      pagination.page === pagination.pages
                        ? 'text-gray-300 cursor-not-allowed'
                        : 'text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    <span className="sr-only">التالي</span>
                    <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </button>
                </nav>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
