import NextAuth, { NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import { connectToDatabase } from '@/lib/db/database';
import { User } from '@/models/User';
import { ObjectId } from 'mongodb';

// Generate static params for NextAuth route
export function generateStaticParams() {
  // For catch-all routes like [...nextauth], we need to specify the possible values
  // NextAuth typically handles these paths: callback, signin, signout, session, etc.
  return [
    { nextauth: ['session'] },
    { nextauth: ['callback', 'google'] },
    { nextauth: ['signin'] },
    { nextauth: ['signout'] },
    { nextauth: ['csrf'] },
    { nextauth: ['providers'] },
    { nextauth: ['error'] },
    { nextauth: ['_log'] }
  ];
}

// Extend the built-in session types
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role: 'user' | 'company' | 'admin' | 'super_admin';
      company_id?: string;
    }
  }
}

// Extend JWT token types
declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    role?: 'user' | 'company' | 'admin' | 'super_admin';
    company_id?: string;
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
      authorization: {
        params: {
          prompt: 'consent',
          access_type: 'offline',
          response_type: 'code'
        }
      }
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === 'google') {
        try {
          const { db } = await connectToDatabase('users');
          const usersCollection = db.collection('users');
          
          // Check if user exists
          const existingUser = await usersCollection.findOne({ 
            google_id: profile?.sub || user.id 
          });
          
          if (existingUser) {
            // Update user information if needed
            await usersCollection.updateOne(
              { google_id: profile?.sub || user.id },
              { 
                $set: { 
                  name: user.name,
                  email: user.email,
                  image: user.image || undefined,
                  updatedAt: new Date()
                } 
              }
            );
          } else {
            // Create new user
            const newUser: User = {
              google_id: profile?.sub || user.id || '',
              name: user.name || '',
              email: user.email || '',
              image: user.image || undefined,
              role: 'user',
              is_verified: false,
              createdAt: new Date(),
              updatedAt: new Date()
            };
            
            await usersCollection.insertOne(newUser);
          }
          
          return true;
        } catch (error) {
          console.error('Error during sign in:', error);
          return false;
        }
      }
      
      return false;
    },
    async jwt({ token, user, account, profile }) {
      if (user) {
        try {
          const { db } = await connectToDatabase('users');
          const usersCollection = db.collection('users');
          
          // Get user from database
          const dbUser = await usersCollection.findOne({ 
            google_id: profile?.sub || user.id 
          });
          
          if (dbUser) {
            token.id = dbUser._id.toString();
            token.role = dbUser.role;
            token.company_id = dbUser.company_id ? dbUser.company_id.toString() : undefined;
          }
        } catch (error) {
          console.error('Error getting user data for JWT:', error);
        }
      }
      
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as 'user' | 'company' | 'admin' | 'super_admin';
        session.user.company_id = token.company_id as string | undefined;
      }
      
      return session;
    }
  },
  pages: {
    signIn: '/auth/signin',
    error: '/auth/error',
  },
  secret: process.env.NEXTAUTH_SECRET || 'your-secret-key',
  debug: process.env.NODE_ENV === 'development',
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
