import type { Metadata } from "next";
import Link from "next/link";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import site from "../content/site.json";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import BackgroundEffects from "../components/BackgroundEffects";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: `${site.brand.name} | Photographer & Videographer`,
    template: `%s | ${site.brand.name}`,
  },
  description: site.brand.tagline,
  metadataBase: new URL("https://aminamara.com"),
  openGraph: {
    title: `${site.brand.name} | Photographer & Videographer`,
    description: site.brand.tagline,
    url: "https://aminamara.com",
    siteName: site.brand.name,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: `${site.brand.name} portfolio`,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brand.name} | Photographer & Videographer`,
    description: site.brand.tagline,
    images: ["/og.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-slate-950 text-slate-100">
        <div className="relative min-h-screen overflow-hidden">
          <BackgroundEffects />

          <SiteHeader />
          <div className="relative z-10">{children}</div>
          <SiteFooter />

          <Link
            href="/#contact"
            className="fixed bottom-4 left-4 right-4 z-50 inline-flex h-12 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-500/20 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-50 shadow-lg shadow-cyan-500/20 backdrop-blur transition hover:bg-cyan-500/30 md:hidden"
          >
            {site.brand.cta}
          </Link>
        </div>
      </body>
    </html>
  );
}
