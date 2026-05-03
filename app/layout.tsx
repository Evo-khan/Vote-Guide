import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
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
  metadataBase: new URL("https://voteguide-ai.local"),
  title: {
    default: "VoteGuide AI - Simple Election Guidance for India",
    template: "%s | VoteGuide AI",
  },
  description:
    "AI-powered, politically neutral election guidance for Indian citizens covering voter registration, eligibility, documents, timelines, polling day steps, and FAQs.",
  keywords: [
    "VoteGuide AI",
    "India voter registration",
    "election guide",
    "voter documents",
    "polling day guide",
    "AI civic assistant",
  ],
  openGraph: {
    title: "VoteGuide AI",
    description:
      "A premium AI assistant that explains Indian election processes in simple, neutral language.",
    type: "website",
    locale: "en_IN",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <Script id="force-light-theme" strategy="beforeInteractive">
          {`document.documentElement.classList.remove('dark');localStorage.setItem('vg-theme','light');`}
        </Script>
      </head>
      <body className="min-h-full bg-background text-foreground">
        <div className="flex min-h-screen flex-col">
          <Navbar />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
