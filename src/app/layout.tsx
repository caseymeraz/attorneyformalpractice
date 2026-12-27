import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-H164VS642M";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://attorneyformalpractice.com"),
  title: {
    default: "Medical Malpractice Lawyer | The Juris Law Firm",
    template: "%s | The Juris Law Firm",
  },
  description:
    "Experienced medical malpractice attorneys fighting for victims of medical negligence. Free consultation. No fee unless we win. Contact us today.",
  keywords: [
    "medical malpractice lawyer",
    "medical malpractice attorney",
    "medical negligence lawyer",
    "misdiagnosis attorney",
    "surgical error lawyer",
    "birth injury attorney",
    "nursing home negligence",
    "wrongful death medical malpractice",
  ],
  authors: [{ name: "The Juris Law Firm" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://attorneyformalpractice.com",
    siteName: "The Juris Law Firm",
    title: "Medical Malpractice Lawyer | The Juris Law Firm",
    description:
      "Experienced medical malpractice attorneys fighting for victims of medical negligence. Free consultation. No fee unless we win.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "The Juris Law Firm - Medical Malpractice Attorneys",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Medical Malpractice Lawyer | The Juris Law Firm",
    description:
      "Experienced medical malpractice attorneys fighting for victims of medical negligence. Free consultation. No fee unless we win.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
        </Script>
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
