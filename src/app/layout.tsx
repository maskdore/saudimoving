import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import SessionProvider from "@/components/auth/SessionProvider";

// This helps Next.js understand how to statically generate pages
export function generateStaticParams() {
  // Return an empty array to generate only the default route
  return [];
}

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.saudimoving.com'),
  title: "دليل شركات نقل العفش في المملكة العربية السعودية | سعودي موفينج",
  description: "دليل شامل لشركات نقل العفش في جميع مدن المملكة العربية السعودية مع التقييمات والأسعار",
  keywords: "نقل عفش, شركات نقل العفش, نقل اثاث, السعودية, الرياض, جدة, مكة",
  authors: [{ name: "سعودي موفينج" }],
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
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@saudimoving',
    site: '@saudimoving',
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
        <SessionProvider>
          {children}
        </SessionProvider>
        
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
