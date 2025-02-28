import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { writeFile } from 'fs/promises';
import { join } from 'path';
import { v4 as uuidv4 } from 'uuid';
import { mkdir } from 'fs/promises';

// Route segment config
export const dynamic = 'force-dynamic';

// Maximum file size (5MB)
const MAX_FILE_SIZE = 5 * 1024 * 1024;

// Allowed file types
const ALLOWED_FILE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

// POST handler for uploading files
export async function POST(req: NextRequest) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized: Please sign in to upload files' },
        { status: 401 }
      );
    }
    
    // Parse form data
    const formData = await req.formData();
    const files = formData.getAll('images') as File[];
    
    if (!files || files.length === 0) {
      return NextResponse.json(
        { error: 'No files uploaded' },
        { status: 400 }
      );
    }
    
    // Validate files
    const validFiles: File[] = [];
    const errors: string[] = [];
    
    for (const file of files) {
      // Check file type
      if (!ALLOWED_FILE_TYPES.includes(file.type)) {
        errors.push(`Invalid file type: ${file.name}. Allowed types: JPEG, PNG, WebP`);
        continue;
      }
      
      // Check file size
      if (file.size > MAX_FILE_SIZE) {
        errors.push(`File too large: ${file.name}. Maximum size: 5MB`);
        continue;
      }
      
      validFiles.push(file);
    }
    
    if (validFiles.length === 0) {
      return NextResponse.json(
        { error: 'No valid files to upload', details: errors },
        { status: 400 }
      );
    }
    
    // Create uploads directory if it doesn't exist
    const uploadDir = join(process.cwd(), 'public', 'uploads', 'reviews');
    await mkdir(uploadDir, { recursive: true });
    
    // Save files and collect URLs
    const urls: string[] = [];
    
    for (const file of validFiles) {
      // Generate unique filename
      const fileExtension = file.type.split('/')[1];
      const fileName = `${uuidv4()}.${fileExtension}`;
      const filePath = join(uploadDir, fileName);
      
      // Convert file to buffer and save
      const buffer = Buffer.from(await file.arrayBuffer());
      await writeFile(filePath, buffer);
      
      // Add URL to list
      const url = `/uploads/reviews/${fileName}`;
      urls.push(url);
    }
    
    // Return URLs
    return NextResponse.json({
      urls,
      count: urls.length,
      errors: errors.length > 0 ? errors : undefined
    });
  } catch (error) {
    console.error('Error uploading files:', error);
    return NextResponse.json(
      { error: 'Failed to upload files' },
      { status: 500 }
    );
  }
}
