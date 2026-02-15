import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Jeevam | Wildlife Documentary Photography",
    template: "%s | Jeevam",
  },
  description:
    "An immersive wildlife documentary photography portfolio. Visual storytelling from the wild, where nature speaks through the lens.",
  keywords: [
    "wildlife photography",
    "documentary",
    "nature",
    "conservation",
    "photography portfolio",
  ],
  openGraph: {
    title: "Jeevam | Wildlife Documentary Photography",
    description:
      "Visual storytelling from the wild, where nature speaks through the lens.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="bg-bg text-text-primary font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
