import { NextRequest, NextResponse } from 'next/server';

// SheetDB API endpoint
const SHEETDB_API_URL = 'https://sheetdb.io/api/v1/9ilshwt771sy3';

export async function GET(request: NextRequest) {
  try {
    // Check if the sheet exists and has the correct structure
    const response = await fetch(`${SHEETDB_API_URL}?limit=1`);
    
    if (!response.ok) {
      return NextResponse.json(
        { success: false, message: 'فشل الاتصال بـ SheetDB API' },
        { status: 500 }
      );
    }
    
    const data = await response.json();
    
    // If the sheet is empty or doesn't have the expected structure, initialize it
    if (Array.isArray(data) && data.length === 0) {
      // Create headers if needed
      await initializeSheet();
      
      return NextResponse.json({
        success: true,
        message: 'تم تهيئة الجدول بنجاح',
      });
    }
    
    return NextResponse.json({
      success: true,
      message: 'الجدول موجود بالفعل',
      data: data[0],
    });
  } catch (error) {
    console.error('Error initializing sheet:', error);
    return NextResponse.json(
      { success: false, message: 'حدث خطأ أثناء تهيئة الجدول' },
      { status: 500 }
    );
  }
}

// Initialize the sheet with headers
async function initializeSheet() {
  try {
    // Create a sample row with headers
    const sampleData = {
      name: 'الاسم',
      phone: 'رقم الجوال',
      city: 'المدينة',
      service: 'الخدمة',
      message: 'الرسالة',
      date: 'التاريخ',
    };
    
    // Send data to SheetDB
    const response = await fetch(SHEETDB_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ data: [sampleData] }),
    });
    
    if (!response.ok) {
      throw new Error('Failed to initialize sheet');
    }
    
    return true;
  } catch (error) {
    console.error('Error in initializeSheet:', error);
    throw error;
  }
}
