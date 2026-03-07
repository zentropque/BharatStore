import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./Providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Initialize font at module level
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    template: "%s | BharatShop",
    default: "BharatShop | Premium Tech & Lifestyle Essentials",
  },
  description: "Shop premium electronics, smart home devices, and lifestyle accessories. Fast shipping across India, Cash on Delivery available.",
  keywords: ["electronics", "smart home", "audio", "india", "ecommerce", "dropshipping"],
  openGraph: {
    title: "BharatShop | Premium Tech & Lifestyle",
    description: "Shop premium electronics, smart home devices, and lifestyle accessories.",
    url: "https://bharatshop.com",
    siteName: "BharatShop",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased min-h-screen flex flex-col bg-gray-50 text-gray-900`}>
        <Providers>
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
