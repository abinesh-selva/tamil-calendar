import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-outfit",
  display: "swap",
});

export const revalidate = 86400;

export const metadata: Metadata = {
  title: {
    default: "Gradiolex Tamil Calendar — தமிழ் காலண்டர்",
    template: "%s | Gradiolex Tamil Calendar",
  },
  description:
    "Accurate Tamil daily panchangam, Nalla Neram, Raahu Kalam, festival dates, muhurtham, rasi palan and more. Serving Tamil communities worldwide.",
  keywords: [
    "Tamil Calendar", "Tamil Panchangam", "Nalla Neram", "Raahu Kalam",
    "Tamil Festivals", "Muhurtham", "Rasi Palan", "Pournami", "Amavasai",
    "தமிழ் காலண்டர்", "நல்ல நேரம்", "ராகு காலம்", "Gradiolex",
  ],
  openGraph: {
    title: "Gradiolex Tamil Calendar",
    description: "Daily Tamil panchangam with Nalla Neram, Raahu Kalam, festivals and more",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ta" className={`${outfit.variable} h-full`}>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Served through our own API proxy so html-to-image can read cssRules (no cross-origin block) */}
        <link href="/api/fonts" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col bg-cream antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
