import type { Metadata } from "next";
import "./globals.css";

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
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
