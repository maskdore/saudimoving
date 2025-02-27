import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { UserSession } from '@/models/User';

// Check if user is authenticated
export async function getAuthSession() {
  return await getServerSession(authOptions);
}

// Get the current user from the session
export async function getCurrentUser(): Promise<UserSession | null> {
  const session = await getAuthSession();
  
  if (!session?.user) {
    return null;
  }
  
  return {
    id: session.user.id,
    name: session.user.name || '',
    email: session.user.email || '',
    image: session.user.image || undefined,
    role: session.user.role,
    company_id: session.user.company_id
  };
}

// Middleware to check if user is authenticated
export async function requireAuth(
  req: NextRequest,
  roles: ('user' | 'company' | 'admin' | 'super_admin')[] = ['user', 'company', 'admin', 'super_admin']
) {
  const session = await getAuthSession();
  
  if (!session?.user) {
    return NextResponse.json(
      { error: 'Unauthorized: Authentication required' },
      { status: 401 }
    );
  }
  
  if (roles.length > 0 && !roles.includes(session.user.role)) {
    return NextResponse.json(
      { error: 'Forbidden: Insufficient permissions' },
      { status: 403 }
    );
  }
  
  return null; // No error, user is authenticated and authorized
}

// Check if a user has permission to modify a resource
export async function hasPermission(
  userId: string,
  resourceOwnerId: string,
  userRole: string
) {
  // Super admins can modify any resource
  if (userRole === 'super_admin') {
    return true;
  }
  
  // Admins can modify any resource
  if (userRole === 'admin') {
    return true;
  }
  
  // Users can only modify their own resources
  return userId === resourceOwnerId;
}

// Content moderation function to check for offensive content
export function moderateContent(content: string): { isOffensive: boolean; reason?: string } {
  // List of offensive words in English and Arabic
  const offensiveWords = [
    // English offensive words
    'fuck', 'shit', 'ass', 'bitch', 'dick', 'pussy', 'cunt', 'whore', 'slut', 'bastard',
    // Arabic offensive words
    'كس', 'طيز', 'زب', 'عير', 'خول', 'منيوك', 'شرموط', 'قحبة', 'عرص', 'خنيث'
  ];
  
  // Check for offensive words
  const lowerContent = content.toLowerCase();
  for (const word of offensiveWords) {
    if (lowerContent.includes(word)) {
      return { 
        isOffensive: true, 
        reason: 'Content contains offensive language' 
      };
    }
  }
  
  // Check for URLs if they're not allowed
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  if (urlRegex.test(content)) {
    return { 
      isOffensive: true, 
      reason: 'External links are not allowed in reviews' 
    };
  }
  
  return { isOffensive: false };
}
