// Every business fact lives here. Edit this file, rebuild, done.
// Anything marked TBD must be confirmed with the owner before launch.

export const SITE = {
  name: "Pink House Nail Spa",
  tagline: "Luxury Nail Spa",
  url: "https://fredydesign.com/pinkhouse",

  phone: "(213) 282-7778",
  phoneHref: "tel:+12132827778",

  address: {
    street: "3500 W 6th St #217",
    city: "Los Angeles",
    region: "CA",
    postalCode: "90020",
    country: "US",
    mall: "CityCenter Mall",
    floor: "2nd floor",
    suite: "Suite #217",
    neighborhood: "Koreatown",
  },
  // Approximate pin for CityCenter on 6th. Check against Google Maps before launch.
  geo: { lat: 34.0636, lng: -118.2999 },

  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=3500+W+6th+St+%23217+Los+Angeles+CA+90020",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Pink+House+Nail+Spa+3500+W+6th+St+%23217+Los+Angeles+CA+90020&output=embed",
  reviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Pink+House+Nail+Spa+3500+W+6th+St+%23217+Los+Angeles",

  rating: { value: 4.9, count: 74 }, // update right before launch

  parking: "Free 4-hour parking",
  attributes: ["Walk-ins welcome", "Good for kids", "Credit cards accepted"],

  socials: {
    instagram: { handle: "@pinkhousenailspa", url: "https://www.instagram.com/pinkhousenailspa/" },
    threads: { handle: "@pinkhousenailspa", url: "https://www.threads.com/@pinkhousenailspa" },
  },

  // Where every "Book" button goes. Swap for a Square / Fresha / Vagaro link,
  // or the Instagram DM link: "https://ig.me/m/pinkhousenailspa"
  BOOKING_URL: "tel:+12132827778",

  // The optional "Request an appointment" form. Off for the preview.
  // Set a Formspree endpoint and flip to true to turn it on.
  ENABLE_REQUEST_FORM: false,
  FORMSPREE_ENDPOINT: "",

  // TBD: only "closes 7 PM" is confirmed. `tbd: true` shows a badge on the site.
  hours: {
    tbd: true,
    days: [
      { day: "Monday", short: "Mo", open: "10:00", close: "19:00" },
      { day: "Tuesday", short: "Tu", open: "10:00", close: "19:00" },
      { day: "Wednesday", short: "We", open: "10:00", close: "19:00" },
      { day: "Thursday", short: "Th", open: "10:00", close: "19:00" },
      { day: "Friday", short: "Fr", open: "10:00", close: "19:00" },
      { day: "Saturday", short: "Sa", open: "10:00", close: "19:00" },
      { day: "Sunday", short: "Su", open: "10:00", close: "19:00" },
    ],
  },

  // Small credit in the footer. Set to null to remove it.
  credit: { name: "Fredy Pedro", url: "https://fredydesign.com" } as { name: string; url: string } | null,
};

export function formatTime(t: string) {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hr = h % 12 || 12;
  return m ? `${hr}:${String(m).padStart(2, "0")} ${suffix}` : `${hr} ${suffix}`;
}
