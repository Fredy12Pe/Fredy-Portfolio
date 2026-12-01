import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { SITE } from "@/config/site";

const bodoni = Bodoni_Moda({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-body", display: "swap" });

const title = "Pink House Nail Spa | Gel-X & Nail Art in Koreatown, Los Angeles";
const description =
  "Luxury nail spa in Koreatown, on the 2nd floor of CityCenter Mall. Gel-X, builder gel, nail art, manicures and pedicures. Free 4-hour parking, walk-ins welcome.";

export const metadata: Metadata = {
  metadataBase: new URL("https://fredydesign.com"),
  title,
  description,
  alternates: { canonical: "/pinkhouse/" },
  openGraph: { title, description, url: SITE.url, siteName: SITE.name, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title, description },
  icons: { icon: "/pinkhouse/favicon.svg" },
  // Preview only: keep it out of search until the owner signs off. Remove before launch.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#FFFAFB", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bodoni.variable} ${hanken.variable}`}>
      <body>{children}</body>
    </html>
  );
}
