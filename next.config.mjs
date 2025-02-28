/**
 * Next.js Configuration
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  // Specify a custom build directory
  distDir: '.next',
  // Set output to export for static site generation
  output: 'export',
  
  // Add trailingSlash for consistent URL handling
  trailingSlash: true,
  
  // Skip middleware during export (moved from experimental)
  skipMiddlewareUrlNormalize: true,
  // Skip trailing slash redirect during export (moved from experimental)
  skipTrailingSlashRedirect: true,
  
  // Exclude specific pages from static generation
  // Using the new excludeDefaultPaths option
  exportPathMap: async function (defaultPathMap) {
    const pathMap = { ...defaultPathMap };
    
    // Remove paths that should be excluded
    const excludePaths = [
      '/admin/reviews',
      '/admin/reviews/[id]',
      '/admin/users',
      '/admin/replies',
      '/admin/update-slugs',
      '/auth/error',
      '/auth/signin',
      '/auth/signout',
      '/api/admin/reviews',
      '/api/admin/stats'
    ];
    
    excludePaths.forEach(path => {
      if (pathMap[path]) {
        delete pathMap[path];
      }
    });
    
    return pathMap;
  },
  
  // Disable static generation for specific routes
  experimental: {
    // Renamed from serverComponentsExternalPackages to serverExternalPackages
    serverExternalPackages: ['firebase-admin'],
    disableOptimizedLoading: true,
    serverActions: {
      bodySizeLimit: '2mb',
    },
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
