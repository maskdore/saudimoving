import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';

// Route segment config
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const secret = searchParams.get('secret');
    
    // Check for secret to prevent unauthorized revalidations
    if (secret !== process.env.REVALIDATION_SECRET) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }
    
    // Revalidate all paths
    revalidatePath('/');
    
    // Revalidate specific important sections
    revalidatePath('/cities');
    revalidatePath('/services');
    
    // Revalidate dynamic routes (this is a catch-all approach)
    revalidatePath('/[city]');
    revalidatePath('/[city]/[service]');
    
    return NextResponse.json({
      revalidated: true,
      message: 'All caches successfully revalidated',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error revalidating all caches:', error);
    return NextResponse.json(
      { error: 'Failed to revalidate all caches' },
      { status: 500 }
    );
  }
} 