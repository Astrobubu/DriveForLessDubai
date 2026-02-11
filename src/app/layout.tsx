import type { Metadata } from "next";
import { Playfair_Display, DM_Sans, Space_Mono } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/seo/JsonLd";
import MobileWhatsAppBar from "@/components/persistent/MobileWhatsAppBar";
import ExitIntentPopup from "@/components/persistent/ExitIntentPopup";
import ScrollToast from "@/components/persistent/ScrollToast";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Drive For Less Dubai — Luxury Car Rental at Below-Market Prices",
  description:
    "Rent premium cars in Dubai at genuinely below-market rates. Brabus, Lamborghini, G63, Bentley and more. Free delivery. Full insurance. Book via WhatsApp.",
  metadataBase: new URL("https://driveforlessdubai.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Drive For Less Dubai — Luxury Car Rental at Below-Market Prices",
    description:
      "Rent premium cars in Dubai at genuinely below-market rates. Free delivery. Full insurance. Book via WhatsApp.",
    url: "https://driveforlessdubai.com",
    siteName: "Drive For Less Dubai",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Drive For Less Dubai — Luxury Car Rental",
    description:
      "Premium car rentals in Dubai at below-market rates. Book via WhatsApp.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${spaceMono.variable}`}
    >
      <head>
        <JsonLd />
      </head>
      <body className="antialiased bg-background text-text-primary font-body">
        {children}
        <MobileWhatsAppBar />
        <ExitIntentPopup />
        <ScrollToast />
      </body>
    </html>
  );
}
