import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// app/page.js or app/layout.js
export const metadata = {
  title: "DWNLOAD MEDIA",
  description: "escape the system",
  openGraph: {
    title: "DWNLOAD MEDIA",
    description: "escape the system",
    siteName: "DWNLOAD MEDIA",
    images: [
      {
        url: "/japaneselogo.png", 
        width: 1200,
        height: 630,
        alt: "DWNLOAD MEDIA banner",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DWNLOAD MEDIA",
    description: "escape the system",
    images: ["/japaneselogo.png"],
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Analytics/>
        {children}
      </body>
    </html>
  );
}
