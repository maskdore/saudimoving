'use client';

import { useState, useEffect } from 'react';
import { connectToDatabase } from '@/lib/db/mongodb';

// Furniture items with their weights
const furnitureItems = [
  { id: 'bed', name: 'سرير', weight: 100, icon: '🛏️' },
  { id: 'wardrobe', name: 'خزانة ملابس', weight: 150, icon: '🪑' },
  { id: 'sofa', name: 'كنبة', weight: 80, icon: '🛋️' },
  { id: 'table', name: 'طاولة', weight: 50, icon: '🪑' },
  { id: 'chair', name: 'كرسي', weight: 15, icon: '🪑' },
  { id: 'refrigerator', name: 'ثلاجة', weight: 120, icon: '❄️' },
  { id: 'washing_machine', name: 'غسالة', weight: 80, icon: '🧺' },
  { id: 'tv', name: 'تلفزيون', weight: 30, icon: '📺' },
  { id: 'bookshelf', name: 'مكتبة', weight: 70, icon: '📚' },
  { id: 'desk', name: 'مكتب', weight: 60, icon: '🪑' },
];

// Room types
const roomTypes = [
  { id: 'bedroom', name: 'غرفة نوم' },
  { id: 'living_room', name: 'غرفة معيشة' },
  { id: 'kitchen', name: 'مطبخ' },
  { id: 'dining_room', name: 'غرفة طعام' },
  { id: 'office', name: 'مكتب' },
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
  { id: 'abha', name: 'أبها', distanceFromRiyadh: 850 },
  { id: 'tabuk', name: 'تبوك', distanceFromRiyadh: 950 },
  { id: 'buraidah', name: 'بريدة', distanceFromRiyadh: 330 },
];

// Services with their prices
const services = [
  { id: 'disassembly_assembly', name: 'فك وتركيب', price: 300 },
  { id: 'packaging', name: 'تغليف', price: 200 },
  { id: 'cleaning', name: 'تنظيف', price: 150 },
  { id: 'storage', name: 'تخزين (شهر)', price: 500 },
];

export default function CalculatorForm() {
  // State for form inputs
  const [fromCity, setFromCity] = useState('riyadh');
  const [toCity, setToCity] = useState('jeddah');
  const [distance, setDistance] = useState(950); // Default distance from Riyadh to Jeddah
  const [selectedItems, setSelectedItems] = useState<{ [key: string]: number }>({});
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [floor, setFloor] = useState(0);
  const [hasElevator, setHasElevator] = useState(true);
  
  // State for calculation results
  const [totalWeight, setTotalWeight] = useState(0);
  const [basePrice, setBasePrice] = useState(0);
  const [servicesPrice, setServicesPrice] = useState(0);
  const [floorPrice, setFloorPrice] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  
  // Calculate distance when cities change
  useEffect(() => {
    const from = cities.find(city => city.id === fromCity);
    const to = cities.find(city => city.id === toCity);
    
    if (from && to) {
      // Simple distance calculation based on distances from Riyadh
      if (fromCity === 'riyadh') {
        setDistance(to.distanceFromRiyadh);
      } else if (toCity === 'riyadh') {
        setDistance(from.distanceFromRiyadh);
      } else {
        // Very simplified calculation for demonstration
        setDistance(Math.abs(from.distanceFromRiyadh - to.distanceFromRiyadh));
      }
    }
  }, [fromCity, toCity]);
  
  // Calculate prices when inputs change
  useEffect(() => {
    // Calculate total weight
    let weight = 0;
    Object.entries(selectedItems).forEach(([itemId, count]) => {
      const item = furnitureItems.find(item => item.id === itemId);
      if (item) {
        weight += item.weight * count;
      }
    });
    setTotalWeight(weight);
    
    // Base price calculation (simplified)
    // 1 SAR per kg per 100 km
    const weightPrice = weight * (distance / 100);
    setBasePrice(weightPrice);
    
    // Services price
    let servicesTotal = 0;
    selectedServices.forEach(serviceId => {
      const service = services.find(service => service.id === serviceId);
      if (service) {
        servicesTotal += service.price;
      }
    });
    setServicesPrice(servicesTotal);
    
    // Floor price (if no elevator)
    let floorCost = 0;
    if (!hasElevator && floor > 0) {
      floorCost = floor * 100; // 100 SAR per floor without elevator
    }
    setFloorPrice(floorCost);
    
    // Total price
    setTotalPrice(weightPrice + servicesTotal + floorCost);
  }, [selectedItems, selectedServices, distance, floor, hasElevator]);
  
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
  
  return (
    <div className="card p-6">
      <h2 className="text-xl font-bold text-black mb-6">أدخل تفاصيل النقل</h2>
      
      {/* Cities Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="fromCity" className="block text-sm font-medium text-black mb-1">
            من مدينة
          </label>
          <select
            id="fromCity"
            value={fromCity}
            onChange={(e) => setFromCity(e.target.value)}
            className="select w-full"
          >
            {cities.map(city => (
              <option key={city.id} value={city.id}>{city.name}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label htmlFor="toCity" className="block text-sm font-medium text-black mb-1">
            إلى مدينة
          </label>
          <select
            id="toCity"
            value={toCity}
            onChange={(e) => setToCity(e.target.value)}
            className="select w-full"
          >
            {cities.map(city => (
              <option key={city.id} value={city.id}>{city.name}</option>
            ))}
          </select>
        </div>
      </div>
      
      {/* Distance Display */}
      <div className="mb-6 p-3 bg-gray-50 rounded-md">
        <p className="text-center">
          المسافة التقريبية: <span className="font-bold">{distance}</span> كم
        </p>
      </div>
      
      {/* Floor Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="floor" className="block text-sm font-medium text-black mb-1">
            الطابق
          </label>
          <select
            id="floor"
            value={floor}
            onChange={(e) => setFloor(parseInt(e.target.value))}
            className="select w-full"
          >
            <option value="0">الطابق الأرضي</option>
            <option value="1">الطابق الأول</option>
            <option value="2">الطابق الثاني</option>
            <option value="3">الطابق الثالث</option>
            <option value="4">الطابق الرابع</option>
            <option value="5">الطابق الخامس</option>
            <option value="6">الطابق السادس أو أعلى</option>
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
          <label htmlFor="hasElevator" className="text-sm font-medium text-black">
            يوجد مصعد
          </label>
        </div>
      </div>
      
      {/* Furniture Items */}
      <div className="mb-6">
          <h3 className="text-lg font-semibold text-black mb-3">الأثاث</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {furnitureItems.map(item => (
            <div key={item.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-md">
              <div className="flex items-center">
                <span className="text-xl ml-2">{item.icon}</span>
                  <span className="text-black">{item.name}</span>
              </div>
              
              <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => handleItemCountChange(item.id, Math.max(0, (selectedItems[item.id] || 0) - 1))}
                    className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-md text-black"
                  >
                    -
                  </button>
                  
                  <span className="w-8 text-center text-black">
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
      
      {/* Additional Services */}
      <div className="mb-6">
          <h3 className="text-lg font-semibold text-black mb-3">خدمات إضافية</h3>
        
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
                <label htmlFor={service.id} className="flex-1 text-black">
                {service.name}
              </label>
                <span className="text-black">{service.price} ريال</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Price Calculation */}
      <div className="bg-gray-50 p-4 rounded-md">
          <h3 className="text-lg font-semibold text-black mb-3">تقدير التكلفة</h3>
        
        <div className="space-y-2 mb-4">
          <div className="flex justify-between">
              <span className="text-black">التكلفة الأساسية (الوزن والمسافة):</span>
              <span className="text-black">{Math.round(basePrice)} ريال</span>
          </div>
          
          <div className="flex justify-between">
              <span className="text-black">تكلفة الخدمات الإضافية:</span>
              <span className="text-black">{servicesPrice} ريال</span>
          </div>
          
          {floorPrice > 0 && (
            <div className="flex justify-between">
                <span className="text-black">تكلفة الطابق (بدون مصعد):</span>
                <span className="text-black">{floorPrice} ريال</span>
            </div>
          )}
          
          <div className="border-t border-gray-300 pt-2 mt-2">
            <div className="flex justify-between font-bold text-lg">
                <span className="text-black">التكلفة الإجمالية التقديرية:</span>
                <span className="text-black">{Math.round(totalPrice)} ريال</span>
            </div>
          </div>
        </div>
        
          <p className="text-sm text-black">
          * هذه التكلفة تقديرية فقط وقد تختلف حسب شركة النقل والظروف الخاصة بالنقل.
        </p>
      </div>
    </div>
  );
}
