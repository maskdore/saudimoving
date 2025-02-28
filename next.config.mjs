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
  
  // Disable static generation for specific routes
  experimental: {
    // Using the correct experimental option for Next.js 14.2.23
    disableOptimizedLoading: true,
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
  
  // Exclude API routes and dynamic routes from the build
  exportPathMap: async function (defaultPathMap) {
    // Filter out API routes and dynamic routes
    const filteredPathMap = {};
    
    for (const [path, page] of Object.entries(defaultPathMap)) {
      // Skip API routes
      if (!path.startsWith('/api/')) {
        filteredPathMap[path] = page;
      }
    }
    
    return filteredPathMap;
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
  
  // Configure image options for static export
  images: {
    unoptimized: true,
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
  
  // Configure webpack to ignore firebase-admin modules and handle dynamic imports
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.resolve.alias['firebase-admin/app'] = false;
      config.resolve.alias['firebase-admin/firestore'] = false;
      config.resolve.alias['firebase-admin'] = false;
    }
    
    // Add fallbacks for node modules
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      path: false,
      os: false,
    };
    
    return config;
  },
};

export default nextConfig;
