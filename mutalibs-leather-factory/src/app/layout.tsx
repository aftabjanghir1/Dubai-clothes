import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
export const metadata: Metadata = { title: "Mutalib's Leather Factory | Genuine Leather", description: "Explore leather jackets and accessories from Mutalib's Leather Factory, Multan." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header />{children}<Footer /><WhatsAppFloat /></body></html>;
}