import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { STORE } from "@/src/lib/store-info";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const title = `${STORE.name} | Shoes & Clothing in Multan`;
const description =
  "Affordable shoes and clothing in Multan. Browse sneakers, joggers, loafers, winter shoes, unstitched suits and ready-to-wear garments, then order on WhatsApp or choose Cash on Delivery.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${STORE.name}` },
  description,
  keywords: [
    "Dubai Cloth & Shoes",
    "Dubai Shoes Multan",
    "shoes Multan",
    "clothing Multan",
    "unstitched suits Multan",
    "Mumtazabad Market Road",
  ],
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: STORE.name,
    title,
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1f3f94",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
