export function JsonLd() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Samvidha Papad",
    "description": "Premium handcrafted papads from Jodhpur, Rajasthan. Made with 100% natural ingredients, no preservatives, and traditional Rajasthani recipes.",
    "url": "https://samvidhapapad.com",
    "telephone": "+919829480506",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Jodhpur",
      "addressRegion": "Rajasthan",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "26.2389",
      "longitude": "73.0243"
    },
    "image": "https://samvidhapapad.com/og-image.png",
    "priceRange": "₹₹",
    "servesCuisine": "Indian",
    "hasMenu": false,
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "09:00",
      "closes": "18:00"
    }
  };

  const foodBusiness = {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    "name": "Samvidha Papad",
    "description": "Artisanal papad manufacturer specializing in premium handcrafted papads.",
    "url": "https://samvidhapapad.com",
    "telephone": "+919829480506",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Jodhpur",
      "addressRegion": "Rajasthan",
      "addressCountry": "IN"
    }
  };

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Samvidha Papad",
    "url": "https://samvidhapapad.com",
    "logo": "https://samvidhapapad.com/favicon.svg",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+919829480506",
      "contactType": "sales",
      "availableLanguage": ["Hindi", "English"]
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(foodBusiness) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
    </>
  );
}
