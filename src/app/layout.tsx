import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import SessionProvider from "@/components/auth/SessionProvider";
// import FloatingPricingButton from "@/components/ui/FloatingPricingButton";
// تعطيل استيراد المكون مؤقتًا حتى يتم إنشاؤه
import SimplePricingPopup from "@/components/ui/SimplePricingPopup";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";

// This helps Next.js understand how to statically generate pages
export function generateStaticParams() {
  // Return an empty array to generate only the default route
  return [];
}

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.saudimoving.com'),
  title: "دليل شركات نقل العفش في المملكة العربية السعودية | سعودي موفينج",
  description: "دليل شامل لشركات نقل العفش في جميع مدن المملكة العربية السعودية مع التقييمات والأسعار والمراجعات. احصل على أفضل عروض نقل الأثاث.",
  keywords: "نقل عفش, شركات نقل العفش, نقل اثاث, السعودية, الرياض, جدة, مكة, خدمات نقل, فك وتركيب, تغليف, تخزين, نقل منازل",
  authors: [{ name: "سعودي موفينج", url: "https://www.saudimoving.com" }],
  creator: "سعودي موفينج",
  publisher: "سعودي موفينج",
  formatDetection: {
    email: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    siteName: 'سعودي موفينج',
    title: "دليل شركات نقل العفش في المملكة العربية السعودية | سعودي موفينج",
    description: "دليل شامل لشركات نقل العفش في جميع مدن المملكة العربية السعودية مع التقييمات والأسعار",
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.saudimoving.com',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'سعودي موفينج - دليل شركات نقل العفش',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@saudimoving',
    site: '@saudimoving',
    title: "دليل شركات نقل العفش في المملكة العربية السعودية",
    description: "دليل شامل لشركات نقل العفش في المملكة العربية السعودية",
    images: ['/images/twitter-image.jpg'],
  },
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.saudimoving.com',
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || '',
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION || '',
    other: {
      'baidu-site-verification': process.env.NEXT_PUBLIC_BAIDU_VERIFICATION || '',
    },
  },
  category: 'Business',
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      {
        rel: 'manifest',
        url: '/site.webmanifest',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen font-body antialiased">
        {/* Preconnect to important domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.statcounter.com" />

        <SessionProvider>
          {children}
          {/* <FloatingPricingButton /> */}
          <SimplePricingPopup />
          <WhatsAppFloat />
        </SessionProvider>
        
        {/* Initialize SheetDB API */}
        <Script
          id="init-sheetdb"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              fetch('/api/init-sheet')
                .then(response => response.json())
                .then(data => console.log('SheetDB initialization:', data))
                .catch(error => console.error('Error initializing SheetDB:', error));
            `,
          }}
        />
        
        {/* Google Analytics - Load based on user consent */}
        <Script
          id="gtag-consent"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                'analytics_storage': 'denied'
              });
            `,
          }}
        />
        <Script
          id="gtag-load"
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
        />
        <Script
          id="gtag-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
        
        {/* StatCounter Tracking Code */}
        <Script id="statcounter-tracking" strategy="afterInteractive">
          {`
            var sc_project=13087897; 
            var sc_invisible=1; 
            var sc_security="5d107ca6";
          `}
        </Script>
        <Script 
          src="https://www.statcounter.com/counter/counter.js"
          strategy="afterInteractive"
          async
        />
        <noscript>
          <div className="statcounter">
            <a title="Web Analytics" href="https://statcounter.com/" target="_blank" rel="noopener noreferrer">
              <img 
                className="statcounter"
                src="https://c.statcounter.com/13087897/0/5d107ca6/1/"
                alt="Web Analytics"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </a>
          </div>
        </noscript>
      </body>
    </html>
  );
}
