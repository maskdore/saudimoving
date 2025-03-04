'use client';

import { useState } from 'react';

// Furniture items with their weights
const furnitureItems = [
  { id: 'bed', name: 'سرير', weight: 100, icon: '🛏️' },
  { id: 'wardrobe', name: 'خزانة ملابس', weight: 150, icon: '🪑' },
  { id: 'sofa', name: 'كنبة', weight: 80, icon: '🛋️' },
  { id: 'table', name: 'طاولة', weight: 50, icon: '🪑' },
  { id: 'chair', name: 'كرسي', weight: 15, icon: '🪑' },
  { id: 'refrigerator', name: 'ثلاجة', weight: 120, icon: '❄️' },
  { id: 'washing_machine', name: 'غسالة', weight: 90, icon: '🧺' },
  { id: 'tv', name: 'تلفزيون', weight: 30, icon: '📺' },
];

// Apartment sizes for complete furniture moving
const apartmentSizes = [
  { id: 'studio', name: 'استوديو', rooms: 1, weight: 500 },
  { id: 'one_bedroom', name: 'غرفة نوم واحدة', rooms: 2, weight: 1000 },
  { id: 'two_bedroom', name: 'غرفتين نوم', rooms: 3, weight: 1500 },
  { id: 'three_bedroom', name: 'ثلاث غرف نوم', rooms: 4, weight: 2000 },
  { id: 'four_bedroom', name: 'أربع غرف نوم', rooms: 5, weight: 2500 },
  { id: 'villa', name: 'فيلا', rooms: 6, weight: 3500 },
];

// Popular cities with distances from Riyadh (in km)
const cities = [
  { id: 'riyadh', name: 'الرياض', distanceFromRiyadh: 0 },
  { id: 'jeddah', name: 'جدة', distanceFromRiyadh: 950 },
  { id: 'makkah', name: 'مكة المكرمة', distanceFromRiyadh: 870 },
  { id: 'madinah', name: 'المدينة المنورة', distanceFromRiyadh: 850 },
  { id: 'dammam', name: 'الدمام', distanceFromRiyadh: 395 },
  { id: 'khobar', name: 'الخبر', distanceFromRiyadh: 410 },
  { id: 'taif', name: 'الطائف', distanceFromRiyadh: 780 },
  { id: 'tabuk', name: 'تبوك', distanceFromRiyadh: 950 },
  { id: 'buraidah', name: 'بريدة', distanceFromRiyadh: 330 },
  { id: 'abha', name: 'أبها', distanceFromRiyadh: 850 },
  { id: 'jazan', name: 'جازان', distanceFromRiyadh: 1000 },
  { id: 'najran', name: 'نجران', distanceFromRiyadh: 950 },
  { id: 'hofuf', name: 'الهفوف', distanceFromRiyadh: 320 },
  { id: 'yanbu', name: 'ينبع', distanceFromRiyadh: 990 },
  { id: 'jubail', name: 'الجبيل', distanceFromRiyadh: 440 },
  { id: 'hail', name: 'حائل', distanceFromRiyadh: 640 },
  { id: 'khamis-mushait', name: 'خميس مشيط', distanceFromRiyadh: 870 },
  { id: 'al-kharj', name: 'الخرج', distanceFromRiyadh: 80 },
  { id: 'sakaka', name: 'سكاكا', distanceFromRiyadh: 1020 },
  { id: 'arar', name: 'عرعر', distanceFromRiyadh: 1300 },
];

// Services with their prices
const services = [
  { id: 'disassembly_assembly', name: 'فك وتركيب', price: 300 },
  { id: 'packaging', name: 'تغليف', price: 200 },
  { id: 'storage', name: 'تخزين مؤقت', price: 500 },
  { id: 'cleaning', name: 'تنظيف', price: 250 },
];

// Distance price factors based on distance ranges
const distancePriceFactors = [
  { min: 0, max: 100, factor: 1.5 },
  { min: 101, max: 300, factor: 1.2 },
  { min: 301, max: 600, factor: 1.0 },
  { min: 601, max: 1000, factor: 0.8 },
  { min: 1001, max: 9999, factor: 0.7 },
];

interface FreePricingFormProps {
  initialCitySlug?: string;
  onFormSubmitted?: () => void;
}

export default function FreePricingForm({ initialCitySlug = 'riyadh', onFormSubmitted }: FreePricingFormProps) {
  // State for form inputs
  const [fromCity, setFromCity] = useState(initialCitySlug);
  const [toCity, setToCity] = useState('jeddah');
  const [selectedItems, setSelectedItems] = useState<{ [key: string]: number }>({});
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [floor, setFloor] = useState(0);
  const [hasElevator, setHasElevator] = useState(true);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [moveType, setMoveType] = useState<'individual_items' | 'complete_apartment'>('individual_items');
  const [apartmentSize, setApartmentSize] = useState('studio');
  
  // State for calculation results
  const [totalWeight, setTotalWeight] = useState(0);
  const [basePrice, setBasePrice] = useState(0);
  const [servicesPrice, setServicesPrice] = useState(0);
  const [floorPrice, setFloorPrice] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(0);
  
  // State for form submission
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  
  // Calculate distance when cities change
  const calculateDistance = () => {
    const from = cities.find(city => city.id === fromCity);
    const to = cities.find(city => city.id === toCity);
    
    if (from && to) {
      // Simple distance calculation based on distances from Riyadh
      if (fromCity === 'riyadh') {
        return to.distanceFromRiyadh;
      } else if (toCity === 'riyadh') {
        return from.distanceFromRiyadh;
      } else {
        // More accurate calculation for cities not involving Riyadh
        // This is a simplified approximation
        const latLongDistance = Math.abs(from.distanceFromRiyadh - to.distanceFromRiyadh);
        // Add 20% for indirect routes
        return Math.round(latLongDistance * 1.2);
      }
    }
    return 0;
  };
  
  // Get distance price factor based on distance
  const getDistancePriceFactor = (distance: number) => {
    const factor = distancePriceFactors.find(
      factor => distance >= factor.min && distance <= factor.max
    );
    return factor ? factor.factor : 1.0;
  };
  
  // Calculate prices with improved algorithm
  const calculatePrices = () => {
    let weight = 0;
    
    // Calculate weight based on move type
    if (moveType === 'complete_apartment') {
      // Get apartment size weight
      const apartment = apartmentSizes.find(size => size.id === apartmentSize);
      weight = apartment ? apartment.weight : 0;
    } else {
      // Calculate weight from individual items
      Object.entries(selectedItems).forEach(([itemId, count]) => {
        const item = furnitureItems.find(item => item.id === itemId);
        if (item) {
          weight += item.weight * count;
        }
      });
    }
    
    // Calculate distance and get price factor
    const distance = calculateDistance();
    const distanceFactor = getDistancePriceFactor(distance);
    
    // Base price calculation - more sophisticated formula
    // Base rate: 0.8 SAR per kg per 100 km, adjusted by distance factor
    const baseRate = 0.8;
    const weightPrice = weight * (distance / 100) * baseRate * distanceFactor;
    
    // Minimum base price to ensure profitability for short distances
    const minBasePrice = Math.max(weightPrice, 300);
    
    // Services price
    let servicesTotal = 0;
    selectedServices.forEach(serviceId => {
      const service = services.find(service => service.id === serviceId);
      if (service) {
        servicesTotal += service.price;
      }
    });
    
    // Floor price (if no elevator)
    let floorCost = 0;
    if (!hasElevator && floor > 0) {
      // Progressive pricing for higher floors
      const floorRates = [0, 100, 150, 200, 250, 300];
      floorCost = floorRates[Math.min(floor, floorRates.length - 1)];
      
      // Add weight factor for higher floors
      floorCost += Math.round(weight * 0.05); // 5% of weight as additional cost
    }
    
    // Calculate total price
    const calculatedTotalPrice = minBasePrice + servicesTotal + floorCost;
    
    // Set price range (15% variation)
    const minPriceValue = Math.round(calculatedTotalPrice * 0.85);
    const maxPriceValue = Math.round(calculatedTotalPrice * 1.15);
    
    // Set state
    setTotalWeight(weight);
    setBasePrice(minBasePrice);
    setServicesPrice(servicesTotal);
    setFloorPrice(floorCost);
    setTotalPrice(calculatedTotalPrice);
    setMinPrice(minPriceValue);
    setMaxPrice(maxPriceValue);
    setShowResult(true);
  };
  
  // Handle item count change
  const handleItemCountChange = (itemId: string, count: number) => {
    setSelectedItems(prev => ({
      ...prev,
      [itemId]: count,
    }));
  };
  
  // Handle service selection
  const handleServiceChange = (serviceId: string) => {
    setSelectedServices(prev => {
      if (prev.includes(serviceId)) {
        return prev.filter(id => id !== serviceId);
      } else {
        return [...prev, serviceId];
      }
    });
  };
  
  // Handle move type change
  const handleMoveTypeChange = (type: 'individual_items' | 'complete_apartment') => {
    setMoveType(type);
    // Reset selected items if switching to complete apartment
    if (type === 'complete_apartment') {
      setSelectedItems({});
    }
  };
  
  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Calculate prices first
    calculatePrices();
    
    // Validate items selection based on move type
    if (moveType === 'individual_items') {
      const hasItems = Object.values(selectedItems).some(count => count > 0);
      if (!hasItems) {
        setSubmitError('الرجاء اختيار قطعة أثاث واحدة على الأقل');
        return;
      }
    }
    
    // Validate required fields
    if (!name.trim() || !phone.trim()) {
      setSubmitError('الرجاء إدخال الاسم ورقم الهاتف');
      return;
    }
    
    try {
      setIsSubmitting(true);
      setSubmitError('');
      
      // Get city names instead of IDs
      const fromCityName = cities.find(city => city.id === fromCity)?.name || fromCity;
      const toCityName = cities.find(city => city.id === toCity)?.name || toCity;
      
      // Calculate distance
      const distance = calculateDistance();
      
      // Get apartment size name if applicable
      let moveTypeDescription = 'قطع أثاث متفرقة';
      if (moveType === 'complete_apartment') {
        const apartment = apartmentSizes.find(size => size.id === apartmentSize);
        moveTypeDescription = `نقل أثاث كامل (${apartment?.name || ''})`;
      }
      
      // Prepare form data with all required fields
      const formData = {
        name,
        phone,
        fromCity: fromCityName,
        toCity: toCityName,
        distance,
        floor,
        hasElevator,
        moveType: moveTypeDescription,
        apartmentSize: moveType === 'complete_apartment' ? apartmentSize : '',
        items: selectedItems,
        services: selectedServices,
        totalWeight,
        basePrice,
        servicesPrice,
        floorPrice,
        totalPrice,
        minPrice,
        maxPrice,
        message: `تقدير سعر نقل عفش من ${fromCityName} إلى ${toCityName}`
      };
      
      // Submit to API
      const response = await fetch('/api/pricing-form', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.message || 'حدث خطأ أثناء إرسال البيانات');
      }
      
      setSubmitSuccess(true);
      
      // Store in localStorage that the form was submitted successfully
      localStorage.setItem('pricingFormSubmitted', 'true');
      
      // Call onFormSubmitted callback if provided
      if (onFormSubmitted) {
        onFormSubmitted();
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitError(error instanceof Error ? error.message : 'حدث خطأ أثناء إرسال البيانات');
      setSubmitSuccess(false);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <div id="pricing-form" className="card p-6 bg-white shadow-md rounded-lg">
      <h2 className="text-2xl font-cairo font-bold text-black mb-6 text-center">احصل على تسعير مجاني</h2>
      
      <form onSubmit={handleSubmit}>
        {/* Move Type Selection */}
        <div className="mb-6">
          <h3 className="text-xl font-cairo font-semibold text-black mb-3">نوع النقل</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div 
              className={`p-4 border rounded-lg cursor-pointer text-center ${
                moveType === 'individual_items' 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-200'
              }`}
              onClick={() => handleMoveTypeChange('individual_items')}
            >
              <h4 className="font-cairo font-bold text-lg mb-2">قطع أثاث متفرقة</h4>
              <p className="text-sm text-gray-600">اختر هذا الخيار إذا كنت تريد نقل قطع أثاث محددة</p>
            </div>
            
            <div 
              className={`p-4 border rounded-lg cursor-pointer text-center ${
                moveType === 'complete_apartment' 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-200'
              }`}
              onClick={() => handleMoveTypeChange('complete_apartment')}
            >
              <h4 className="font-cairo font-bold text-lg mb-2">نقل أثاث كامل</h4>
              <p className="text-sm text-gray-600">اختر هذا الخيار إذا كنت تريد نقل أثاث منزل كامل</p>
            </div>
          </div>
        </div>
        
        {/* Apartment Size Selection (if complete apartment) */}
        {moveType === 'complete_apartment' && (
          <div className="mb-6">
            <h3 className="text-xl font-cairo font-semibold text-black mb-3">حجم المنزل</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {apartmentSizes.map(size => (
                <div 
                  key={size.id}
                  className={`p-3 border rounded-lg cursor-pointer text-center ${
                    apartmentSize === size.id 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200'
                  }`}
                  onClick={() => setApartmentSize(size.id)}
                >
                  <h4 className="font-cairo font-bold">{size.name}</h4>
                  <p className="text-xs text-gray-600">{size.rooms} غرفة</p>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Cities Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label htmlFor="fromCity" className="block text-base font-almarai font-medium text-black mb-1">
              من مدينة
            </label>
            <select
              id="fromCity"
              value={fromCity}
              onChange={(e) => setFromCity(e.target.value)}
              className="select w-full font-almarai text-black"
            >
              {cities.map(city => (
                <option key={city.id} value={city.id} className="text-black">{city.name}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label htmlFor="toCity" className="block text-base font-almarai font-medium text-black mb-1">
              إلى مدينة
            </label>
            <select
              id="toCity"
              value={toCity}
              onChange={(e) => setToCity(e.target.value)}
              className="select w-full font-almarai text-black"
            >
              {cities.map(city => (
                <option key={city.id} value={city.id} className="text-black">{city.name}</option>
              ))}
            </select>
          </div>
        </div>
        
        {/* Floor Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label htmlFor="floor" className="block text-base font-almarai font-medium text-black mb-1">
              الطابق
            </label>
            <select
              id="floor"
              value={floor}
              onChange={(e) => setFloor(parseInt(e.target.value))}
              className="select w-full font-almarai text-black"
            >
              <option value="0" className="text-black">الطابق الأرضي</option>
              <option value="1" className="text-black">الطابق الأول</option>
              <option value="2" className="text-black">الطابق الثاني</option>
              <option value="3" className="text-black">الطابق الثالث</option>
              <option value="4" className="text-black">الطابق الرابع</option>
              <option value="5" className="text-black">الطابق الخامس</option>
            </select>
          </div>
          
          <div className="flex items-center">
            <input
              type="checkbox"
              id="hasElevator"
              checked={hasElevator}
              onChange={(e) => setHasElevator(e.target.checked)}
              className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded ml-2"
            />
            <label htmlFor="hasElevator" className="text-base font-almarai font-medium text-black">
              يوجد مصعد
            </label>
          </div>
        </div>
        
        {/* Furniture Items (if individual items) */}
        {moveType === 'individual_items' && (
          <div className="mb-6">
            <h3 className="text-xl font-cairo font-semibold text-black mb-3">الأثاث</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {furnitureItems.map(item => (
                <div key={item.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-md">
                  <div className="flex items-center">
                    <span className="text-xl ml-2">{item.icon}</span>
                    <span className="font-almarai text-base text-black">{item.name}</span>
                  </div>
                  
                  <div className="flex items-center">
                    <button
                      type="button"
                      onClick={() => handleItemCountChange(item.id, Math.max(0, (selectedItems[item.id] || 0) - 1))}
                      className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-md text-black"
                    >
                      -
                    </button>
                    
                    <span className="w-8 text-center font-almarai text-black">
                      {selectedItems[item.id] || 0}
                    </span>
                    
                    <button
                      type="button"
                      onClick={() => handleItemCountChange(item.id, (selectedItems[item.id] || 0) + 1)}
                      className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-md text-black"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Additional Services */}
        <div className="mb-6">
          <h3 className="text-xl font-cairo font-semibold text-black mb-3">خدمات إضافية</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services.map(service => (
              <div key={service.id} className="flex items-center p-3 border border-gray-200 rounded-md">
                <input
                  type="checkbox"
                  id={service.id}
                  checked={selectedServices.includes(service.id)}
                  onChange={() => handleServiceChange(service.id)}
                  className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded ml-2"
                />
                <label htmlFor={service.id} className="flex-1 font-almarai text-base text-black">
                  {service.name}
                </label>
                <span className="text-black font-almarai text-base">{service.price} ريال</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label htmlFor="name" className="block text-base font-almarai font-medium text-black mb-1">
              الاسم
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input w-full font-almarai text-black"
              placeholder="أدخل اسمك"
              required
            />
          </div>
          
          <div>
            <label htmlFor="phone" className="block text-base font-almarai font-medium text-black mb-1">
              رقم الجوال
            </label>
            <input
              type="tel"
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="input w-full font-almarai text-black"
              placeholder="05xxxxxxxx"
              required
            />
          </div>
        </div>
        
        {/* Submit Button */}
        <div className="text-center">
          <button
            type="submit"
            className="btn btn-primary w-full md:w-auto px-8 py-3 font-cairo font-bold"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'جاري الإرسال...' : 'احصل على التسعير'}
          </button>
        </div>
      </form>
      
      {/* Price Calculation Result */}
      {showResult && (
        <div className="mt-8 bg-gray-50 p-4 rounded-md">
          <h3 className="text-xl font-cairo font-semibold text-black mb-3">تقدير التكلفة</h3>
          
          <div className="space-y-2 mb-4">
            <div className="flex justify-between">
              <span className="font-almarai text-base text-black">التكلفة الأساسية (الوزن والمسافة):</span>
              <span className="font-almarai text-base text-black">{Math.round(basePrice)} ريال</span>
            </div>
            
            <div className="flex justify-between">
              <span className="font-almarai text-base text-black">تكلفة الخدمات الإضافية:</span>
              <span className="font-almarai text-base text-black">{servicesPrice} ريال</span>
            </div>
            
            {floorPrice > 0 && (
              <div className="flex justify-between">
                <span className="font-almarai text-base text-black">تكلفة الطابق (بدون مصعد):</span>
                <span className="font-almarai text-base text-black">{floorPrice} ريال</span>
              </div>
            )}
            
            <div className="border-t border-gray-300 pt-2 mt-2">
              <div className="flex justify-between font-bold text-lg">
                <span className="font-cairo font-bold text-xl text-black">التكلفة الإجمالية التقديرية:</span>
                <span className="font-almarai text-xl text-black">من {minPrice} إلى {maxPrice} ريال</span>
              </div>
            </div>
          </div>
          
          {isSubmitting ? (
            <div className="bg-blue-50 border border-blue-200 text-blue-800 rounded-md p-4 mt-4">
              <p className="text-center font-almarai">
                جاري إرسال البيانات...
              </p>
            </div>
          ) : submitSuccess ? (
            <div className="bg-green-50 border border-green-200 text-green-800 rounded-md p-4 mt-4">
              <p className="text-center font-almarai">
                تم استلام طلبك بنجاح! سيتم التواصل معك قريباً من قبل أحد مندوبينا لتأكيد التفاصيل.
              </p>
            </div>
          ) : submitError ? (
            <div className="bg-red-50 border border-red-200 text-red-800 rounded-md p-4 mt-4">
              <p className="text-center font-almarai">
                {submitError}
              </p>
            </div>
          ) : (
            <div className="bg-green-50 border border-green-200 text-green-800 rounded-md p-4 mt-4">
              <p className="text-center font-almarai">
                تم حساب التكلفة التقديرية بنجاح! اضغط على زر &quot;احصل على التسعير&quot; لإرسال طلبك.
              </p>
            </div>
          )}
          
          <p className="text-sm text-black mt-4 font-almarai">
            * هذه التكلفة تقديرية فقط وقد تختلف حسب شركة النقل والظروف الخاصة بالنقل.
          </p>
        </div>
      )}
    </div>
  );
}
