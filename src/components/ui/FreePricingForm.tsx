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
];

// Popular cities with distances from Riyadh (in km)
const cities = [
  { id: 'riyadh', name: 'الرياض', distanceFromRiyadh: 0 },
  { id: 'jeddah', name: 'جدة', distanceFromRiyadh: 950 },
  { id: 'makkah', name: 'مكة المكرمة', distanceFromRiyadh: 870 },
  { id: 'madinah', name: 'المدينة المنورة', distanceFromRiyadh: 850 },
  { id: 'dammam', name: 'الدمام', distanceFromRiyadh: 395 },
];

// Services with their prices
const services = [
  { id: 'disassembly_assembly', name: 'فك وتركيب', price: 300 },
  { id: 'packaging', name: 'تغليف', price: 200 },
];

export default function FreePricingForm({ initialCitySlug = 'riyadh' }) {
  // State for form inputs
  const [fromCity, setFromCity] = useState(initialCitySlug);
  const [toCity, setToCity] = useState('jeddah');
  const [distance, setDistance] = useState(950); // Default distance from Riyadh to Jeddah
  const [selectedItems, setSelectedItems] = useState<{ [key: string]: number }>({});
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [floor, setFloor] = useState(0);
  const [hasElevator, setHasElevator] = useState(true);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [showResult, setShowResult] = useState(false);
  
  // State for calculation results
  const [totalWeight, setTotalWeight] = useState(0);
  const [basePrice, setBasePrice] = useState(0);
  const [servicesPrice, setServicesPrice] = useState(0);
  const [floorPrice, setFloorPrice] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  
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
        // Very simplified calculation for demonstration
        return Math.abs(from.distanceFromRiyadh - to.distanceFromRiyadh);
      }
    }
    return 0;
  };
  
  // Calculate prices
  const calculatePrices = () => {
    // Calculate total weight
    let weight = 0;
    Object.entries(selectedItems).forEach(([itemId, count]) => {
      const item = furnitureItems.find(item => item.id === itemId);
      if (item) {
        weight += item.weight * count;
      }
    });
    
    // Base price calculation (simplified)
    // 1 SAR per kg per 100 km
    const dist = calculateDistance();
    const weightPrice = weight * (dist / 100);
    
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
      floorCost = floor * 100; // 100 SAR per floor without elevator
    }
    
    // Set state
    setTotalWeight(weight);
    setDistance(dist);
    setBasePrice(weightPrice);
    setServicesPrice(servicesTotal);
    setFloorPrice(floorCost);
    setTotalPrice(weightPrice + servicesTotal + floorCost);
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
  
  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    calculatePrices();
  };
  
  return (
    <div className="card p-6 bg-white shadow-md rounded-lg">
      <h2 className="text-xl font-cairo font-bold text-black mb-6 text-center">احصل على تسعير مجاني</h2>
      
      <form onSubmit={handleSubmit}>
        {/* Cities Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label htmlFor="fromCity" className="block text-sm font-almarai font-medium text-black mb-1">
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
            <label htmlFor="toCity" className="block text-sm font-almarai font-medium text-black mb-1">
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
            <label htmlFor="floor" className="block text-sm font-almarai font-medium text-black mb-1">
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
            <label htmlFor="hasElevator" className="text-sm font-almarai font-medium text-black">
              يوجد مصعد
            </label>
          </div>
        </div>
        
        {/* Furniture Items */}
        <div className="mb-6">
          <h3 className="text-lg font-cairo font-semibold text-black mb-3">الأثاث</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {furnitureItems.map(item => (
              <div key={item.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-md">
                <div className="flex items-center">
                  <span className="text-xl ml-2">{item.icon}</span>
                  <span className="font-almarai text-black">{item.name}</span>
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
        
        {/* Additional Services */}
        <div className="mb-6">
          <h3 className="text-lg font-cairo font-semibold text-black mb-3">خدمات إضافية</h3>
          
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
                <label htmlFor={service.id} className="flex-1 font-almarai text-black">
                  {service.name}
                </label>
                <span className="text-black font-almarai">{service.price} ريال</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label htmlFor="name" className="block text-sm font-almarai font-medium text-black mb-1">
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
            <label htmlFor="phone" className="block text-sm font-almarai font-medium text-black mb-1">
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
          >
            احصل على التسعير
          </button>
        </div>
      </form>
      
      {/* Price Calculation Result */}
      {showResult && (
        <div className="mt-8 bg-gray-50 p-4 rounded-md">
          <h3 className="text-lg font-cairo font-semibold text-black mb-3">تقدير التكلفة</h3>
          
          <div className="space-y-2 mb-4">
            <div className="flex justify-between">
              <span className="font-almarai text-black">التكلفة الأساسية (الوزن والمسافة):</span>
              <span className="font-almarai text-black">{Math.round(basePrice)} ريال</span>
            </div>
            
            <div className="flex justify-between">
              <span className="font-almarai text-black">تكلفة الخدمات الإضافية:</span>
              <span className="font-almarai text-black">{servicesPrice} ريال</span>
            </div>
            
            {floorPrice > 0 && (
              <div className="flex justify-between">
                <span className="font-almarai text-black">تكلفة الطابق (بدون مصعد):</span>
                <span className="font-almarai text-black">{floorPrice} ريال</span>
              </div>
            )}
            
            <div className="border-t border-gray-300 pt-2 mt-2">
              <div className="flex justify-between font-bold text-lg">
                <span className="font-cairo font-bold text-black">التكلفة الإجمالية التقديرية:</span>
                <span className="font-almarai text-black">{Math.round(totalPrice)} ريال</span>
              </div>
            </div>
          </div>
          
          <div className="bg-green-50 border border-green-200 text-green-800 rounded-md p-4 mt-4">
            <p className="text-center font-almarai">
              تم استلام طلبك بنجاح! سيتم التواصل معك قريباً من قبل أحد مندوبينا لتأكيد التفاصيل.
            </p>
          </div>
          
          <p className="text-sm text-black mt-4 font-almarai">
            * هذه التكلفة تقديرية فقط وقد تختلف حسب شركة النقل والظروف الخاصة بالنقل.
          </p>
        </div>
      )}
    </div>
  );
}
