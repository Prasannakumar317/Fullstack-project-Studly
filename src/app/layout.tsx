import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "STUDLYF — AI-Powered Founder Operating System",
  description: "The premium, end-to-end operational ecosystem for startup founders. Validate concepts, compile market viability reports, discover non-dilutive grants, and pitch vetted VC networks on a singular glass-engineered workspace.",
  openGraph: {
    title: "STUDLYF — AI-Powered Founder Operating System",
    description: "The premium, end-to-end operational ecosystem for startup founders.",
    url: "https://studlyf.io",
    siteName: "STUDLYF",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "STUDLYF — AI-Powered Founder Operating System",
    description: "The premium operational suite for high-growth startup teams.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      style={{ scrollBehavior: "smooth" }}
    >
      <body className="min-h-full flex flex-col bg-[#030307] text-[#f8fafc] overflow-x-hidden selection:bg-accent-blue/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
