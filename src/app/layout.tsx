import type { Metadata } from "next";
import "./globals.css";
import { MarketingHeader } from "@/components/marketing/layout/MarketingHeader";
import { MarketingFooter } from "@/components/marketing/layout/MarketingFooter";

export const metadata: Metadata = {
  title: "Zobay Legal — Legal Practice Management",
  description: "The legal workspace built around your firm’s matters.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <link rel="preload" as="font" type="font/woff2" href="/fonts/HarveySerif-Regular.woff2" crossOrigin="anonymous" />
      <link rel="preload" as="font" type="font/woff2" href="/fonts/HarveySerif-Italic.woff2" crossOrigin="anonymous" />
      <link rel="preload" as="font" type="font/woff2" href="/fonts/HarveySans.woff2" crossOrigin="anonymous" />
      <body className="antialiased" suppressHydrationWarning>
        <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#111820] font-sans">
          <MarketingHeader />
          <div className="flex-1">{children}</div>
          <MarketingFooter />
        </div>
      </body>
    </html>
  );
}