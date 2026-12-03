import type { Metadata } from "next";
import localFont from "next/font/local";

import "./globals.css";

const montserrat = localFont({
  src: [
    { path: "./fonts/Montserrat-VariableFont_wght.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Montserrat-Italic-VariableFont_wght.ttf", weight: "400", style: "italic" },
  ],
    variable: "--font-montserrat",
    display: "swap",
});


export const metadata: Metadata = {
  title: "Strategic Content Analysis Tool",
  description: "A strategic content analysis tool for the University of Tennessee, Knoxville's Facilties Services website content.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.ico",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    
    <html
      lang="en"
      className={`h-full ${montserrat.variable}`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
