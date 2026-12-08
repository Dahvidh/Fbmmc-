import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FBMMC Ikate | Rooted in faith. Growing in love.",
  description: "Folawiyo Bankole Memorial Methodist Church, Ikate, Surulere, Lagos. A place to belong and a faith to live.",
  openGraph: {
    title: "FBMMC Ikate — Rooted in faith. Growing in love.",
    description: "Welcome to Folawiyo Bankole Memorial Methodist Church, Ikate, Surulere, Lagos.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
