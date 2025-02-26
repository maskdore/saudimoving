import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "دليل شركات نقل العفش في المملكة العربية السعودية | Saudi Moving",
  description: "دليل شامل لشركات نقل العفش في جميع مدن المملكة العربية السعودية مع التقييمات والأسعار",
  keywords: "نقل عفش, شركات نقل العفش, نقل اثاث, السعودية, الرياض, جدة, مكة",
  authors: [{ name: "Saudi Moving Directory" }],
  creator: "Saudi Moving Directory",
  publisher: "Saudi Moving Directory",
  formatDetection: {
    email: false,
    telephone: false,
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
        <main className="flex flex-col min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
