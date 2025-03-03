/**
 * Next.js Configuration
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  // Specify a custom build directory
  distDir: '.next',
  
  // Add trailingSlash for consistent URL handling
  trailingSlash: true,
  
  // Configure for Vercel performance
  experimental: {
    // Using the correct experimental option for Next.js 14.2.23
    disableOptimizedLoading: true,
    serverActions: {
      bodySizeLimit: '2mb',
    },
    // Enable incremental static regeneration for better performance
    isrMemoryCacheSize: 50,
    // Use Browserslist to target specific browsers
    browsersListForSwc: true,
    // Enable optimized font loading
    optimizeFonts: true,
    // Enable runtime optimization
    optimizePackageImports: ['react-icons', 'framer-motion', 'react-datepicker'],
    // Generate 304 responses for static assets
    staticGenerationAsyncStorage: true,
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
  
  // Configure image options for optimized delivery
  images: {
    domains: ['placehold.co', 'via.placeholder.com'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        pathname: '**',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
        pathname: '**',
      },
    ],
    // Format optimization for modern browsers
    formats: ['image/avif', 'image/webp'],
    // Image optimization quality
    quality: 80,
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
    
    // Enable caching to improve build performance in Vercel
    config.cache = true;
    
    return config;
  },
  
  // Enable compression for better performance
  compress: true,
  
  // Enable gzip compression
  poweredByHeader: false,
  
  // Add HTTP headers for better security and performance
  async headers() {
    return [
      {
        // Apply to all routes
        source: '/:path*',
        headers: [
          // Security headers
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          // Performance headers
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=31536000',
          },
        ],
      },
      {
        // Apply caching to static files
        source: '/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        // Apply caching to images
        source: '/:path(.+\\.(jpg|jpeg|png|webp|avif|svg))',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  
  // Configure redirects for SEO
  async redirects() {
    return [
      {
        source: '/index.html',
        destination: '/',
        permanent: true,
      },
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
