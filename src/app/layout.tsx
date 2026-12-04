import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { CartProvider } from "@/context/CartContext";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Renoux.co — Signature Perfume",
  description:
    "Discover RENOUX.CO Signature Perfume — curated Extrait de Parfum crafted for an unforgettable presence.",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Renoux.Co— Signature Perfume",
    description:
      "Discover RENOUX.CO Signature Perfume — curated Extrait de Parfum crafted for an unforgettable presence.",
    siteName: "RENOUX.CO",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 1200,
        alt: "RENOUX.CO Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RENOUX.CO — Signature Perfume",
    description:
      "Discover RENOUX.CO Signature Perfume — curated Extrait de Parfum crafted for an unforgettable presence.",
    images: ["/logo.png"],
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
      className={`${inter.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#F4F4F1] text-[#141414] overflow-x-clip selection:bg-[#141414] selection:text-[#F4F4F1]">
        <SmoothScroll>
          <CartProvider>
            <Preloader>
              <Navbar />
              {children}
            </Preloader>
          </CartProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
