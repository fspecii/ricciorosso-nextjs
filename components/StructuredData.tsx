export function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://nextjs-app-drab-nine.vercel.app/#organization",
    "name": "RiccioRosso Soc. Coop. Soc.",
    "alternateName": "RiccioRosso Cooperativa Sociale",
    "description": "Cooperativa sociale che offre servizi di assistenza domiciliare qualificata, fisioterapia, supporto ospedaliero e assistenza in struttura a Perugia e provincia.",
    "url": "https://nextjs-app-drab-nine.vercel.app",
    "telephone": "+390758507617",
    "email": "ricciorosso.corciano@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Via Antonio Gramsci 121",
      "addressLocality": "Corciano",
      "addressRegion": "PG",
      "postalCode": "06073",
      "addressCountry": "IT"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "43.1347222",
      "longitude": "12.2876543"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    },
    "priceRange": "€€",
    "areaServed": {
      "@type": "GeoCircle",
      "geoMidpoint": {
        "@type": "GeoCoordinates",
        "latitude": "43.1347222",
        "longitude": "12.2876543"
      },
      "geoRadius": "50000"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Servizi di Assistenza",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Assistenza Domiciliare Qualificata",
            "description": "Operatori Socio-Sanitari (OSS) qualificati per assistenza personalizzata a domicilio"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Fisioterapia e Riabilitazione",
            "description": "Fisioterapisti professionisti per riabilitazione motoria e respiratoria a domicilio"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Supporto Ospedaliero",
            "description": "Assistenza durante ricoveri ospedalieri e accompagnamento a visite mediche"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Assistenza in Struttura",
            "description": "Personale qualificato per case di riposo e strutture socio-sanitarie"
          }
        }
      ]
    },
    "sameAs": []
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
