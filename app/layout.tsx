import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Great_Vibes } from "next/font/google";
import { MotionConfig } from "motion/react";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import "./globals.css";

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.URL || "https://your-site.netlify.app"),
  title: "Chanchala ♥ Mrityunjay | Wedding Invitation",
  description: "28 January 2027, Rewa",
  openGraph: {
    title: "Chanchala ♥ Mrityunjay | Wedding Invitation",
    description: "Thursday, 28 January 2027 · 6:00 PM IST · Rewa (M.P.)",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#f3e7d3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${greatVibes.variable} ${cormorantGaramond.variable}`}
    >
      <body className="font-serif antialiased text-ink overflow-x-hidden">
        <MotionConfig reducedMotion="user">
          <SmoothScroll>{children}</SmoothScroll>
        </MotionConfig>
      </body>
    </html>
  );
}
