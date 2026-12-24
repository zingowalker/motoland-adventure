
export default function BusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "name": "Motoland Adventure",
    "url": "https://motolandadventure.com",
    "description":
      "Motorcycle tour operator based in Leh, Ladakh, offering guided group and private motorcycle expeditions.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Leh",
      "addressRegion": "Ladakh",
      "addressCountry": "IN"
    },
    "areaServed": [
      "Ladakh",
      "Zanskar",
      "Nubra Valley",
      "Pangong Lake",
      "Hanle",
        "Tso Moriri",
        "Manali",
        "Spiti Valley",
        "Kashmir",
        "Himachal Pradesh"
    ],
    "knowsAbout": [
      "Ladakh motorcycle tours",
      "Royal Enfield Himalayan 450",
      "Himalayan motorcycle expeditions"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}
