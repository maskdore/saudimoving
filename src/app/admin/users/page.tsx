'use client';

import React, { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';
import { 
  UserIcon, 
  BuildingOfficeIcon, 
  ShieldCheckIcon,
  MagnifyingGlassIcon,
  ArrowPathIcon,
  ExclamationTriangleIcon,
  CheckBadgeIcon,
  XCircleIcon,
  StarIcon,
  ChatBubbleLeftRightIcon,
  HandThumbUpIcon
} from '@heroicons/react/24/solid';

// Admin dashboard for managing users
export default function AdminUsersPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  interface UserStats {
    reviewCount: number;
    replyCount: number;
    reactionCount: number;
    lastActivity?: string;
  }

  interface User {
    _id: string;
    name: string;
    email: string;
    image?: string;
    role: string;
    is_verified: boolean;
    createdAt: string;
    stats: UserStats;
  }
  
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [roleCounts, setRoleCounts] = useState({
    user: 0,
    company: 0,
    admin: 0,
    super_admin: 0
  });
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    pages: 1
  });
  
  // Filter states
  const [roleFilter, setRoleFilter] = useState<string>('');
  const [verifiedFilter, setVerifiedFilter] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Check if user is authenticated and is an admin
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin?callbackUrl=/admin/users');
    } else if (status === 'authenticated') {
      if (!session?.user?.role || !['admin', 'super_admin'].includes(session.user.role as string)) {
        router.push('/');
      }
    }
  }, [status, session, router]);
  
  // Fetch users based on filters
  useEffect(() => {
    const fetchUsers = async () => {
      if (status !== 'authenticated' || !session?.user) return;
      
      try {
        setLoading(true);
        
        // Build query parameters
        const params = new URLSearchParams();
        if (roleFilter) params.append('role', roleFilter);
        if (verifiedFilter) params.append('is_verified', verifiedFilter);
        if (searchQuery) params.append('search', searchQuery);
        params.append('page', pagination.page.toString());
        params.append('limit', pagination.limit.toString());
        
        const response = await fetch(`/api/admin/users?${params.toString()}`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch users');
        }
        
        const data = await response.json();
        setUsers(data.users || []);
        setRoleCounts(data.roleCounts || {
          user: 0,
          company: 0,
          admin: 0,
          super_admin: 0
        });
        setPagination(data.pagination || {
          total: 0,
          page: 1,
          limit: 10,
          pages: 1
        });
        
        setError('');
      } catch (err: any) {
        console.error('Error fetching users:', err);
        setError(err.message || 'حدث خطأ أثناء تحميل المستخدمين');
      } finally {
        setLoading(false);
      }
    };
    
    fetchUsers();
  }, [session, status, roleFilter, verifiedFilter, searchQuery, pagination.page, pagination.limit]);
  
  // Handle role change
  const handleRoleChange = async (userId: string, newRole: string): Promise<void> => {
    try {
      // Check if current user is trying to change their own role
      if (userId === session?.user?.id) {
        alert('لا يمكنك تغيير دورك الخاص');
        return;
      }
      
      // Check if trying to set super_admin role without being a super_admin
      if (newRole === 'super_admin' && session?.user?.role !== 'super_admin') {
        alert('فقط مدير النظام يمكنه تعيين مدير نظام جديد');
        return;
      }
      
      const reason = prompt('يرجى إدخال سبب تغيير الدور:');
      if (reason === null) return; // User cancelled
      
      const response = await fetch('/api/admin/users', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: userId,
          role: newRole,
          reason
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to update user role');
      }
      
      // Update the users list
      setUsers(users.map(user => 
        user._id === userId 
          ? { ...user, role: newRole } 
          : user
      ));
      
      // Update role counts
      const targetUser = users.find(user => user._id === userId);
      if (targetUser) {
        setRoleCounts(prev => ({
          ...prev,
          [targetUser.role]: prev[targetUser.role as keyof typeof prev] - 1,
          [newRole]: prev[newRole as keyof typeof prev] + 1
        }));
      }
      
      alert('تم تغيير دور المستخدم بنجاح');
    } catch (err: any) {
      console.error('Error updating user role:', err);
      alert(`حدث خطأ أثناء تغيير دور المستخدم: ${err.message}`);
    }
  };
  
  // Handle verification status change
  const handleVerificationChange = async (userId: string, isVerified: boolean): Promise<void> => {
    try {
      const reason = prompt(`يرجى إدخال سبب ${isVerified ? 'تفعيل' : 'إلغاء'} التحقق:`);
      if (reason === null) return; // User cancelled
      
      const response = await fetch('/api/admin/users', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: userId,
          is_verified: isVerified,
          reason
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to update user verification status');
      }
      
      // Update the users list
      setUsers(users.map(user => 
        user._id === userId 
          ? { ...user, is_verified: isVerified } 
          : user
      ));
      
      alert(`تم ${isVerified ? 'تفعيل' : 'إلغاء'} التحقق بنجاح`);
    } catch (err: any) {
      console.error('Error updating user verification status:', err);
      alert(`حدث خطأ أثناء تغيير حالة التحقق: ${err.message}`);
    }
  };
  
  // Handle page change
  const handlePageChange = (newPage: number): void => {
    setPagination(prev => ({
      ...prev,
      page: newPage
    }));
  };
  
  // Handle search
  const handleSearch = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    // Reset to first page when searching
    setPagination(prev => ({
      ...prev,
      page: 1
    }));
  };
  
  // Format date
  const formatDate = (dateString: string): string => {
    try {
      return format(new Date(dateString), 'dd MMMM yyyy', { locale: ar });
    } catch (e) {
      return dateString;
    }
  };
  
  // Get role badge
  const getRoleBadge = (role: string): JSX.Element => {
    switch (role) {
      case 'super_admin':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
            <ShieldCheckIcon className="h-3 w-3 ml-1" />
            مدير النظام
          </span>
        );
      case 'admin':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            <ShieldCheckIcon className="h-3 w-3 ml-1" />
            مدير
          </span>
        );
      case 'company':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <BuildingOfficeIcon className="h-3 w-3 ml-1" />
            شركة
          </span>
        );
      case 'user':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            <UserIcon className="h-3 w-3 ml-1" />
            مستخدم
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            {role}
          </span>
        );
    }
  };
  
  // Get verification badge
  const getVerificationBadge = (isVerified: boolean): JSX.Element => {
    return isVerified ? (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
        <CheckBadgeIcon className="h-3 w-3 ml-1" />
        تم التحقق
      </span>
    ) : (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-500">
        <XCircleIcon className="h-3 w-3 ml-1" />
        غير محقق
      </span>
    );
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
      <h1 className="text-2xl font-bold text-primary mb-6">لوحة إدارة المستخدمين</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">المستخدمون</h2>
          <div className="flex items-center">
            <UserIcon className="h-8 w-8 text-gray-500 ml-2" />
            <span className="text-2xl font-bold">{roleCounts.user}</span>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">الشركات</h2>
          <div className="flex items-center">
            <BuildingOfficeIcon className="h-8 w-8 text-green-500 ml-2" />
            <span className="text-2xl font-bold">{roleCounts.company}</span>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">المدراء</h2>
          <div className="flex items-center">
            <ShieldCheckIcon className="h-8 w-8 text-blue-500 ml-2" />
            <span className="text-2xl font-bold">{roleCounts.admin}</span>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">مدراء النظام</h2>
          <div className="flex items-center">
            <ShieldCheckIcon className="h-8 w-8 text-purple-500 ml-2" />
            <span className="text-2xl font-bold">{roleCounts.super_admin}</span>
          </div>
        </div>
      </div>
      
      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">تصفية المستخدمين</h2>
        
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Role Filter */}
          <div>
            <label htmlFor="role-filter" className="block text-sm font-medium text-gray-700 mb-1">
              الدور
            </label>
            <select
              id="role-filter"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label="تصفية حسب الدور"
            >
              <option value="">جميع الأدوار</option>
              <option value="user">مستخدم</option>
              <option value="company">شركة</option>
              <option value="admin">مدير</option>
              <option value="super_admin">مدير النظام</option>
            </select>
          </div>
          
          {/* Verification Filter */}
          <div>
            <label htmlFor="verified-filter" className="block text-sm font-medium text-gray-700 mb-1">
              حالة التحقق
            </label>
            <select
              id="verified-filter"
              value={verifiedFilter}
              onChange={(e) => setVerifiedFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label="تصفية حسب حالة التحقق"
            >
              <option value="">الكل</option>
              <option value="true">تم التحقق</option>
              <option value="false">غير محقق</option>
            </select>
          </div>
          
          {/* Search */}
          <div>
            <label htmlFor="search-query" className="block text-sm font-medium text-gray-700 mb-1">
              بحث
            </label>
            <div className="relative">
              <input
                id="search-query"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث بالاسم أو البريد الإلكتروني..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary pl-10"
              />
              <button
                type="submit"
                className="absolute inset-y-0 left-0 px-3 flex items-center"
                aria-label="بحث"
              >
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </button>
            </div>
          </div>
        </form>
      </div>
      
      {/* Users List */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-700">قائمة المستخدمين</h2>
          
          <button
            onClick={() => {
              // Refresh the current page
              setLoading(true);
              setTimeout(() => setLoading(false), 500);
            }}
            className="flex items-center text-primary hover:text-primary-dark"
            aria-label="تحديث"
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
            <p className="mt-2 text-gray-500">جاري تحميل المستخدمين...</p>
          </div>
        ) : users.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-gray-500">لا يوجد مستخدمين مطابقين للفلاتر المحددة</p>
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
                    الدور
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    التحقق
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    النشاط
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    تاريخ التسجيل
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    الإجراءات
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          {user.image ? (
                            <Image
                              src={user.image}
                              alt={user.name}
                              width={40}
                              height={40}
                              className="rounded-full"
                            />
                          ) : (
                            <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                              <span className="text-gray-500 font-medium">
                                {user.name.charAt(0)}
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="mr-4">
                          <div className="text-sm font-medium text-gray-900">
                            {user.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {user.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getRoleBadge(user.role)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getVerificationBadge(user.is_verified)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">
                        <div className="flex space-x-2 space-x-reverse">
                          <span className="inline-flex items-center">
                            <StarIcon className="h-4 w-4 text-yellow-400 ml-1" />
                            {user.stats.reviewCount}
                          </span>
                          <span className="inline-flex items-center">
                            <ChatBubbleLeftRightIcon className="h-4 w-4 text-blue-400 ml-1" />
                            {user.stats.replyCount}
                          </span>
                          <span className="inline-flex items-center">
                            <HandThumbUpIcon className="h-4 w-4 text-green-400 ml-1" />
                            {user.stats.reactionCount}
                          </span>
                        </div>
                        {user.stats.lastActivity && (
                          <div className="mt-1 text-xs">
                            آخر نشاط: {formatDate(user.stats.lastActivity)}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(user.createdAt)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex flex-col space-y-2">
                        {/* Role Change Dropdown */}
                        <div className="relative inline-block text-left">
                          <select
                            value={user.role}
                            onChange={(e) => handleRoleChange(user._id, e.target.value)}
                            disabled={user._id === session?.user?.id || (user.role === 'super_admin' && session?.user?.role !== 'super_admin')}
                            className="block w-full px-3 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                            aria-label="تغيير دور المستخدم"
                          >
                            <option value="user">مستخدم</option>
                            <option value="company">شركة</option>
                            <option value="admin">مدير</option>
                            {session?.user?.role === 'super_admin' && (
                              <option value="super_admin">مدير النظام</option>
                            )}
                          </select>
                        </div>
                        
                        {/* Verification Toggle */}
                        <button
                          onClick={() => handleVerificationChange(user._id, !user.is_verified)}
                          className={`text-sm ${
                            user.is_verified
                              ? 'text-red-600 hover:text-red-900'
                              : 'text-green-600 hover:text-green-900'
                          }`}
                          aria-label={user.is_verified ? 'إلغاء التحقق' : 'تفعيل التحقق'}
                        >
                          {user.is_verified ? 'إلغاء التحقق' : 'تفعيل التحقق'}
                        </button>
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
                    aria-label="الصفحة السابقة"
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
                        aria-label={`الصفحة ${pageNum}`}
                        aria-current={pagination.page === pageNum ? 'page' : undefined}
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
                    aria-label="الصفحة التالية"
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
