import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "New Milli Foot Wear | Find Your Everyday Style",
  description: "Explore men's, women's and kids' footwear at New Milli Foot Wear in Multan. Browse the demonstration collection and order through WhatsApp.",
  openGraph: {
    title: "New Milli Foot Wear",
    description: "Explore your style with New Milli Foot Wear, Multan.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
