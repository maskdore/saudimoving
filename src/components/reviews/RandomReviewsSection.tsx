'use client';

import React, { useState, useEffect } from 'react';
import { StarIcon } from '@heroicons/react/24/solid';
import { 
  HandThumbUpIcon, 
  HandThumbDownIcon, 
  ChatBubbleLeftIcon
} from '@heroicons/react/24/outline';
import Image from 'next/image';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';
import { getRandomReviewsForCity, RandomReview } from '@/data/random-reviews';
import { validateContent, sanitizeContent } from '@/lib/content-filter';

interface RandomReviewsSectionProps {
  citySlug: string;
  cityName: string;
}

export default function RandomReviewsSection({ citySlug, cityName }: RandomReviewsSectionProps) {
  const [reviews, setReviews] = useState<RandomReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [averageRating, setAverageRating] = useState(0);
  const [ratingCounts, setRatingCounts] = useState<Record<number, number>>({
    1: 0, 2: 0, 3: 0, 4: 0, 5: 0
  });
  const [userReactions, setUserReactions] = useState<Record<string, { liked: boolean; disliked: boolean }>>({});
  const [showReplyForm, setShowReplyForm] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [showReplies, setShowReplies] = useState<Record<string, boolean>>({});
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 5,
    content: '',
    name: '',
  });
  // إضافة حالة لتتبع عدد التقييمات المعروضة
  const [visibleReviewsCount, setVisibleReviewsCount] = useState(10);

  useEffect(() => {
    // تحميل التقييمات العشوائية
    const randomReviews = getRandomReviewsForCity(citySlug);
    setReviews(randomReviews);
    
    // حساب متوسط التقييم وعدد التقييمات لكل نجمة
    if (randomReviews.length > 0) {
      const totalRating = randomReviews.reduce((sum, review) => sum + review.rating, 0);
      const avgRating = totalRating / randomReviews.length;
      setAverageRating(avgRating);
      
      // حساب عدد التقييمات لكل نجمة
      const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
      randomReviews.forEach(review => {
        counts[review.rating] = (counts[review.rating] || 0) + 1;
      });
      setRatingCounts(counts);
    }
    
    // تحميل التفاعلات المخزنة في localStorage
    const storedReactions = localStorage.getItem(`${citySlug}_reactions`);
    if (storedReactions) {
      try {
        setUserReactions(JSON.parse(storedReactions));
      } catch (error) {
        console.error('Error parsing stored reactions:', error);
      }
    }
    
    setLoading(false);
  }, [citySlug]);
  
  // دالة لعرض المزيد من التقييمات
  const loadMoreReviews = () => {
    setVisibleReviewsCount(prevCount => prevCount + 10);
  };
  
  // معالجة الإعجاب
  const handleLike = (reviewId: string) => {
    // التحقق من حالة الإعجاب الحالية
    const isLiked = userReactions[reviewId]?.liked;
    const wasDisliked = userReactions[reviewId]?.disliked;
    
    // تحديث التقييمات في واجهة المستخدم
    setReviews(prevReviews => 
      prevReviews.map(review => {
        if (review.id === reviewId) {
          const newLikeCount = isLiked 
            ? (review.reactions?.like || 1) - 1 
            : (review.reactions?.like || 0) + 1;
          
          const newDislikeCount = wasDisliked 
            ? (review.reactions?.dislike || 1) - 1 
            : (review.reactions?.dislike || 0);
          
          return {
            ...review,
            reactions: {
              ...review.reactions,
              like: newLikeCount,
              dislike: newDislikeCount
            }
          };
        }
        return review;
      })
    );
    
    // تحديث حالة تفاعلات المستخدم
    setUserReactions(prev => {
      const newReactions = {
        ...prev,
        [reviewId]: {
          liked: !isLiked,
          disliked: false // إلغاء عدم الإعجاب إذا كان موجودًا
        }
      };
      
      // حفظ التفاعلات في localStorage
      localStorage.setItem(`${citySlug}_reactions`, JSON.stringify(newReactions));
      
      return newReactions;
    });
    
    // حفظ التفاعل في API
    fetch('/api/reviews', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        citySlug,
        reviewId,
        reaction: 'like',
        value: !isLiked
      })
    }).catch(error => {
      console.error('Error saving reaction:', error);
    });
  };
  
  // معالجة عدم الإعجاب
  const handleDislike = (reviewId: string) => {
    // التحقق من حالة عدم الإعجاب الحالية
    const isDisliked = userReactions[reviewId]?.disliked;
    const wasLiked = userReactions[reviewId]?.liked;
    
    // تحديث التقييمات في واجهة المستخدم
    setReviews(prevReviews => 
      prevReviews.map(review => {
        if (review.id === reviewId) {
          const newDislikeCount = isDisliked 
            ? (review.reactions?.dislike || 1) - 1 
            : (review.reactions?.dislike || 0) + 1;
          
          const newLikeCount = wasLiked 
            ? (review.reactions?.like || 1) - 1 
            : (review.reactions?.like || 0);
          
          return {
            ...review,
            reactions: {
              ...review.reactions,
              dislike: newDislikeCount,
              like: newLikeCount
            }
          };
        }
        return review;
      })
    );
    
    // تحديث حالة تفاعلات المستخدم
    setUserReactions(prev => {
      const newReactions = {
        ...prev,
        [reviewId]: {
          disliked: !isDisliked,
          liked: false // إلغاء الإعجاب إذا كان موجودًا
        }
      };
      
      // حفظ التفاعلات في localStorage
      localStorage.setItem(`${citySlug}_reactions`, JSON.stringify(newReactions));
      
      return newReactions;
    });
    
    // حفظ التفاعل في API
    fetch('/api/reviews', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        citySlug,
        reviewId,
        reaction: 'dislike',
        value: !isDisliked
      })
    }).catch(error => {
      console.error('Error saving reaction:', error);
    });
  };
  
  // معالجة الرد
  const handleReply = (reviewId: string) => {
    setShowReplyForm(showReplyForm === reviewId ? null : reviewId);
    setReplyText('');
  };
  
  // إرسال الرد
  const submitReply = (reviewId: string) => {
    if (!replyText.trim()) return;
    
    // فحص محتوى الرد
    const contentValidation = validateContent(replyText);
    if (!contentValidation.isValid) {
      alert(contentValidation.reason);
      return;
    }
    
    // تنظيف محتوى الرد
    const sanitizedContent = sanitizeContent(replyText);
    
    // إضافة الرد إلى التقييم
    setReviews(prevReviews => 
      prevReviews.map(review => {
        if (review.id === reviewId) {
          return {
            ...review,
            reply_count: (review.reply_count || 0) + 1,
            replies: [
              ...(review.replies || []),
              {
                id: `reply-${Date.now()}`,
                content: sanitizedContent,
                created_at: new Date().toISOString(),
                user: {
                  name: 'أنت',
                  // لا نضيف صورة هنا لاستخدام أول حرف من الاسم بدلاً منها
                }
              }
            ]
          };
        }
        return review;
      })
    );
    
    // حفظ الرد في API
    fetch('/api/reviews', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        citySlug,
        reviewId,
        reply: {
          content: sanitizedContent,
          user: {
            name: 'أنت',
            image: '/images/default-avatar.png'
          }
        }
      })
    }).catch(error => {
      console.error('Error saving reply:', error);
    });
    
    // إغلاق نموذج الرد وإعادة تعيين النص
    setShowReplyForm(null);
    setReplyText('');
    
    // عرض الردود تلقائيًا بعد إضافة رد
    setShowReplies(prev => ({
      ...prev,
      [reviewId]: true
    }));
  };
  
  // تبديل عرض الردود
  const toggleReplies = (reviewId: string) => {
    setShowReplies(prev => ({
      ...prev,
      [reviewId]: !prev[reviewId]
    }));
  };
  
  // إرسال تقييم جديد
  const submitNewReview = () => {
    if (!newReview.content.trim() || !newReview.name.trim()) return;
    
    // فحص محتوى التقييم
    const contentValidation = validateContent(newReview.content);
    if (!contentValidation.isValid) {
      alert(contentValidation.reason);
      return;
    }
    
    // تنظيف محتوى التقييم
    const sanitizedContent = sanitizeContent(newReview.content);
    
    // إنشاء تقييم جديد
    const reviewId = `review_${Date.now()}`;
    const newReviewObj: RandomReview = {
      id: reviewId,
      user_id: `user_${Date.now()}`,
      rating: newReview.rating,
      content: sanitizedContent,
      user: {
        name: newReview.name,
        // لا نضيف صورة هنا لاستخدام أول حرف من الاسم بدلاً منها
      },
      created_at: new Date().toISOString(),
      reply_count: 0,
      reactions: {
        like: 0,
        dislike: 0
      }
    };
    
    // إضافة التقييم إلى القائمة
    setReviews(prevReviews => [newReviewObj, ...prevReviews]);
    
    // إعادة حساب متوسط التقييم وعدد التقييمات لكل نجمة
    const updatedReviews = [newReviewObj, ...reviews];
    if (updatedReviews.length > 0) {
      const totalRating = updatedReviews.reduce((sum, review) => sum + review.rating, 0);
      const avgRating = totalRating / updatedReviews.length;
      setAverageRating(avgRating);
      
      // حساب عدد التقييمات لكل نجمة
      const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
      updatedReviews.forEach(review => {
        counts[review.rating] = (counts[review.rating] || 0) + 1;
      });
      setRatingCounts(counts);
    }
    
    // حفظ التقييم في API
    fetch('/api/reviews', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        citySlug,
        review: {
          rating: newReview.rating,
          content: sanitizedContent,
          user: {
            name: newReview.name,
            image: '/images/default-avatar.png'
          }
        }
      })
    }).catch(error => {
      console.error('Error saving review:', error);
    });
    
    // إغلاق نموذج التقييم وإعادة تعيين النص
    setShowReviewForm(false);
    setNewReview({
      rating: 5,
      content: '',
      name: ''
    });
  };

  // تنسيق التاريخ
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return format(date, 'PPP', { locale: ar });
    } catch (error) {
      return dateString;
    }
  };

  // عرض النجوم
  const renderStars = (rating: number) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <StarIcon
            key={i}
            className={`h-4 w-4 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
          />
        ))}
      </div>
    );
  };

  // حساب النسبة المئوية لكل نجمة
  const getPercentage = (count: number) => {
    if (reviews.length === 0) return 0;
    return Math.round((count / reviews.length) * 100);
  };

  if (loading) {
    return (
      <div className="py-8 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        <p className="mt-2 text-gray-600">جاري تحميل التقييمات...</p>
      </div>
    );
  }

  return (
    <section className="py-8">
      <h2 className="text-2xl font-bold text-primary mb-6">
        تقييمات ومراجعات {cityName}
      </h2>
      
      {/* ملخص التقييمات */}
      <div className="mb-8 bg-white rounded-lg shadow-md p-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* متوسط التقييم */}
          <div className="flex-1 flex flex-col items-center justify-center border-b md:border-b-0 md:border-l border-gray-200 pb-6 md:pb-0 md:pl-6">
            <div className="text-5xl font-bold text-primary mb-2">
              {averageRating.toFixed(1)}
            </div>
            <div className="flex mb-2">
              {[...Array(5)].map((_, i) => (
                <StarIcon
                  key={i}
                  className={`h-6 w-6 ${
                    i < Math.round(averageRating) ? 'text-yellow-400' : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <div className="text-sm text-gray-600">
              {reviews.length} {reviews.length === 1 ? 'تقييم' : 'تقييمات'}
            </div>
          </div>
          
          {/* توزيع التقييمات */}
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-4 text-center md:text-right">توزيع التقييمات</h3>
            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map((star) => (
                <div key={star} className="flex items-center">
                  <div className="w-12 text-sm text-gray-600">{star} نجوم</div>
                  <div className="flex-1 h-4 mx-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-yellow-400 rounded-full"
                      style={{ width: `${getPercentage(ratingCounts[star])}%` }}
                    ></div>
                  </div>
                  <div className="w-12 text-sm text-gray-600 text-left">
                    {getPercentage(ratingCounts[star])}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* قائمة التقييمات */}
      <div className="space-y-8">
        {reviews.slice(0, visibleReviewsCount).map((review, index) => (
          <div key={index} className="border-b border-gray-200 pb-6 last:border-0">
            {/* رأس التقييم */}
            <div className="flex items-center mb-3">
              <div className="flex-shrink-0 h-10 w-10 ml-3 relative">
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
              <div className="flex-1">
                <div className="flex items-center">
                  <div className="text-sm font-medium text-gray-900">
                    {review.user?.name || 'مستخدم غير معروف'}
                  </div>
                </div>
                <div className="text-xs text-gray-500">
                  {formatDate(review.created_at)}
                </div>
              </div>
              <div>
                {renderStars(review.rating)}
              </div>
            </div>
            
            {/* محتوى التقييم */}
            <div className="mb-4">
              <p className="text-gray-800 whitespace-pre-line">{review.content}</p>
            </div>
            
            {/* أزرار التفاعل */}
            <div className="flex items-center mt-4">
              {/* زر الإعجاب */}
              <button
                onClick={() => handleLike(review.id)}
                className={`flex items-center ml-4 text-sm ${
                  userReactions[review.id]?.liked 
                    ? 'text-blue-600 font-medium' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                aria-label="إعجاب"
              >
                <HandThumbUpIcon className="h-5 w-5 ml-1" />
                <span>{review.reactions?.like || 0}</span>
              </button>
              
              {/* زر عدم الإعجاب */}
              <button
                onClick={() => handleDislike(review.id)}
                className={`flex items-center ml-4 text-sm ${
                  userReactions[review.id]?.disliked 
                    ? 'text-red-600 font-medium' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                aria-label="عدم إعجاب"
              >
                <HandThumbDownIcon className="h-5 w-5 ml-1" />
                <span>{review.reactions?.dislike || 0}</span>
              </button>
              
              {/* زر الرد */}
              <button
                onClick={() => handleReply(review.id)}
                className="flex items-center ml-4 text-sm text-gray-500 hover:text-gray-700"
                aria-label="رد"
              >
                <ChatBubbleLeftIcon className="h-5 w-5 ml-1" />
                <span>رد</span>
              </button>
              
              {/* عرض الردود */}
              {review.reply_count > 0 && (
                <button
                  onClick={() => toggleReplies(review.id)}
                  className="text-sm text-primary hover:underline"
                >
                  <span>{review.reply_count} {review.reply_count === 1 ? 'رد' : 'ردود'}</span>
                </button>
              )}
            </div>
            
            {/* نموذج الرد */}
            {showReplyForm === review.id && (
              <div className="mt-4 bg-gray-50 p-4 rounded-md">
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                  placeholder="اكتب ردك هنا..."
                  rows={3}
                />
                <div className="mt-2 flex justify-end">
                  <button
                    onClick={() => setShowReplyForm(null)}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800 ml-2"
                  >
                    إلغاء
                  </button>
                  <button
                    onClick={() => submitReply(review.id)}
                    className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark"
                    disabled={!replyText.trim()}
                  >
                    إرسال
                  </button>
                </div>
              </div>
            )}
            
            {/* عرض الردود */}
            {showReplies[review.id] && review.replies && review.replies.length > 0 && (
              <div className="mt-4 pr-8 border-r-2 border-gray-200">
                <h4 className="text-sm font-medium text-gray-700 mb-2">الردود:</h4>
                <div className="space-y-4">
                  {review.replies.map((reply) => (
                    <div key={reply.id} className="bg-gray-50 p-3 rounded-md">
                      <div className="flex items-center mb-2">
                        <div className="flex-shrink-0 h-8 w-8 ml-2 relative">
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
                              <span className="text-gray-500 font-medium text-xs">
                                {reply.user?.name?.charAt(0) || 'U'}
                              </span>
                            </div>
                          )}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {reply.user?.name || 'مستخدم غير معروف'}
                          </div>
                          <div className="text-xs text-gray-500">
                            {formatDate(reply.created_at)}
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-gray-800">{reply.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      
      {/* زر عرض المزيد من التقييمات */}
      {reviews.length > visibleReviewsCount && (
        <div className="mt-8 text-center">
          <button
            onClick={loadMoreReviews}
            className="px-6 py-3 bg-gray-100 text-gray-800 rounded-md hover:bg-gray-200 transition-colors"
          >
            عرض المزيد من التقييمات
          </button>
        </div>
      )}
      
      {/* زر كتابة تقييم */}
      <div className="mt-8 text-center">
        <button
          onClick={() => setShowReviewForm(true)}
          className="px-6 py-3 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors"
        >
          كتابة تقييم
        </button>
      </div>
      
      {/* نموذج إضافة تقييم جديد */}
      {showReviewForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-lg">
            <h3 className="text-xl font-bold text-primary mb-4">إضافة تقييم جديد</h3>
            
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">الاسم</label>
              <input
                type="text"
                value={newReview.name}
                onChange={(e) => setNewReview({...newReview, name: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                placeholder="أدخل اسمك"
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">التقييم</label>
              <div className="flex gap-2 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewReview({...newReview, rating: star})}
                    className="focus:outline-none"
                    aria-label={`تقييم ${star} نجوم`}
                  >
                    <StarIcon
                      className={`h-8 w-8 ${
                        star <= newReview.rating ? 'text-yellow-400' : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
            
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">المحتوى</label>
              <textarea
                value={newReview.content}
                onChange={(e) => setNewReview({...newReview, content: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                placeholder="اكتب تقييمك هنا..."
                rows={5}
              />
            </div>
            
            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  setShowReviewForm(false);
                  setNewReview({rating: 5, content: '', name: ''});
                }}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                إلغاء
              </button>
              <button
                onClick={submitNewReview}
                className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark"
                disabled={!newReview.content.trim() || !newReview.name.trim()}
              >
                إرسال التقييم
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
