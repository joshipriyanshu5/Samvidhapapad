import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1E3A8A",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://samvidhapapad.com"),
  title: "Samvidha Papad — Premium Handcrafted Papad from Jodhpur, Rajasthan",
  description:
    "Discover Samvidha Papad — premium handcrafted papads from Jodhpur, Rajasthan. Made with 100% natural ingredients, no preservatives, and traditional Rajasthani recipes. Order Moong, Urad, Jeera, Black Pepper, Masala & Special Mix Papad. Wholesale & retail.",
  keywords: [
    "Samvidha Papad",
    "papad",
    "premium papad",
    "handcrafted papad",
    "Jodhpur papad",
    "Rajasthani papad",
    "moong papad",
    "urad papad",
    "jeera papad",
    "masala papad",
    "Indian food",
    "traditional papad",
    "organic papad",
    "wholesale papad",
    "buy papad online",
  ],
  authors: [{ name: "Samvidha Papad" }],
  creator: "Samvidha Papad",
  publisher: "Samvidha Papad",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://samvidhapapad.com",
    siteName: "Samvidha Papad",
    title: "Samvidha Papad — Premium Handcrafted Papad from Jodhpur, Rajasthan",
    description:
      "Premium handcrafted papads made with 100% natural ingredients and traditional Rajasthani recipes. Order online via WhatsApp.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Samvidha Papad — Premium Handcrafted Papad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Samvidha Papad — Premium Handcrafted Papad",
    description:
      "Premium handcrafted papads from Jodhpur, Rajasthan. 100% natural, zero preservatives.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://samvidhapapad.com",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <JsonLd />
      </head>
      <body className="bg-cream text-brown antialiased" style={{ fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
