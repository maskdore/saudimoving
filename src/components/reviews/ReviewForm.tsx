'use client';

import React, { useState, useRef } from 'react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import { StarIcon } from '@heroicons/react/24/solid';
import { StarIcon as StarOutlineIcon } from '@heroicons/react/24/outline';
import { PhotoIcon, XCircleIcon } from '@heroicons/react/24/outline';

interface ReviewFormProps {
  companyId?: string;
  cityId?: string;
  companyName?: string;
  cityName?: string;
  onSubmit: (review: any) => void;
  onCancel: () => void;
}

export default function ReviewForm({ 
  companyId, 
  cityId, 
  companyName, 
  cityName, 
  onSubmit, 
  onCancel 
}: ReviewFormProps) {
  const { data: session } = useSession();
  const [rating, setRating] = useState(0);
  const [content, setContent] = useState('');
  const [images, setImages] = useState<File[]>([]);
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hoverRating, setHoverRating] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Handle rating change
  const handleRatingChange = (newRating: number) => {
    setRating(newRating);
  };
  
  // Handle image upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      
      // Check file size and type
      const validFiles = newFiles.filter(file => {
        const isValidType = ['image/jpeg', 'image/png', 'image/webp'].includes(file.type);
        const isValidSize = file.size <= 5 * 1024 * 1024; // 5MB max
        
        if (!isValidType) {
          setError('يرجى اختيار صور بصيغة JPEG أو PNG أو WebP فقط');
        } else if (!isValidSize) {
          setError('يجب أن لا يتجاوز حجم الصورة 5 ميجابايت');
        }
        
        return isValidType && isValidSize;
      });
      
      if (validFiles.length > 0) {
        // Limit to 3 images
        const totalImages = [...images, ...validFiles].slice(0, 3);
        setImages(totalImages);
        
        // Create URLs for preview
        const newUrls = validFiles.map(file => URL.createObjectURL(file));
        setImageUrls(prev => [...prev, ...newUrls].slice(0, 3));
        
        setError('');
      }
    }
  };
  
  // Handle image removal
  const handleRemoveImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
    
    // Revoke URL to prevent memory leaks
    URL.revokeObjectURL(imageUrls[index]);
    setImageUrls(prev => prev.filter((_, i) => i !== index));
  };
  
  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (rating === 0) {
      setError('يرجى اختيار تقييم');
      return;
    }
    
    if (content.trim().length < 10) {
      setError('يرجى كتابة تعليق لا يقل عن 10 أحرف');
      return;
    }
    
    try {
      setLoading(true);
      
      // Upload images if any
      let uploadedImageUrls: string[] = [];
      
      if (images.length > 0) {
        const formData = new FormData();
        images.forEach(image => {
          formData.append('images', image);
        });
        
        const uploadResponse = await fetch('/api/uploads', {
          method: 'POST',
          body: formData
        });
        
        if (!uploadResponse.ok) {
          throw new Error('فشل في رفع الصور');
        }
        
        const uploadData = await uploadResponse.json();
        uploadedImageUrls = uploadData.urls;
      }
      
      // Submit review
      const reviewData = {
        company_id: companyId,
        city_id: cityId,
        rating,
        content,
        images: uploadedImageUrls
      };
      
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(reviewData)
      });
      
      if (!response.ok) {
        throw new Error('فشل في إرسال التقييم');
      }
      
      const data = await response.json();
      
      // Call onSubmit callback
      onSubmit(data.review);
      
      // Reset form
      setRating(0);
      setContent('');
      setImages([]);
      setImageUrls([]);
      setError('');
    } catch (err) {
      console.error('Error submitting review:', err);
      setError(err instanceof Error ? err.message : 'حدث خطأ أثناء إرسال التقييم');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="bg-white rounded-lg">
      <h3 className="text-xl font-bold text-gray-800 mb-4">كتابة تقييم</h3>
      
      {/* Target Information */}
      <div className="mb-6 p-4 bg-gray-50 rounded-md">
        <p className="text-gray-700">
          أنت تقوم بكتابة تقييم لـ:
          {companyName && <span className="font-semibold block">{companyName}</span>}
          {cityName && <span className="text-gray-500 text-sm block">في {cityName}</span>}
          {!companyName && cityName && <span className="font-semibold block">خدمات النقل في {cityName}</span>}
        </p>
      </div>
      
      {/* User Info */}
      {session?.user && (
        <div className="flex items-center mb-6">
          <div className="flex-shrink-0 h-10 w-10 ml-3">
            {session.user.image ? (
              <Image
                src={session.user.image}
                alt={session.user.name || 'المستخدم'}
                width={40}
                height={40}
                className="rounded-full"
              />
            ) : (
              <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                <span className="text-gray-500 font-medium">
                  {session.user.name?.charAt(0) || 'U'}
                </span>
              </div>
            )}
          </div>
          <div>
            <div className="text-sm font-medium text-gray-900">
              {session.user.name || 'مستخدم'}
            </div>
            <div className="text-xs text-gray-500">
              سيظهر اسمك وصورتك مع التقييم
            </div>
          </div>
        </div>
      )}
      
      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 rounded-lg p-4 mb-4">
          <p>{error}</p>
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        {/* Rating */}
        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-2">
            التقييم <span className="text-red-500">*</span>
          </label>
          <div className="flex">
            {[1, 2, 3, 4, 5].map(star => (
              <button
                key={star}
                type="button"
                onClick={() => handleRatingChange(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className="text-2xl ml-1 focus:outline-none"
                aria-label={`تقييم ${star} من 5`}
              >
                {star <= (hoverRating || rating) ? (
                  <StarIcon className="h-8 w-8 text-yellow-400" />
                ) : (
                  <StarOutlineIcon className="h-8 w-8 text-gray-300" />
                )}
              </button>
            ))}
          </div>
        </div>
        
        {/* Review Content */}
        <div className="mb-6">
          <label htmlFor="review-content" className="block text-gray-700 font-medium mb-2">
            التعليق <span className="text-red-500">*</span>
          </label>
          <textarea
            id="review-content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="اكتب تجربتك هنا..."
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            rows={5}
            required
            minLength={10}
            maxLength={1000}
          ></textarea>
          <div className="text-xs text-gray-500 mt-1 flex justify-between">
            <span>الحد الأدنى 10 أحرف</span>
            <span>{content.length}/1000</span>
          </div>
        </div>
        
        {/* Image Upload */}
        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-2">
            إضافة صور (اختياري)
          </label>
          
          <div className="flex flex-wrap gap-4">
            {/* Image Previews */}
            {imageUrls.map((url, index) => (
              <div key={index} className="relative h-24 w-24 border rounded-md overflow-hidden">
                <Image
                  src={url}
                  alt={`صورة ${index + 1}`}
                  fill
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveImage(index)}
                  className="absolute top-1 left-1 bg-white rounded-full p-0.5 shadow-md"
                  aria-label="إزالة الصورة"
                >
                  <XCircleIcon className="h-5 w-5 text-red-500" />
                </button>
              </div>
            ))}
            
            {/* Upload Button */}
            {imageUrls.length < 3 && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="h-24 w-24 border-2 border-dashed border-gray-300 rounded-md flex flex-col items-center justify-center text-gray-500 hover:border-primary hover:text-primary transition-colors"
              >
                <PhotoIcon className="h-8 w-8 mb-1" />
                <span className="text-xs">إضافة صورة</span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageUpload}
                  className="hidden"
                  multiple
                  aria-label="تحميل صور"
                  title="تحميل صور"
                />
              </button>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-2">
            يمكنك إضافة حتى 3 صور بحجم أقصى 5 ميجابايت لكل صورة
          </p>
        </div>
        
        {/* Submit Buttons */}
        <div className="flex justify-end space-x-3 space-x-reverse">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
            disabled={loading}
          >
            إلغاء
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading}
          >
            {loading ? 'جاري الإرسال...' : 'نشر التقييم'}
          </button>
        </div>
      </form>
    </div>
  );
}
