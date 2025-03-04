import { NextRequest, NextResponse } from 'next/server';

// SheetDB API endpoint
const SHEETDB_API_URL = 'https://sheetdb.io/api/v1/9ilshwt771sy3';

// Validate phone number format (Saudi format)
function isValidSaudiPhone(phone: string): boolean {
  // Saudi phone numbers: 05xxxxxxxx or 5xxxxxxxx
  const saudiPhoneRegex = /^(05|5)\d{8}$/;
  return saudiPhoneRegex.test(phone);
}

// Log form submissions for tracking
function logFormSubmission(data: any, success: boolean, error?: string) {
  // In production, you might want to use a proper logging service
  console.log(`[${new Date().toISOString()}] Form submission: ${success ? 'SUCCESS' : 'FAILED'}`);
  console.log('Data:', JSON.stringify(data));
  if (error) {
    console.error('Error:', error);
  }
}

export async function POST(request: NextRequest) {
  try {
    // Parse the request body
    const formData = await request.json();
    
    // Validate required fields
    if (!formData.name || !formData.phone) {
      return NextResponse.json(
        { success: false, message: 'يرجى ملء جميع الحقول المطلوبة' },
        { status: 400 }
      );
    }
    
    // Validate phone number format
    if (!isValidSaudiPhone(formData.phone)) {
      return NextResponse.json(
        { success: false, message: 'يرجى إدخال رقم جوال سعودي صحيح (05xxxxxxxx)' },
        { status: 400 }
      );
    }
    
    // Sanitize inputs (basic XSS protection)
    const sanitizedName = formData.name.replace(/[<>]/g, '');
    const sanitizedMessage = formData.message ? formData.message.replace(/[<>]/g, '') : '';
    
    // Format items for better readability in the sheet
    let itemsString = '';
    if (formData.items && typeof formData.items === 'object') {
      itemsString = Object.entries(formData.items)
        .filter(([_, count]) => Number(count) > 0)
        .map(([item, count]) => `${item} (${count})`)
        .join(', ');
    }
    
    // Format services for better readability in the sheet
    let servicesString = '';
    if (Array.isArray(formData.services)) {
      servicesString = formData.services.join(', ');
    } else if (typeof formData.services === 'string') {
      servicesString = formData.services;
    }
    
    // Prepare data for SheetDB with all required fields
    const data = {
      name: sanitizedName,
      phone: formData.phone,
      fromCity: formData.fromCity || '',
      toCity: formData.toCity || '',
      distance: formData.distance || 0,
      floor: formData.floor || 0,
      hasElevator: formData.hasElevator ? 'نعم' : 'لا',
      moveType: formData.moveType || 'قطع أثاث متفرقة',
      apartmentSize: formData.apartmentSize || '',
      items: itemsString,
      services: servicesString,
      totalWeight: formData.totalWeight || 0,
      basePrice: formData.basePrice || 0,
      servicesPrice: formData.servicesPrice || 0,
      floorPrice: formData.floorPrice || 0,
      totalPrice: formData.totalPrice || 0,
      minPrice: formData.minPrice || 0,
      maxPrice: formData.maxPrice || 0,
      message: sanitizedMessage,
      submittedAt: new Date().toISOString(),
      source: request.headers.get('referer') || 'direct',
      ip_address: request.headers.get('x-forwarded-for') || 'unknown',
    };
    
    console.log('Sending data to SheetDB:', data);
    
    // Send data to SheetDB
    const response = await fetch(SHEETDB_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ data: [data] }),
      // Add timeout to prevent hanging requests
      signal: AbortSignal.timeout(10000), // 10 seconds timeout
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      logFormSubmission(data, false, errorText);
      return NextResponse.json(
        { success: false, message: 'حدث خطأ أثناء إرسال البيانات' },
        { status: 500 }
      );
    }
    
    const result = await response.json();
    logFormSubmission(data, true);
    
    return NextResponse.json({
      success: true,
      message: 'تم إرسال طلبك بنجاح، سنتواصل معك قريباً',
      data: result,
    });
  } catch (error) {
    console.error('Error processing pricing form submission:', error);
    logFormSubmission({ error: String(error) }, false, String(error));
    
    // Check if it's an AbortError (timeout)
    if (error instanceof DOMException && error.name === 'AbortError') {
      return NextResponse.json(
        { success: false, message: 'انتهت مهلة الاتصال، يرجى المحاولة مرة أخرى' },
        { status: 408 }
      );
    }
    
    return NextResponse.json(
      { success: false, message: 'حدث خطأ أثناء معالجة الطلب' },
      { status: 500 }
    );
  }
}

// Add GET method to check API health
export async function GET() {
  return NextResponse.json({
    status: 'ok',
    message: 'Pricing form API is running',
    timestamp: new Date().toISOString(),
  });
}
