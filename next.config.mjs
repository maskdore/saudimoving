/**
 * Next.js Configuration
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  // Set output to standalone for better Vercel compatibility
  output: 'standalone',
  
  // Exclude specific pages from static generation
  unstable_excludePages: [
    '/admin/reviews',
    '/admin/reviews/[id]',
    '/admin/users',
    '/admin/replies',
    '/admin/update-slugs',
    '/auth/error',
    '/auth/signin',
    '/auth/signout'
  ],
  
  // Disable static export for dynamic routes
  exportPathMap: async function (defaultPathMap) {
    // Filter out the paths we want to exclude
    const excludePaths = [
      '/admin/reviews',
      '/admin/reviews/[id]',
      '/admin/users',
      '/admin/replies',
      '/admin/update-slugs',
      '/auth/error',
      '/auth/signin',
      '/auth/signout'
    ];
    
    // Create a new pathMap without the excluded paths
    const filteredPathMap = {};
    for (const [path, config] of Object.entries(defaultPathMap)) {
      if (!excludePaths.includes(path)) {
        filteredPathMap[path] = config;
      }
    }
    
    return filteredPathMap;
  },
  
  // Disable static generation for specific routes
  experimental: {
    serverComponentsExternalPackages: ['firebase-admin'],
    disableOptimizedLoading: true,
    serverActions: {
      bodySizeLimit: '2mb',
    },
    // Skip type checking to speed up builds
    skipTypeChecking: true,
    // Skip middleware during export
    skipMiddlewareUrlNormalize: true,
    // Skip trailing slash redirect during export
    skipTrailingSlashRedirect: true,
  },
  // Disable ESLint during build
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  
  // Disable TypeScript checking during build
  typescript: {
    // Warning: This allows production builds to successfully complete even if
    // your project has TypeScript errors.
    ignoreBuildErrors: true,
  },
  
  // Configure image options
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'maps.googleapis.com',
        pathname: '**',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
        pathname: '**',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        pathname: '**',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
        pathname: '**',
      },
    ],
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  
  // Configure webpack to ignore firebase-admin modules
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.resolve.alias['firebase-admin/app'] = false;
      config.resolve.alias['firebase-admin/firestore'] = false;
    }
    return config;
  },
};

export default nextConfig;
