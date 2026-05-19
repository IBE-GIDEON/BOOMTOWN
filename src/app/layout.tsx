import type { Metadata, Viewport } from "next";
import {
  IBM_Plex_Mono,
  Instrument_Serif,
  Plus_Jakarta_Sans,
} from "next/font/google";

import "./globals.css";

const primaryFont = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const monoFont = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const displayFont = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "BoomTown | Restaurant, Lounge and Coffee Shop in Port Harcourt",
  description:
    "A dark, mobile-first BoomTown restaurant experience with WhatsApp ordering, table reservations, PWA install support, and a live map to New GRA, Port Harcourt.",
  applicationName: "BoomTown",
  keywords: [
    "BoomTown",
    "Port Harcourt restaurant",
    "New GRA restaurant",
    "coffee shop Port Harcourt",
    "restaurant PWA",
  ],
  metadataBase: new URL("https://boomtownphc.com"),
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "BoomTown | Restaurant, Lounge and Coffee Shop in Port Harcourt",
    description:
      "Explore a premium mobile-first restaurant experience for BoomTown with reservations, WhatsApp ordering, and directions built in.",
    url: "https://boomtownphc.com",
    siteName: "BoomTown",
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1100,
        height: 1400,
        alt: "BoomTown signature seafood dish",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BoomTown | Restaurant, Lounge and Coffee Shop in Port Harcourt",
    description:
      "A premium mobile-first restaurant concept for BoomTown with reservations, WhatsApp ordering, and map-first discovery.",
    images: ["/images/hero.jpg"],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "BoomTown",
  },
  icons: {
    icon: "/icons/icon-192.png",
    apple: "/apple-touch-icon.png",
  },
  category: "food",
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${primaryFont.variable} ${monoFont.variable} ${displayFont.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
