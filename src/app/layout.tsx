import type { Metadata, Viewport } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { IconSprite } from "@/components/icons";
import { MOTION_SCRIPT } from "@/lib/motion-script";
import { OG_IMAGE, jsonLd, organization } from "@/lib/seo";
import { SITE } from "@/lib/site";
import "@/styles/tokens.css";
import "@/styles/components.css";
import "@/styles/site.css";

/* Fonts are self-hosted by next/font: no request to Google from the visitor's browser, a size-adjusted fallback so
   text does not jump when the font arrives, and only the Latin subset. */
const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], weight: "500", variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Hero Scouter | The AI-native recruiting firm for funded startups", template: "%s | Hero Scouter" },
  description: SITE.tagline,
  applicationName: SITE.name,
  openGraph: { siteName: SITE.name, type: "website", locale: "en_US", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#131313",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // The motion script adds `hs-motion` to <html> before hydration; that one attribute is expected to differ.
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <IconSprite />
        <a className="hs-sr-only" href="#main">
          Skip to content
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(organization) }} />
        {/* Our own constant (src/lib/motion-script.ts), never user input. */}
        <script dangerouslySetInnerHTML={{ __html: MOTION_SCRIPT }} />
      </body>
    </html>
  );
}
