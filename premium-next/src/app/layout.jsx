import { Inter_Tight } from "next/font/google";
import "./globals.css";
import { preload } from "react-dom";
import { buildJsonLd } from "../lib/structuredData";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin", "latin-ext"],
  weight: ["100", "300", "400", "500", "600", "700"],
});

/* ───────────────────────────────────────────────
   SEO METADATA — bilingual PL + EN
   ─────────────────────────────────────────────── */
export const metadata = {
  // ── Core ──────────────────────────────────────
  title: "Przewozy VIP Poznań – transfery lotniskowe | Komfort Premium",
  description:
    "Komfort Premium – przewozy VIP z kierowcą z Poznania. Transfery na lotniska, przejazdy między miastami i trasy międzynarodowe. Zadzwoń: +48 533 515 202.",

  // ── Keywords (bilingual) ─────────────────────
  keywords: [
    // Polish keywords
    "przewozy VIP Poznań",
    "transport VIP Poznań",
    "luksusowy transport Poznań",
    "wynajem limuzyny z kierowcą Poznań",
    "transfer lotnisko Poznań",
    "transfer Ławica",
    "przewozy biznesowe Poznań",
    "limuzyna z szoferem Poznań",
    "transport premium Poznań",
    "przewozy osobowe Poznań",
    "taxi premium Poznań",
    "komfort premium",
    "kierowca VIP Poznań",
    "transfery lotniskowe Polska",
    "transport międzymiastowy premium",
    "przewozy międzynarodowe VIP",
    // English keywords
    "VIP transport Poznań",
    "luxury transport Poznań Poland",
    "limousine service Poznań",
    "airport transfer Poznań",
    "chauffeur service Poznań",
    "premium car hire with driver Poznań",
    "business transport Poznań",
    "executive transport Poland",
    "VIP rides Poznań",
    "Poznań airport transfer",
    "private driver Poznań",
  ],

  // ── Author & Site info ───────────────────────
  authors: [{ name: "Komfort Premium" }],
  creator: "Komfort Premium",
  publisher: "Komfort Premium",
  applicationName: "Komfort Premium",

  // ── Robots ────────────────────────────────────
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // ── Canonical (single homepage URL, no duplicate hreflang variants) ──
  metadataBase: new URL("https://komfortpremium.eu"),
  alternates: {
    canonical: "https://komfortpremium.eu/",
  },

  // ── Open Graph (Facebook / social sharing) ────
  openGraph: {
    type: "website",
    locale: "pl_PL",
    alternateLocale: "en_US",
    url: "https://komfortpremium.eu/",
    siteName: "Komfort Premium",
    title: "Przewozy VIP Poznań – transfery lotniskowe | Komfort Premium",
    description:
      "Przewozy VIP autami klasy premium z kierowcą: transfery lotniskowe, przejazdy między miastami w całej Polsce i trasy międzynarodowe. Siedziba w Poznaniu.",
    images: [
      {
        url: "/assets/Projekt-bez-nazwy-2025-05-17T162727.238-1536x864.png",
        width: 1536,
        height: 864,
        alt: "Komfort Premium – przewozy VIP z kierowcą, Poznań",
        type: "image/png",
      },
    ],
  },

  // ── Twitter Card ──────────────────────────────
  twitter: {
    card: "summary_large_image",
    title: "Przewozy VIP Poznań – transfery lotniskowe | Komfort Premium",
    description:
      "Przewozy VIP autami klasy premium z kierowcą: transfery lotniskowe, przejazdy między miastami w całej Polsce i trasy międzynarodowe. Siedziba w Poznaniu.",
    images: ["/assets/Projekt-bez-nazwy-2025-05-17T162727.238-1536x864.png"],
  },

  // ── Verification (Google Search Console) ──────
  // WAŻNE: Wklej tu swój kod weryfikacyjny z Google Search Console
  // Instrukcja: Przejdź na https://search.google.com/search-console →
  //   Dodaj usługę → Wpisz "komfortpremium.eu" → Wybierz "Tag HTML" →
  //   Skopiuj wartość content z tagu meta
  verification: {
    google: "LA3U03MmvkgiD_eFtLfxLJcxgTYxPVXSFjydrFP6v6c",
    // Opcjonalnie inne weryfikacje:
    // yandex: "YANDEX_CODE",
    // bing: "BING_CODE",
  },

  // ── Icons ─────────────────────────────────────
  icons: {
    icon: [
      { url: "/assets/logo-komofrt.png", type: "image/png" },
    ],
    apple: "/assets/logo-komofrt.png",
  },

  // ── Manifest ──────────────────────────────────
  manifest: "/manifest.json",

  // ── Category ──────────────────────────────────
  category: "transport",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/* ───────────────────────────────────────────────
   JSON-LD Structured Data (Schema.org) — built in src/lib/structuredData.js
   dateModified = build date (static export is regenerated on every deploy)
   ─────────────────────────────────────────────── */
const jsonLd = buildJsonLd(new Date().toISOString().slice(0, 10));
// Escape "<" so the JSON can never close the <script> tag early.
const jsonLdHtml = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

// LCP: the first hero slide is a CSS background, so the browser cannot discover it early.
const HERO_LCP_IMAGE = "/assets/Projekt-bez-nazwy-2025-05-17T162727.238.webp";

export default function RootLayout({ children }) {
  preload(HERO_LCP_IMAGE, { as: "image", type: "image/webp", fetchPriority: "high" });

  return (
    <html lang="pl-PL">
      <head>
        {/* Geo meta tags for local SEO */}
        <meta name="geo.region" content="PL-WP" />
        <meta name="geo.placename" content="Poznań" />
        <meta name="geo.position" content="52.4064;16.9252" />
        <meta name="ICBM" content="52.4064, 16.9252" />

        {/* Content language hints */}
        <meta httpEquiv="content-language" content="pl, en" />

        {/* Additional SEO meta */}
        <meta name="rating" content="general" />
        <meta name="distribution" content="global" />
        <meta name="revisit-after" content="7 days" />

        {/* Canonical — Next.js generates this from metadata.alternates.canonical */}
        {/* Removed manual canonical and hreflang — Next.js handles these via metadata export */}
        {/* Duplicate canonical/hreflang tags confuse Google. The metadata export above is the single source of truth. */}

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdHtml }}
        />
      </head>
      <body className={interTight.variable}>
        {children}
      </body>
    </html>
  );
}
