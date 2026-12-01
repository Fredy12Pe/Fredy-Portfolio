import { SITE } from "@/config/site";

const dayMap: Record<string, string> = { Mo: "Monday", Tu: "Tuesday", We: "Wednesday", Th: "Thursday", Fr: "Friday", Sa: "Saturday", Su: "Sunday" };

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "NailSalon",
    name: SITE.name,
    description: "Luxury nail spa in Koreatown, Los Angeles. Gel-X, builder gel, nail art, manicures and pedicures.",
    url: SITE.url,
    telephone: "+1-213-282-7778",
    image: `${SITE.url}/opengraph-image.png`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    openingHoursSpecification: SITE.hours.days.map((d) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${dayMap[d.short]}`,
      opens: d.open,
      closes: d.close,
    })),
    sameAs: [SITE.socials.instagram.url, SITE.socials.threads.url],
    aggregateRating: { "@type": "AggregateRating", ratingValue: SITE.rating.value, reviewCount: SITE.rating.count, bestRating: 5 },
    hasMap: SITE.mapsUrl,
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
