'use client';

import { useState, useEffect } from 'react';

export default function UpdateSlugsPage() {
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [apiKey, setApiKey] = useState('');
  const [debugMessage, setDebugMessage] = useState<string>('');

  // Add debug message to the UI
  const addDebugMessage = (message: string) => {
    setDebugMessage(prev => prev + '\n' + message);
    console.log(message);
  };

  // Clear debug messages
  const clearDebugMessages = () => {
    setDebugMessage('');
  };

  // Initialize with default API key for testing
  useEffect(() => {
    setApiKey('admin-key');
    addDebugMessage('Component mounted');
  }, []);

  const updateSlugs = async () => {
    clearDebugMessages();
    setLoading(true);
    setError(null);
    
    try {
      addDebugMessage(`Updating slugs with API key: ${apiKey}`);
      
      const response = await fetch(`/api/services/update-slugs?apiKey=${apiKey}`);
      addDebugMessage(`Response status: ${response.status}`);
      
      const data = await response.json();
      addDebugMessage(`API response received: ${data.success ? 'Success' : 'Failed'}`);
      addDebugMessage(`Updated ${data.updatedServices?.length || 0} services`);
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to update slugs');
      }
      
      setResults(data);
      addDebugMessage('Results state updated');
    } catch (err: any) {
      addDebugMessage(`Error: ${err.message}`);
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
      addDebugMessage('Loading state set to false');
    }
  };

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <h1 className="text-2xl font-bold mb-4">تحديث روابط الخدمات</h1>
      
      {/* Debug Messages */}
      {debugMessage && (
        <div className="mb-4 p-2 bg-gray-100 border border-gray-300 rounded text-xs font-mono whitespace-pre-wrap">
          <h3 className="font-bold mb-1">Debug Messages:</h3>
          {debugMessage}
        </div>
      )}
      
      <div className="mb-6">
        <label className="block mb-2">مفتاح API:</label>
        <div className="flex">
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            className="border p-2 rounded-l w-full"
            placeholder="أدخل مفتاح API"
          />
          <button
            onClick={updateSlugs}
            disabled={loading || !apiKey}
            className="bg-blue-500 text-white px-4 py-2 rounded-r disabled:bg-gray-400"
          >
            {loading ? 'جاري التحديث...' : 'تحديث الروابط'}
          </button>
        </div>
      </div>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}
      
      {results && (
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-2">النتائج:</h2>
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
            {results.message}
          </div>
          
          {results.updatedServices && results.updatedServices.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white border">
                <thead>
                  <tr>
                    <th className="border p-2">المعرف</th>
                    <th className="border p-2">الاسم العربي</th>
                    <th className="border p-2">الرابط القديم</th>
                    <th className="border p-2">الرابط الجديد</th>
                    <th className="border p-2">الحالة</th>
                  </tr>
                </thead>
                <tbody>
                  {results.updatedServices.map((service: any, index: number) => (
                    <tr key={index} className={service.status === 'warning' ? 'bg-yellow-50' : ''}>
                      <td className="border p-2">{service.id}</td>
                      <td className="border p-2">{service.arabicName}</td>
                      <td className="border p-2">{service.oldSlug}</td>
                      <td className="border p-2">{service.newSlug || 'لم يتم التحديث'}</td>
                      <td className="border p-2">{service.status || 'تم التحديث'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p>لم يتم تحديث أي خدمات.</p>
          )}
        </div>
      )}
    </div>
  );
}
