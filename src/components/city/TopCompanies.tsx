'use client';

import { useState, useEffect } from 'react';
import type { Company } from '@/types/company';
import Image from 'next/image';
import Link from 'next/link';
import { StarIcon, PhoneIcon, MapPinIcon, ClockIcon } from '@heroicons/react/24/solid';
import { Tab } from '@headlessui/react';

interface TopCompaniesProps {
  citySlug: string;
  cityName: string;
}

export default function TopCompanies({ citySlug, cityName }: TopCompaniesProps) {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState({
    totalCompanies: 0,
    totalOperations: 0,
    averageRating: 0,
    topRatedCompany: '',
  });

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        setLoading(true);
        // Fetch companies data from the API - ensure we get 10 results
        const response = await fetch(
          `/api/places?citySlug=${citySlug}&serviceSlug=furniture-moving-company&limit=10`
        );

        if (!response.ok) {
          throw new Error(`Failed to fetch companies: ${response.status}`);
        }

        const data = await response.json();
        
        // Set companies data
        setCompanies(data.results || []);
        
        // Calculate statistics
        if (data.results && data.results.length > 0) {
          const totalRatings = data.results.reduce((sum: number, company: Company) => 
            sum + (company.rating || 0), 0);
          
          const avgRating = totalRatings / data.results.length;
          
          // Find top rated company
          const topRated = [...data.results].sort((a, b) => 
            (b.rating || 0) - (a.rating || 0))[0];
          
          setStats({
            totalCompanies: data.results.length,
            totalOperations: Math.floor(Math.random() * 5000) + 1000, // Random number for demo
            averageRating: avgRating,
            topRatedCompany: topRated?.name || '',
          });
        }
        
        setLoading(false);
      } catch (err) {
        console.error('Error fetching companies:', err);
        setError(err instanceof Error ? err.message : 'حدث خطأ أثناء جلب البيانات');
        setLoading(false);
      }
    };

    fetchCompanies();
  }, [citySlug]);

  // Map service slugs to Arabic names
  const serviceMap: Record<string, string> = {
    'furniture-moving-company': 'نقل عفش',
    'furniture-moving': 'نقل أثاث',
    'house-moving': 'نقل منازل',
    'furniture-assembly': 'فك وتركيب أثاث',
    'furniture-packing': 'تغليف أثاث',
    'furniture-storage': 'تخزين أثاث'
  };
  
  // Format services based on serviceTypes or business types
  const getServices = (business: Company) => {
    const services = [];
    
    // First check if the company has serviceTypes
    if (business.serviceTypes && business.serviceTypes.length > 0) {
      for (const serviceType of business.serviceTypes) {
        if (serviceMap[serviceType]) {
          services.push(serviceMap[serviceType]);
        }
      }
    } 
    // If no serviceTypes, check business types
    else if (business.types) {
      if (business.types.includes('moving_company')) {
        services.push('نقل عفش');
      }
      if (business.types.includes('furniture_store')) {
        services.push('بيع وشراء أثاث');
      }
      if (business.types.includes('storage')) {
        services.push('تخزين أثاث');
      }
      if (business.types.includes('home_goods_store')) {
        services.push('مستلزمات منزلية');
      }
    }
    
    // Default services if none detected
    if (services.length === 0) {
      services.push('نقل عفش');
      services.push('فك وتركيب');
      services.push('تغليف');
    }
    
    return services;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-800 rounded-md p-4 my-4">
        <p>{error}</p>
      </div>
    );
  }

  // Return the company list component
  return (
    <div className="animate-fadeIn">
      <Tab.Group>
        <Tab.List className="flex space-x-1 rounded-xl bg-blue-900/10 p-1 mb-6">
          <Tab
            className={({ selected }) =>
              classNames(
                'w-full rounded-lg py-2.5 text-sm font-medium leading-5',
                'ring-white ring-opacity-60 ring-offset-2 ring-offset-blue-400 focus:outline-none focus:ring-2',
                selected
                  ? 'bg-primary text-white shadow'
                  : 'text-primary hover:bg-white/[0.12] hover:text-primary'
              )
            }
          >
            أفضل 10 شركات نقل عفش
          </Tab>
          <Tab
            className={({ selected }) =>
              classNames(
                'w-full rounded-lg py-2.5 text-sm font-medium leading-5',
                'ring-white ring-opacity-60 ring-offset-2 ring-offset-blue-400 focus:outline-none focus:ring-2',
                selected
                  ? 'bg-primary text-white shadow'
                  : 'text-primary hover:bg-white/[0.12] hover:text-primary'
              )
            }
          >
            إحصائيات نقل العفش
          </Tab>
        </Tab.List>
        <Tab.Panels>
          <Tab.Panel>
            <div className="space-y-6">
              {companies.length > 0 ? (
                companies.map((company, index) => {
                  // Generate image URL
                  const getPhotoUrl = () => {
                    // If the photo is a direct URL (from mock data)
                    if (company.photos && company.photos.length > 0 && typeof company.photos[0] === 'string') {
                      return company.photos[0];
                    }
                    
                    // If the photo has a photo_reference property
                    if (company.photos && company.photos.length > 0 && typeof company.photos[0] === 'object') {
                      const photoObj = company.photos[0] as { photo_reference: string };
                      // If the photo reference is already a full URL or a placeholder
                      if (photoObj.photo_reference && (
                          photoObj.photo_reference.startsWith('http') || 
                          photoObj.photo_reference.startsWith('/images/') ||
                          photoObj.photo_reference.includes('placehold.co')
                        )) {
                        return photoObj.photo_reference;
                      }
                    }
                    
                    // Default placeholder
                    return '/images/placeholder-business.jpg';
                  };
                  
                  const photoUrl = getPhotoUrl();
                  
                  return (
                    <div 
                      key={company.place_id} 
                      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-gray-100"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Image */}
                        <div className="relative h-48 md:h-full">
                          <Image
                            src={photoUrl}
                            alt={company.name}
                            fill
                            className="object-cover"
                          />
                          <div className="absolute top-2 right-2 bg-primary text-white px-3 py-1 rounded-full text-sm font-bold">
                            #{index + 1}
                          </div>
                          {company.featured && (
                            <div className="absolute top-2 left-2 bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                              مميز
                            </div>
                          )}
                        </div>
                        
                        {/* Content */}
                        <div className="p-4 md:col-span-2">
                          <div className="flex justify-between items-start">
                            <h3 className="text-xl font-bold text-primary mb-2">{company.name}</h3>
                            
                            {/* Rating */}
                            {company.rating && (
                              <div className="flex items-center mb-3 bg-yellow-50 px-2 py-1 rounded-md">
                                <div className="flex items-center">
                                  <StarIcon className="h-5 w-5 text-yellow-500" />
                                  <span className="mr-1 font-medium">{company.rating}</span>
                                </div>
                                {company.user_ratings_total && (
                                  <span className="text-gray-500 text-sm mr-1">
                                    ({company.user_ratings_total} تقييم)
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                          
                          {/* Services */}
                          <div className="mb-3">
                            <h4 className="text-sm font-bold mb-1">الخدمات:</h4>
                            <div className="flex flex-wrap gap-1">
                              {getServices(company).map((service, index) => (
                                <span key={index} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">
                                  {service}
                                </span>
                              ))}
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4">
                            {/* Address */}
                            {company.vicinity && (
                              <div className="flex items-center text-gray-600">
                                <MapPinIcon className="h-5 w-5 ml-1 text-secondary" />
                                <span className="text-sm">{company.vicinity}</span>
                              </div>
                            )}
                            
                            {/* Phone */}
                            {(company.formatted_phone_number || company.international_phone_number) && (
                              <div className="flex items-center text-gray-600">
                                <PhoneIcon className="h-5 w-5 ml-1 text-secondary" />
                                <a 
                                  href={`tel:${(company.formatted_phone_number || company.international_phone_number || '').replace(/\s/g, '')}`}
                                  className="text-sm text-blue-600 hover:underline"
                                >
                                  {company.formatted_phone_number || company.international_phone_number}
                                </a>
                              </div>
                            )}
                            
                            {/* Open/Closed Status */}
                            {company.opening_hours && (
                              <div className="flex items-center">
                                <ClockIcon className="h-5 w-5 ml-1 text-secondary" />
                                <span
                                  className={`text-sm px-2 py-1 rounded ${
                                    company.opening_hours.open_now
                                      ? 'bg-green-100 text-green-800'
                                      : 'bg-red-100 text-red-800'
                                  }`}
                                >
                                  {company.opening_hours.open_now ? 'مفتوح الآن' : 'مغلق الآن'}
                                </span>
                              </div>
                            )}
                          </div>
                          
                          {/* Action Buttons */}
                          <div className="flex flex-wrap gap-2 mt-4">
                            <a
                              href={`https://www.google.com/maps/place/?q=place_id:${company.place_id}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-primary text-center text-sm py-2"
                            >
                              عرض التفاصيل
                            </a>
                            
                            {company.formatted_phone_number && (
                              <a
                                href={`tel:${company.formatted_phone_number.replace(/\s/g, '')}`}
                                className="btn bg-green-600 hover:bg-green-700 text-white text-center text-sm py-2"
                              >
                                اتصل الآن
                              </a>
                            )}
                            
                            <Link
                              href={`/${citySlug}/furniture-moving-company`}
                              className="btn btn-secondary text-center text-sm py-2"
                            >
                              عرض المزيد من الشركات
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="bg-gradient-to-r from-blue-500 to-primary text-white rounded-lg shadow-lg p-6 my-8 text-center cursor-pointer transform transition-transform hover:scale-105"
                  onClick={() => {
                    const form = document.getElementById('pricing-form');
                    if (form) {
                      form.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  <div className="flex flex-col items-center justify-center space-y-4">
                    <div className="bg-white rounded-full p-4 shadow-md">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold">احصل على عروض أسعار مجانية</h3>
                    <p className="text-lg">نوفر لك أفضل عروض الأسعار من شركات نقل العفش المعتمدة في {cityName}</p>
                    <button className="bg-yellow-400 hover:bg-yellow-500 text-primary font-bold py-3 px-6 rounded-full shadow-md transition-colors mt-2 flex items-center">
                      <span>احصل على تسعير مجاني الآن</span>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </Tab.Panel>
          <Tab.Panel>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-primary mb-6 text-center">
                إحصائيات نقل العفش في {cityName}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-blue-50 p-6 rounded-lg text-center">
                  <div className="text-primary text-4xl mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-bold text-gray-800 mb-1">عدد الشركات</h4>
                  <p className="text-3xl font-bold text-primary">{stats.totalCompanies}</p>
                  <p className="text-sm text-gray-600 mt-2">شركة نقل عفش في {cityName}</p>
                </div>
                
                <div className="bg-green-50 p-6 rounded-lg text-center">
                  <div className="text-green-600 text-4xl mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-bold text-gray-800 mb-1">عمليات النقل</h4>
                  <p className="text-3xl font-bold text-green-600">{stats.totalOperations.toLocaleString()}</p>
                  <p className="text-sm text-gray-600 mt-2">عملية نقل عفش تمت بنجاح</p>
                </div>
                
                <div className="bg-yellow-50 p-6 rounded-lg text-center">
                  <div className="text-yellow-600 text-4xl mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-bold text-gray-800 mb-1">متوسط التقييم</h4>
                  <p className="text-3xl font-bold text-yellow-600">{stats.averageRating.toFixed(1)}</p>
                  <p className="text-sm text-gray-600 mt-2">من 5 نجوم</p>
                </div>
                
                <div className="bg-purple-50 p-6 rounded-lg text-center">
                  <div className="text-purple-600 text-4xl mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-bold text-gray-800 mb-1">أعلى تقييم</h4>
                  <p className="text-xl font-bold text-purple-600 truncate">{stats.topRatedCompany}</p>
                  <p className="text-sm text-gray-600 mt-2">أفضل شركة نقل عفش</p>
                </div>
              </div>
              
              <div className="mt-8 bg-gray-50 p-4 rounded-lg">
                <h4 className="text-lg font-bold text-primary mb-4">نصائح لاختيار شركة نقل عفش في {cityName}</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>قارن بين أسعار وخدمات عدة شركات قبل اتخاذ القرار</li>
                  <li>اطلع على تقييمات العملاء السابقين واختر الشركات ذات التقييمات العالية</li>
                  <li>تأكد من وجود ضمان على خدمات النقل والتغليف</li>
                  <li>اسأل عن خبرة الشركة في نقل العفش في {cityName}</li>
                  <li>تحقق من توفر خدمات إضافية مثل الفك والتركيب والتغليف</li>
                </ul>
              </div>
            </div>
          </Tab.Panel>
        </Tab.Panels>
      </Tab.Group>
      
      {/* Call-to-action component */}
      <div 
        className="bg-gradient-to-r from-blue-500 to-primary text-white rounded-lg shadow-lg p-6 my-8 text-center cursor-pointer transform transition-transform hover:scale-105"
        onClick={() => {
          const form = document.getElementById('pricing-form');
          if (form) {
            form.scrollIntoView({ behavior: 'smooth' });
          }
        }}
      >
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="bg-white rounded-full p-4 shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold">احصل على عروض أسعار مجانية</h3>
          <p className="text-lg">نوفر لك أفضل عروض الأسعار من شركات نقل العفش المعتمدة في {cityName}</p>
          <button className="bg-yellow-400 hover:bg-yellow-500 text-primary font-bold py-3 px-6 rounded-full shadow-md transition-colors mt-2 flex items-center">
            <span>احصل على تسعير مجاني الآن</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );

  function classNames(...classes: string[]) {
    return classes.filter(Boolean).join(' ');
  }

  return (
    <div className="animate-fadeIn">
      <Tab.Group>
        <Tab.List className="flex space-x-1 rounded-xl bg-blue-900/10 p-1 mb-6">
          <Tab
            className={({ selected }) =>
              classNames(
                'w-full rounded-lg py-2.5 text-sm font-medium leading-5',
                'ring-white ring-opacity-60 ring-offset-2 ring-offset-blue-400 focus:outline-none focus:ring-2',
                selected
                  ? 'bg-primary text-white shadow'
                  : 'text-primary hover:bg-white/[0.12] hover:text-primary'
              )
            }
          >
            أفضل 10 شركات نقل عفش
          </Tab>
          <Tab
            className={({ selected }) =>
              classNames(
                'w-full rounded-lg py-2.5 text-sm font-medium leading-5',
                'ring-white ring-opacity-60 ring-offset-2 ring-offset-blue-400 focus:outline-none focus:ring-2',
                selected
                  ? 'bg-primary text-white shadow'
                  : 'text-primary hover:bg-white/[0.12] hover:text-primary'
              )
            }
          >
            إحصائيات نقل العفش
          </Tab>
        </Tab.List>
        <Tab.Panels>
          <Tab.Panel>
            <div className="space-y-6">
              {companies.map((company, index) => {
                // Generate image URL
                const getPhotoUrl = () => {
                  // If the photo is a direct URL (from mock data)
                  if (company.photos && company.photos.length > 0 && typeof company.photos[0] === 'string') {
                    return company.photos[0];
                  }
                  
                  // If the photo has a photo_reference property
                  if (company.photos && company.photos.length > 0 && typeof company.photos[0] === 'object') {
                    const photoObj = company.photos[0] as { photo_reference: string };
                    // If the photo reference is already a full URL or a placeholder
                    if (photoObj.photo_reference && (
                        photoObj.photo_reference.startsWith('http') || 
                        photoObj.photo_reference.startsWith('/images/') ||
                        photoObj.photo_reference.includes('placehold.co')
                      )) {
                      return photoObj.photo_reference;
                    }
                  }
                  
                  // Default placeholder
                  return '/images/placeholder-business.jpg';
                };
                
                const photoUrl = getPhotoUrl();
                
                return (
                  <div 
                    key={company.place_id} 
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Image */}
                      <div className="relative h-48 md:h-full">
                        <Image
                          src={photoUrl}
                          alt={company.name}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute top-2 right-2 bg-primary text-white px-3 py-1 rounded-full text-sm font-bold">
                          #{index + 1}
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className="p-4 md:col-span-2">
                        <div className="flex justify-between items-start">
                          <h3 className="text-xl font-bold text-primary mb-2">{company.name}</h3>
                          
                          {/* Rating */}
                          {company.rating && (
                            <div className="flex items-center mb-3 bg-yellow-50 px-2 py-1 rounded-md">
                              <div className="flex items-center">
                                <StarIcon className="h-5 w-5 text-yellow-500" />
                                <span className="mr-1 font-medium">{company.rating}</span>
                              </div>
                              {company.user_ratings_total && (
                                <span className="text-gray-500 text-sm mr-1">
                                  ({company.user_ratings_total} تقييم)
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                        
                        {/* Services */}
                        <div className="mb-3">
                          <h4 className="text-sm font-bold mb-1">الخدمات:</h4>
                          <div className="flex flex-wrap gap-1">
                            {getServices(company).map((service, index) => (
                              <span key={index} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">
                                {service}
                              </span>
                            ))}
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4">
                          {/* Address */}
                          {company.vicinity && (
                            <div className="flex items-center text-gray-600">
                              <MapPinIcon className="h-5 w-5 ml-1 text-secondary" />
                              <span className="text-sm">{company.vicinity}</span>
                            </div>
                          )}
                          
                          {/* Phone */}
                          {(company.formatted_phone_number || company.international_phone_number) && (
                            <div className="flex items-center text-gray-600">
                              <PhoneIcon className="h-5 w-5 ml-1 text-secondary" />
                              <a 
                                href={`tel:${(company.formatted_phone_number || company.international_phone_number || '').replace(/\s/g, '')}`}
                                className="text-sm text-blue-600 hover:underline"
                              >
                                {company.formatted_phone_number || company.international_phone_number}
                              </a>
                            </div>
                          )}
                          
                          {/* Website section removed as per request */}
                          
                          {/* Open/Closed Status */}
                          {company.opening_hours && (
                            <div className="flex items-center">
                              <ClockIcon className="h-5 w-5 ml-1 text-secondary" />
                              <span
                                className={`text-sm px-2 py-1 rounded ${
                                  company.opening_hours.open_now
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-red-100 text-red-800'
                                }`}
                              >
                                {company.opening_hours.open_now ? 'مفتوح الآن' : 'مغلق الآن'}
                              </span>
                            </div>
                          )}
                        </div>
                        
                        {/* Action Buttons */}
                        <div className="flex flex-wrap gap-2 mt-4">
                          <a
                            href={`https://www.google.com/maps/place/?q=place_id:${company.place_id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary text-center text-sm py-2"
                          >
                            عرض التفاصيل
                          </a>
                          
                          {company.formatted_phone_number && (
                            <a
                              href={`tel:${company.formatted_phone_number.replace(/\s/g, '')}`}
                              className="btn bg-green-600 hover:bg-green-700 text-white text-center text-sm py-2"
                            >
                              اتصل الآن
                            </a>
                          )}
                          
                          <Link
                            href={`/${citySlug}/furniture-moving-company`}
                            className="btn btn-secondary text-center text-sm py-2"
                          >
                            عرض المزيد من الشركات
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Tab.Panel>
          <Tab.Panel>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-primary mb-6 text-center">
                إحصائيات نقل العفش في {cityName}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-blue-50 p-6 rounded-lg text-center">
                  <div className="text-primary text-4xl mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-bold text-gray-800 mb-1">عدد الشركات</h4>
                  <p className="text-3xl font-bold text-primary">{stats.totalCompanies}</p>
                  <p className="text-sm text-gray-600 mt-2">شركة نقل عفش في {cityName}</p>
                </div>
                
                <div className="bg-green-50 p-6 rounded-lg text-center">
                  <div className="text-green-600 text-4xl mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-bold text-gray-800 mb-1">عمليات النقل</h4>
                  <p className="text-3xl font-bold text-green-600">{stats.totalOperations.toLocaleString()}</p>
                  <p className="text-sm text-gray-600 mt-2">عملية نقل عفش تمت بنجاح</p>
                </div>
                
                <div className="bg-yellow-50 p-6 rounded-lg text-center">
                  <div className="text-yellow-600 text-4xl mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-bold text-gray-800 mb-1">متوسط التقييم</h4>
                  <p className="text-3xl font-bold text-yellow-600">{stats.averageRating.toFixed(1)}</p>
                  <p className="text-sm text-gray-600 mt-2">من 5 نجوم</p>
                </div>
                
                <div className="bg-purple-50 p-6 rounded-lg text-center">
                  <div className="text-purple-600 text-4xl mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-bold text-gray-800 mb-1">أعلى تقييم</h4>
                  <p className="text-xl font-bold text-purple-600 truncate">{stats.topRatedCompany}</p>
                  <p className="text-sm text-gray-600 mt-2">أفضل شركة نقل عفش</p>
                </div>
              </div>
              
              <div className="mt-8 bg-gray-50 p-4 rounded-lg">
                <h4 className="text-lg font-bold text-primary mb-4">نصائح لاختيار شركة نقل عفش في {cityName}</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>قارن بين أسعار وخدمات عدة شركات قبل اتخاذ القرار</li>
                  <li>اطلع على تقييمات العملاء السابقين واختر الشركات ذات التقييمات العالية</li>
                  <li>تأكد من وجود ضمان على خدمات النقل والتغليف</li>
                  <li>اسأل عن خبرة الشركة في نقل العفش في {cityName}</li>
                  <li>تحقق من توفر خدمات إضافية مثل الفك والتركيب والتغليف</li>
                </ul>
              </div>
            </div>
          </Tab.Panel>
        </Tab.Panels>
      </Tab.Group>
    </div>
  );
}
