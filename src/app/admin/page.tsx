'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  ClipboardDocumentCheckIcon,
  UserGroupIcon,
  StarIcon,
  BellAlertIcon,
  Cog6ToothIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

interface DashboardStats {
  users: {
    total: number;
    verified: number;
    companies: number;
  };
  reviews: {
    total: number;
    pending: number;
    approved: number;
    rejected: number;
    avgRating: number;
  };
  replies: {
    total: number;
    pending: number;
    companyReplies: number;
  };
  reactions: {
    total: number;
    likes: number;
    dislikes: number;
  };
}

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Check if user is authenticated and is an admin
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin?callbackUrl=/admin');
    } else if (status === 'authenticated') {
      if (!session?.user?.role || !['admin', 'super_admin'].includes(session.user.role as string)) {
        router.push('/');
      } else {
        fetchStats();
      }
    }
  }, [status, session, router]);
  
  // Fetch dashboard statistics
  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/stats');
      
      if (!response.ok) {
        throw new Error('Failed to fetch dashboard statistics');
      }
      
      const data = await response.json();
      setStats(data);
      setError('');
    } catch (err) {
      console.error('Error fetching dashboard stats:', err);
      setError(err instanceof Error ? err.message : 'حدث خطأ أثناء تحميل الإحصائيات');
    } finally {
      setLoading(false);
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
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-primary">لوحة التحكم</h1>
        
        <button
          onClick={fetchStats}
          className="flex items-center text-primary hover:text-primary-dark"
          aria-label="تحديث الإحصائيات"
        >
          <ArrowPathIcon className="h-5 w-5 ml-1" />
          تحديث الإحصائيات
        </button>
      </div>
      
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 rounded-lg p-4 mb-6">
          <p>{error}</p>
        </div>
      )}
      
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : (
        <>
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Users Stats */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <UserGroupIcon className="h-6 w-6 text-blue-600" />
                </div>
                <h2 className="text-lg font-semibold text-gray-700 mr-3">المستخدمين</h2>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">إجمالي المستخدمين:</span>
                  <span className="font-semibold">{stats?.users.total || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">الحسابات الموثقة:</span>
                  <span className="font-semibold">{stats?.users.verified || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">حسابات الشركات:</span>
                  <span className="font-semibold">{stats?.users.companies || 0}</span>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-200">
                <Link 
                  href="/admin/users" 
                  className="text-primary hover:text-primary-dark font-medium"
                >
                  إدارة المستخدمين
                </Link>
              </div>
            </div>
            
            {/* Reviews Stats */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center mb-4">
                <div className="bg-yellow-100 p-3 rounded-full">
                  <StarIcon className="h-6 w-6 text-yellow-600" />
                </div>
                <h2 className="text-lg font-semibold text-gray-700 mr-3">التقييمات</h2>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">إجمالي التقييمات:</span>
                  <span className="font-semibold">{stats?.reviews.total || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">قيد المراجعة:</span>
                  <span className="font-semibold text-yellow-600">{stats?.reviews.pending || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">متوسط التقييم:</span>
                  <span className="font-semibold">
                    {stats?.reviews.avgRating ? stats.reviews.avgRating.toFixed(1) : '0.0'} / 5
                  </span>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-200">
                <Link 
                  href="/admin/reviews" 
                  className="text-primary hover:text-primary-dark font-medium"
                >
                  إدارة التقييمات
                </Link>
              </div>
            </div>
            
            {/* Replies Stats */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center mb-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <ChatBubbleLeftRightIcon className="h-6 w-6 text-green-600" />
                </div>
                <h2 className="text-lg font-semibold text-gray-700 mr-3">الردود</h2>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">إجمالي الردود:</span>
                  <span className="font-semibold">{stats?.replies.total || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">قيد المراجعة:</span>
                  <span className="font-semibold text-yellow-600">{stats?.replies.pending || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">ردود الشركات:</span>
                  <span className="font-semibold">{stats?.replies.companyReplies || 0}</span>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-200">
                <Link 
                  href="/admin/replies" 
                  className="text-primary hover:text-primary-dark font-medium"
                >
                  إدارة الردود
                </Link>
              </div>
            </div>
            
            {/* Reactions Stats */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center mb-4">
                <div className="bg-purple-100 p-3 rounded-full">
                  <ChartBarIcon className="h-6 w-6 text-purple-600" />
                </div>
                <h2 className="text-lg font-semibold text-gray-700 mr-3">التفاعلات</h2>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">إجمالي التفاعلات:</span>
                  <span className="font-semibold">{stats?.reactions.total || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">الإعجابات:</span>
                  <span className="font-semibold text-green-600">{stats?.reactions.likes || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">عدم الإعجاب:</span>
                  <span className="font-semibold text-red-600">{stats?.reactions.dislikes || 0}</span>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-200">
                <Link 
                  href="/admin/analytics" 
                  className="text-primary hover:text-primary-dark font-medium"
                >
                  تحليلات التفاعل
                </Link>
              </div>
            </div>
          </div>
          
          {/* Quick Actions */}
          <h2 className="text-xl font-semibold text-gray-800 mb-4">الإجراءات السريعة</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Pending Reviews */}
            <Link 
              href="/admin/reviews?status=pending" 
              className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center">
                <div className="bg-yellow-100 p-3 rounded-full">
                  <ClipboardDocumentCheckIcon className="h-6 w-6 text-yellow-600" />
                </div>
                <div className="mr-4">
                  <h3 className="text-lg font-semibold text-gray-700">مراجعة التقييمات</h3>
                  <p className="text-gray-500">
                    {stats?.reviews.pending || 0} تقييم بانتظار المراجعة
                  </p>
                </div>
              </div>
            </Link>
            
            {/* Pending Replies */}
            <Link 
              href="/admin/replies?status=pending" 
              className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center">
                <div className="bg-green-100 p-3 rounded-full">
                  <ChatBubbleLeftRightIcon className="h-6 w-6 text-green-600" />
                </div>
                <div className="mr-4">
                  <h3 className="text-lg font-semibold text-gray-700">مراجعة الردود</h3>
                  <p className="text-gray-500">
                    {stats?.replies.pending || 0} رد بانتظار المراجعة
                  </p>
                </div>
              </div>
            </Link>
            
            {/* System Settings */}
            <Link 
              href="/admin/settings" 
              className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center">
                <div className="bg-gray-100 p-3 rounded-full">
                  <Cog6ToothIcon className="h-6 w-6 text-gray-600" />
                </div>
                <div className="mr-4">
                  <h3 className="text-lg font-semibold text-gray-700">إعدادات النظام</h3>
                  <p className="text-gray-500">
                    تعديل إعدادات النظام والتحكم
                  </p>
                </div>
              </div>
            </Link>
          </div>
          
          {/* Recent Activity */}
          <h2 className="text-xl font-semibold text-gray-800 mb-4">النشاط الأخير</h2>
          
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-medium text-gray-700">آخر الإجراءات</h3>
            </div>
            
            <div className="p-6 text-center text-gray-500">
              <BellAlertIcon className="h-12 w-12 mx-auto text-gray-400 mb-3" />
              <p>سيتم عرض آخر الإجراءات والنشاطات هنا</p>
              <p className="text-sm mt-2">قريباً...</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
