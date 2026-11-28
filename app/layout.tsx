import type { Metadata } from "next";
import localFont from "next/font/local";
import { HERO_SUB, SITE_TITLE } from "@/lib/constants";
import "./globals.css";

function siteUrl(): URL {
  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const deploymentHost = process.env.VERCEL_URL;

  if (productionHost) {
    return new URL(`https://${productionHost}`);
  }

  if (deploymentHost) {
    return new URL(`https://${deploymentHost}`);
  }

  return new URL("http://localhost:3000");
}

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
  metadataBase: siteUrl(),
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
