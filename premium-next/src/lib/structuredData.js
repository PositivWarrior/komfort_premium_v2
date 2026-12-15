// Schema.org JSON-LD for the homepage.
// Only facts already published on the site belong here – no invented
// addresses, prices, ratings or opening hours.

import googleReviews from "../data/google-reviews.json";
import { FAQ_ITEMS } from "../data/faq";

export const SITE_URL = "https://komfortpremium.eu";

const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const WEBPAGE_ID = `${SITE_URL}/#webpage`;

const AREA_SERVED = [
  { "@type": "City", name: "Poznań" },
  { "@type": "Country", name: "Polska" },
  { "@type": "Country", name: "Niemcy" },
  { "@type": "Country", name: "Belgia" },
  { "@type": "Country", name: "Holandia" },
  { "@type": "Country", name: "Czechy" },
  { "@type": "Country", name: "Austria" },
];

const SERVICES = [
  {
    id: "transfer-lotniskowy",
    name: "Transfery lotniskowe",
    description:
      "Punktualny transport na lotnisko i z lotniska autem klasy premium z kierowcą – m.in. Poznań-Ławica, Warszawa Chopina, Berlin Brandenburg, Gdańsk, Wrocław i Katowice.",
  },
  {
    id: "transport-miedzymiastowy",
    name: "Przejazdy między miastami",
    description:
      "Przewozy VIP między miastami na terenie całej Polski, z odbiorem spod wskazanego adresu.",
  },
  {
    id: "transport-miedzynarodowy",
    name: "Przewozy międzynarodowe",
    description:
      "Przewozy zagraniczne dla klientów indywidualnych i firm, najczęściej do Niemiec, Belgii, Holandii, Czech i Austrii.",
  },
  {
    id: "transport-biznesowy",
    name: "Transport dla firm i eventów",
    description:
      "Obsługa transportu zarządów, gości biznesowych i VIP, konferencji, eventów i wesel – także we współpracy z agencjami eventowymi i hotelami.",
  },
];

function buildAggregateRating() {
  const rating = Number(googleReviews?.overallRating);
  const count = Number(googleReviews?.totalReviews);
  // The rating summary is shown in the Reviews section only when data exists.
  if (!rating || !count) return undefined;
  return {
    "@type": "AggregateRating",
    ratingValue: rating.toFixed(1),
    reviewCount: count,
    bestRating: "5",
    worstRating: "1",
  };
}

function buildBusiness() {
  const aggregateRating = buildAggregateRating();
  return {
    "@type": "LocalBusiness",
    "@id": BUSINESS_ID,
    name: "Komfort Premium",
    alternateName: "Komfort Premium – Przewozy VIP Poznań",
    description:
      "Komfort Premium to firma przewozowa z Poznania, która autami klasy premium z kierowcą realizuje transfery lotniskowe, przejazdy między miastami w całej Polsce i trasy międzynarodowe dla firm, osób prywatnych, agencji eventowych, hoteli i gości zagranicznych.",
    url: `${SITE_URL}/`,
    telephone: "+48533515202",
    email: "rezerwacjepremium@gmail.com",
    taxID: "8411626366",
    image: `${SITE_URL}/assets/Projekt-bez-nazwy-2025-05-17T162727.238-1536x864.png`,
    logo: `${SITE_URL}/assets/logo-komofrt.png`,
    priceRange: "$$$",
    currenciesAccepted: "PLN, EUR",
    paymentAccepted: "Cash, Bank Transfer",
    knowsLanguage: ["pl", "en"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Poznań",
      addressRegion: "Wielkopolskie",
      addressCountry: "PL",
    },
    areaServed: AREA_SERVED,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "reservations",
      telephone: "+48533515202",
      email: "rezerwacjepremium@gmail.com",
      availableLanguage: ["Polish", "English"],
    },
    sameAs: [
      "https://www.facebook.com/profile.php?id=61577157325909",
      "https://www.instagram.com/komfort_premium._",
    ],
    ...(aggregateRating ? { aggregateRating } : {}),
    makesOffer: SERVICES.map((service) => ({
      "@type": "Offer",
      itemOffered: { "@id": `${SITE_URL}/#${service.id}` },
    })),
  };
}

function buildServices() {
  return SERVICES.map((service) => ({
    "@type": "Service",
    "@id": `${SITE_URL}/#${service.id}`,
    name: service.name,
    serviceType: service.name,
    description: service.description,
    provider: { "@id": BUSINESS_ID },
    areaServed: AREA_SERVED,
  }));
}

function buildFaqPage() {
  return {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    isPartOf: { "@id": WEBPAGE_ID },
    inLanguage: "pl-PL",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question.pl,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer.pl,
      },
    })),
  };
}

export function buildJsonLd(dateModified) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildBusiness(),
      ...buildServices(),
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: "Komfort Premium",
        description: "Przewozy VIP z kierowcą w Poznaniu, w całej Polsce i za granicą.",
        publisher: { "@id": BUSINESS_ID },
        inLanguage: "pl-PL",
      },
      {
        "@type": "WebPage",
        "@id": WEBPAGE_ID,
        url: `${SITE_URL}/`,
        name: "Przewozy VIP Poznań – transfery lotniskowe | Komfort Premium",
        description:
          "Komfort Premium – przewozy VIP z kierowcą z Poznania: transfery lotniskowe, przejazdy między miastami w całej Polsce i trasy międzynarodowe.",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": BUSINESS_ID },
        primaryImageOfPage: `${SITE_URL}/assets/Projekt-bez-nazwy-2025-05-17T162727.238-1536x864.png`,
        inLanguage: "pl-PL",
        dateModified,
      },
      buildFaqPage(),
    ],
  };
}
