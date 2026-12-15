"use client";
import { useLanguage } from "../context/LanguageContext";

export default function Fleet() {
  const { t, lang } = useLanguage();
  const assets = (path) => `/assets/${path}`;

  // WebP copies (max 700 px wide) of the original photos – the marquee tile is 350x250.
  const images = [
    {
      src: "Projekt-bez-nazwy-2025-05-23T115250.839.webp",
      width: 700,
      height: 700,
      alt: { pl: "Czarny van klasy premium z otwartymi drzwiami", en: "Black premium van with open doors" },
    },
    {
      src: "Projekt-bez-nazwy-2025-05-23T115302.613.webp",
      width: 700,
      height: 700,
      alt: { pl: "Wnętrze vana ze skórzanymi fotelami", en: "Van interior with leather seats" },
    },
    {
      src: "Projekt-bez-nazwy-2025-05-23T115345.024.webp",
      width: 700,
      height: 700,
      alt: { pl: "Czarna limuzyna Mercedes", en: "Black Mercedes saloon" },
    },
    {
      src: "KIA1zloty-scaled.webp",
      width: 700,
      height: 524,
      alt: { pl: "Tylna kanapa sedana z jasną skórzaną tapicerką", en: "Rear seat of a saloon with light leather upholstery" },
    },
    {
      src: "KIApopr.zloty-1-scaled.webp",
      width: 700,
      height: 466,
      alt: { pl: "Granatowy sedan KIA", en: "Navy KIA saloon" },
    },
    {
      src: "KIA2zloty-scaled.webp",
      width: 700,
      height: 525,
      alt: { pl: "Tylne siedzenia sedana z podłokietnikiem", en: "Saloon rear seats with armrest" },
    },
  ];

  // Duplicate for seamless infinite scroll
  const marqueeImages = [...images, ...images];

  return (
    <section
      id="flota"
      style={{
        backgroundColor: "#0e0e0e",
        color: "white",
        paddingTop: "80px",
        paddingBottom: "0px",
        overflow: "hidden",
      }}
    >
      {/* Header Section */}
      <div style={{ maxWidth: "795px", margin: "0 auto", textAlign: "center", padding: "0 25px" }}>
        {/* Section Label */}
        <div className="section-label" style={{ marginBottom: "5px" }}>
          {t("lodz-and-surroundings")}
        </div>

        {/* Title */}
        <h2 className="section-title" style={{ textAlign: "center", marginTop: "20px" }}>
          {t("Nasza-flota").split(" ")[0]}{" "}
          <strong>{t("Nasza-flota").split(" ")[1]}</strong>
        </h2>

        {/* Gold Divider */}
        <div className="gold-divider" style={{ margin: "15px auto" }} />

        {/* Description */}
        <p
          className="body-text"
          style={{
            textAlign: "center",
            fontSize: "16px",
            fontWeight: 400,
          }}
        >
          {t("Nasza-flota-text")}
        </p>
      </div>

      {/* Marquee Carousel - with spacing from top */}
      <div
        style={{
          marginTop: "99px",
          width: "100%",
          overflow: "hidden",
          whiteSpace: "nowrap",
        }}
      >
        <div className="marquee-track">
          {marqueeImages.map((img, idx) => (
            <div
              key={idx}
              className="fleet-marquee-item"
              style={{
                display: "inline-block",
                width: "350px",
                height: "250px",
                marginRight: "5px",
                verticalAlign: "top",
              }}
            >
              {/* The second copy exists only for the seamless loop, so it is hidden from assistive tech. */}
              <img
                src={assets(img.src)}
                alt={idx < images.length ? img.alt[lang] : ""}
                aria-hidden={idx < images.length ? undefined : true}
                width={img.width}
                height={img.height}
                loading="lazy"
                decoding="async"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
