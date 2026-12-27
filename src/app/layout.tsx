import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces/opsz.css";
import "@fontsource-variable/fraunces/opsz-italic.css";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl || "http://localhost:3000"),
  title: "Gran Morsi — Modern Italian · Tribeca, NYC",
  description:
    "Handcrafted pasta, brick-oven pizza and creative cocktails, served family-style in an airy two-floor corner of Tribeca. Aperitivo hour Mon–Fri 4–6 PM · 22 Warren Street, New York, NY.",
  keywords: [
    "Gran Morsi",
    "Italian restaurant Tribeca",
    "brick-oven pizza NYC",
    "aperitivo hour Tribeca",
    "22 Warren Street restaurant",
  ],
  // This repository is an independent concept until the business owner
  // approves it as the official site. Enable indexing only after approval.
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "Gran Morsi — Modern Italian · Tribeca, NYC",
    description:
      "Come hungry, leave family. Handcrafted pasta, brick-oven pizza and creative cocktails in Tribeca.",
    images: ["/images/hero-table.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gran Morsi — Modern Italian · Tribeca, NYC",
    description:
      "Come hungry, leave family. Handcrafted pasta, brick-oven pizza and creative cocktails in Tribeca.",
    images: ["/images/hero-table.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f1e3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
