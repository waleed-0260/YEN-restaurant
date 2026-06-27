import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "variable",
  axes: ["SOFT", "WONK"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yenrestaurant.whotels.com"),
  title: {
    default: "YEN — Cantonese Fine Dining at W Kuala Lumpur",
    template: "%s | YEN, W Kuala Lumpur",
  },
  description:
    "YEN is W Kuala Lumpur's signature Cantonese fine-dining restaurant. Timeless traditions, fearlessly reimagined — led by Executive Chinese Chef Tan Kim Weng at 121 Jalan Ampang.",
  keywords: [
    "YEN restaurant",
    "Cantonese restaurant Kuala Lumpur",
    "W Kuala Lumpur dining",
    "fine dining KL",
    "dim sum KL",
    "champagne brunch KL",
    "Chinese restaurant KLCC",
  ],
  openGraph: {
    type: "website",
    locale: "en_MY",
    siteName: "YEN, W Kuala Lumpur",
    title: "YEN — Cantonese Fine Dining at W Kuala Lumpur",
    description:
      "Timeless traditions, fearlessly reimagined. Signature Cantonese fine dining inside W Kuala Lumpur.",
    images: [
      {
        url: "/images/placeholder-hero.svg",
        width: 1920,
        height: 1080,
        alt: "YEN Restaurant — W Kuala Lumpur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "YEN — Cantonese Fine Dining at W Kuala Lumpur",
    description: "Timeless traditions, fearlessly reimagined.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${fraunces.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-yen-ink text-yen-ivory">
        {children}
      </body>
    </html>
  );
}
