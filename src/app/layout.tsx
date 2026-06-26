import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ErrorBoundary } from "@/components/ErrorBoundary";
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
  title: "TxPreview — Simulate Before You Sign",
  description: "Preview transaction state changes before signing. Paste raw tx or build function calls and simulate on Sepolia.",
  openGraph: {
    title: "TxPreview",
    description: "Simulate transactions before signing. See state changes, events, and gas costs.",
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
    >
      <body className="min-h-full flex flex-col bg-grid">
        <ErrorBoundary>{children}</ErrorBoundary>
      </body>
    </html>
  );
}
