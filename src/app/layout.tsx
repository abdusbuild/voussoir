import type { Metadata } from "next";
import { Crimson_Pro, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/config/site";
import JsonLd from "@/components/JsonLd";
import { businessSchema } from "@/lib/schema";

// Serif — headings and body copy; italic only for occasional emphasis.
// Crimson Pro at light weight as a free stand-in for Plantin Light (the
// licensed serif used on heatherwick.com). Variable, so the full axis loads.
const crimsonPro = Crimson_Pro({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-serif",
});

// Sans — nav, buttons, form controls and labels. Variable.
const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: {
    template: `%s | ${site.name}`,
    default: `${site.name} | Architecture & Interior Design, Noida`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
  },
  twitter: { card: "summary_large_image" },
  // Stop mobile Safari auto-linking phone numbers; the real ones are explicit links.
  formatDetection: { telephone: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${crimsonPro.variable} ${hankenGrotesk.variable}`}
    >
      <body className="font-serif antialiased">
        <JsonLd data={businessSchema()} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
