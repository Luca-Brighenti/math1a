import type { Metadata } from "next";
import { IBM_Plex_Sans, Inter } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";

const inter = Inter({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-sans"
});

const ibmPlexSans = IBM_Plex_Sans({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600"]
});

export const metadata: Metadata = {
  title: "MATH1A Study Quest",
  description: "Local-first interactive study tool for UNSW MATH1A."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU">
      <body className={`${inter.variable} ${ibmPlexSans.variable}`}>{children}</body>
    </html>
  );
}
