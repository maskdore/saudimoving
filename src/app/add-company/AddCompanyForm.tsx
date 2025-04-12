'use client';

import React, { useState } from 'react';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { CheckCircleIcon } from '@heroicons/react/24/solid';

// Form steps
const steps = [
  { id: 'company-info', name: 'معلومات الشركة' },
  { id: 'services', name: 'الخدمات المقدمة' },
  { id: 'service-areas', name: 'مناطق الخدمة' },
  { id: 'verification', name: 'التحقق' },
];

export default function AddCompanyForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    // Company Info
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    website: '',
    description: '',
    
    // Services
    services: {
      furnitureMoving: false,
      packagingServices: false,
      storageServices: false,
      assemblyServices: false,
      cleaningServices: false,
      specialItems: false,
    },
    
    // Service Areas
    serviceAreas: [] as string[],
    
    // Verification
    commercialRegister: null as File | null,
    taxCertificate: null as File | null,
    companyLogo: null as File | null,
    agreeToTerms: false,
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const breadcrumbItems = [
    { name: 'الرئيسية', href: '/' },
    { name: 'إضافة شركة', href: '/add-company', current: true },
  ];
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    
    if (name.startsWith('service-')) {
      const serviceName = name.replace('service-', '');
      setFormData({
        ...formData,
        services: {
          ...formData.services,
          [serviceName]: checked,
        },
      });
    } else {
      setFormData({ ...formData, [name]: checked });
    }
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target;
    if (files && files.length > 0) {
      setFormData({ ...formData, [name]: files[0] });
    }
  };
  
  const handleServiceAreaChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const options = e.target.options;
    const selectedAreas = [];
    
    for (let i = 0; i < options.length; i++) {
      if (options[i].selected) {
        selectedAreas.push(options[i].value);
      }
    }
    
    setFormData({ ...formData, serviceAreas: selectedAreas });
  };
  
  const nextStep = () => {
    setCurrentStep(currentStep + 1);
  };
  
  const prevStep = () => {
    setCurrentStep(currentStep - 1);
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };
  
  // Render form steps
  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div>
            <h2 className="text-xl font-bold text-primary mb-4">معلومات الشركة</h2>
            <p className="text-gray-600 mb-6">
              يرجى تقديم المعلومات الأساسية عن شركتك
            </p>
            
            <div className="space-y-4">
              <div>
                <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-1">
                  اسم الشركة <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="contactName" className="block text-sm font-medium text-gray-700 mb-1">
                  اسم المسؤول <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="contactName"
                  name="contactName"
                  value={formData.contactName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  البريد الإلكتروني <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                  رقم الهاتف <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-1">
                  الموقع الإلكتروني
                </label>
                <input
                  type="url"
                  id="website"
                  name="website"
                  value={formData.website}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                />
              </div>
              
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                  وصف الشركة <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                  required
                ></textarea>
              </div>
            </div>
          </div>
        );
      
      case 1:
        return (
          <div>
            <h2 className="text-xl font-bold text-primary mb-4">الخدمات المقدمة</h2>
            <p className="text-gray-600 mb-6">
              حدد الخدمات التي تقدمها شركتك
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="service-furnitureMoving"
                  name="service-furnitureMoving"
                  checked={formData.services.furnitureMoving}
                  onChange={handleCheckboxChange}
                  className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded ml-2"
                />
                <label htmlFor="service-furnitureMoving" className="text-sm font-medium text-gray-700">
                  نقل الأثاث
                </label>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="service-packagingServices"
                  name="service-packagingServices"
                  checked={formData.services.packagingServices}
                  onChange={handleCheckboxChange}
                  className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded ml-2"
                />
                <label htmlFor="service-packagingServices" className="text-sm font-medium text-gray-700">
                  خدمات التغليف
                </label>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="service-storageServices"
                  name="service-storageServices"
                  checked={formData.services.storageServices}
                  onChange={handleCheckboxChange}
                  className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded ml-2"
                />
                <label htmlFor="service-storageServices" className="text-sm font-medium text-gray-700">
                  خدمات التخزين
                </label>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="service-assemblyServices"
                  name="service-assemblyServices"
                  checked={formData.services.assemblyServices}
                  onChange={handleCheckboxChange}
                  className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded ml-2"
                />
                <label htmlFor="service-assemblyServices" className="text-sm font-medium text-gray-700">
                  خدمات الفك والتركيب
                </label>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="service-cleaningServices"
                  name="service-cleaningServices"
                  checked={formData.services.cleaningServices}
                  onChange={handleCheckboxChange}
                  className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded ml-2"
                />
                <label htmlFor="service-cleaningServices" className="text-sm font-medium text-gray-700">
                  خدمات التنظيف
                </label>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="service-specialItems"
                  name="service-specialItems"
                  checked={formData.services.specialItems}
                  onChange={handleCheckboxChange}
                  className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded ml-2"
                />
                <label htmlFor="service-specialItems" className="text-sm font-medium text-gray-700">
                  نقل الأغراض الخاصة (بيانو، تحف، إلخ)
                </label>
              </div>
            </div>
          </div>
        );
      
      case 2:
        return (
          <div>
            <h2 className="text-xl font-bold text-primary mb-4">مناطق الخدمة</h2>
            <p className="text-gray-600 mb-6">
              حدد المدن التي تقدم فيها خدماتك
            </p>
            
            <div>
              <label htmlFor="serviceAreas" className="block text-sm font-medium text-gray-700 mb-1">
                المدن <span className="text-red-500">*</span>
              </label>
              <p className="text-xs text-gray-500 mb-2">اضغط على Ctrl (أو Command على Mac) للاختيار المتعدد</p>
              <select
                id="serviceAreas"
                name="serviceAreas"
                multiple
                value={formData.serviceAreas}
                onChange={handleServiceAreaChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary h-64"
                required
              >
                <option value="riyadh">الرياض</option>
                <option value="jeddah">جدة</option>
                <option value="makkah">مكة المكرمة</option>
                <option value="madinah">المدينة المنورة</option>
                <option value="dammam">الدمام</option>
                <option value="khobar">الخبر</option>
                <option value="taif">الطائف</option>
                <option value="tabuk">تبوك</option>
                <option value="buraidah">بريدة</option>
                <option value="abha">أبها</option>
                <option value="jubail">الجبيل</option>
                <option value="ahsa">الأحساء</option>
                <option value="hail">حائل</option>
                <option value="najran">نجران</option>
                <option value="kharj">الخرج</option>
                {/* Add more cities as needed */}
              </select>
            </div>
          </div>
        );
      
      case 3:
        return (
          <div>
            <h2 className="text-xl font-bold text-primary mb-4">التحقق</h2>
            <p className="text-gray-600 mb-6">
              يرجى تحميل المستندات المطلوبة للتحقق من شركتك
            </p>
            
            <div className="space-y-6">
              <div>
                <label htmlFor="commercialRegister" className="block text-sm font-medium text-gray-700 mb-1">
                  السجل التجاري <span className="text-red-500">*</span>
                </label>
                <input
                  type="file"
                  id="commercialRegister"
                  name="commercialRegister"
                  onChange={handleFileChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">يجب أن يكون الملف بصيغة PDF أو JPG أو PNG، وحجم الملف لا يتجاوز 5 ميجابايت</p>
              </div>
              
              <div>
                <label htmlFor="taxCertificate" className="block text-sm font-medium text-gray-700 mb-1">
                  شهادة ضريبة القيمة المضافة <span className="text-red-500">*</span>
                </label>
                <input
                  type="file"
                  id="taxCertificate"
                  name="taxCertificate"
                  onChange={handleFileChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">يجب أن يكون الملف بصيغة PDF أو JPG أو PNG، وحجم الملف لا يتجاوز 5 ميجابايت</p>
              </div>
              
              <div>
                <label htmlFor="companyLogo" className="block text-sm font-medium text-gray-700 mb-1">
                  شعار الشركة
                </label>
                <input
                  type="file"
                  id="companyLogo"
                  name="companyLogo"
                  onChange={handleFileChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                />
                <p className="text-xs text-gray-500 mt-1">يجب أن يكون الملف بصيغة JPG أو PNG، وحجم الملف لا يتجاوز 2 ميجابايت</p>
              </div>
              
              <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input
                    id="agreeToTerms"
                    name="agreeToTerms"
                    type="checkbox"
                    checked={formData.agreeToTerms}
                    onChange={handleCheckboxChange}
                    className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded ml-2"
                    required
                  />
                </div>
                <div className="mr-3 text-sm">
                  <label htmlFor="agreeToTerms" className="font-medium text-gray-700">
                    أوافق على <a href="/terms" className="text-primary hover:underline" target="_blank">شروط الاستخدام</a> و <a href="/privacy" className="text-primary hover:underline" target="_blank">سياسة الخصوصية</a>
                  </label>
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };
  
  // Success message
  if (isSubmitted) {
    return (
      <div>
        <Breadcrumbs items={breadcrumbItems} />
        
        <div className="py-12 max-w-3xl mx-auto text-center">
          <div className="bg-white shadow-md rounded-lg p-8">
            <CheckCircleIcon className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-primary mb-4">تم استلام طلبك بنجاح!</h1>
            <p className="text-gray-600 mb-6">
              شكرًا لتقديم طلب إضافة شركتك إلى دليل Saudi Moving. سيقوم فريقنا بمراجعة طلبك والتواصل معك خلال 2-3 أيام عمل.
            </p>
            <a href="/" className="btn btn-primary">
              العودة إلى الصفحة الرئيسية
            </a>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div>
      <Breadcrumbs items={breadcrumbItems} />
      
      <div className="py-8">
        <h1 className="text-3xl font-bold text-primary mb-6">إضافة شركة</h1>
        <p className="text-gray-600 mb-8">
          أضف شركة نقل العفش الخاصة بك إلى دليل Saudi Moving للوصول إلى عملاء جدد
        </p>
        
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={`flex-1 text-center ${
                  index < steps.length - 1 ? 'border-b-2' : ''
                } ${
                  index <= currentStep
                    ? 'border-primary text-primary'
                    : 'border-gray-200 text-gray-400'
                } pb-2`}
              >
                <span className="text-sm font-medium">{step.name}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="bg-white shadow-md rounded-lg p-6 mb-6">
            {renderStep()}
          </div>
          
          {/* Navigation Buttons */}
          <div className="flex justify-between">
            {currentStep > 0 && (
              <button
                type="button"
                onClick={prevStep}
                className="btn btn-secondary"
              >
                السابق
              </button>
            )}
            
            {currentStep < steps.length - 1 ? (
              <button
                type="button"
                onClick={nextStep}
                className="btn btn-primary mr-auto"
              >
                التالي
              </button>
            ) : (
              <button
                type="submit"
                className={`btn btn-primary mr-auto ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'جاري الإرسال...' : 'إرسال الطلب'}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
