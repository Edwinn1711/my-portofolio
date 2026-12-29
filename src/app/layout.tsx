import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter, Space_Grotesk } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import { config } from "@/data/config";
import { SiteHeader } from "@/components/layout/site-header";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { SiteFooter } from "@/components/layout/site-footer";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const label = IBM_Plex_Mono({ subsets: ["latin"], weight: "400", variable: "--font-label" });

export const metadata: Metadata = {
  metadataBase: new URL(config.site),
  title: { default: config.title, template: `%s | ${config.fullName}` },
  description: config.description,
  authors: [{ name: config.fullName }],
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: config.brand,
    title: config.title,
    description: config.description,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Portrait of Devin Edwin Frederico Siahaan in front of screens from the portfolio projects" }],
  },
  twitter: { card: "summary_large_image", title: config.title, description: config.description, images: ["/images/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#F5F5F2" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${label.variable}`}>
      <body>
        <a href="#main" className="sr-only z-[60] rounded-full bg-ink text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:px-4 focus:py-3">
          Skip to content
        </a>
        <SmoothScroll />
        <SiteHeader />
        {children}
        <SiteFooter />
        {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
      </body>
    </html>
  );
}
