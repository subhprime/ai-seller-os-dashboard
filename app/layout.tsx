import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/app-providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Seller OS",
  description: "AI-powered operating system for Meesho, Amazon, and Flipkart sellers.",
  openGraph: {
    title: "AI Seller OS",
    description: "AI-powered operating system for Meesho, Amazon, and Flipkart sellers.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}

