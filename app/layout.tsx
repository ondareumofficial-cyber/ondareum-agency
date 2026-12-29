import type { Metadata } from "next";
import localFont from "next/font/local";
import { HERO_SUB, SITE_TITLE } from "@/lib/constants";
import "./globals.css";

const pretendard = localFont({
  src: [
    {
      path: "./fonts/Pretendard-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Pretendard-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-pretendard",
  fallback: ["Apple SD Gothic Neo", "Malgun Gothic", "sans-serif"],
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ondareum.kr"),
  alternates: {
    canonical: "/",
  },
  verification: {
    google: [
      "nnudlmHOWAInw5PWyuWNKRmqFItiWXYbNQYw1ydewFs",
      "oKuMC0ETScCfiLSnXa-6yXqc46ZQnAdhg-kEw9Og60U",
    ],
    other: {
      "naver-site-verification": "f5e4e3ec0da28a37dc39a3f32cbafa5f3f6daa1a",
    },
  },
  title: SITE_TITLE,
  description: HERO_SUB,
  applicationName: "ONDAREUM 온다름",
  authors: [{ name: "ONDAREUM" }],
  openGraph: {
    title: SITE_TITLE,
    description: HERO_SUB,
    locale: "ko_KR",
    type: "website",
    siteName: "ONDAREUM 온다름",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: HERO_SUB,
  },
  robots: {
    index: true,
    follow: true,
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${pretendard.variable} h-full antialiased`}>
      <body className="min-h-full bg-white font-sans text-ink">{children}</body>
    </html>
  );
}
