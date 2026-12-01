// All page copy in one place. To add Spanish or Korean, copy this file to es.ts / ko.ts.

export const en = {
  nav: { services: "Menu", findUs: "Find us", gallery: "Sets", visit: "Hours", call: "Call", book: "Book" },
  hero: {
    specs: { index: "Index no.", set: "Set", at: "At", from: "From" },
    at: "Pink House · Koreatown",
    line1: "Luxury nails in Koreatown.",
    line2: "Upstairs at CityCenter.",
    book: "Book an appointment",
    bookHint: "Call to book, or walk right in",
    trust: "on Google",
    walkins: "Walk-ins welcome",
  },
  findUs: {
    label: "Find us",
    title: "Upstairs, suite 217.",
    cta: "Get directions",
    stepsTitle: "How to find us",
    where: "2nd floor of CityCenter Mall, Suite #217",
    parkingTitle: "Free 4-hour parking",
    floor: "2nd floor",
    floorBody: "CityCenter Mall on W 6th St, in the heart of Koreatown.",
    parking: "Free 4-hour parking in the mall garage.",
    steps: [
      { title: "Park at CityCenter", photo: "/images/find-us-1.webp" as string | undefined, alt: "CityCenter on 6th parking garage entrance", body: "Pull into the mall garage on W 6th St. Parking is free for 4 hours." },
      { title: "Head to the 2nd floor", photo: "/images/find-us-2.webp" as string | undefined, alt: "Pink House sign on the 2nd floor by the escalator", body: "Take the escalator or elevator up one level." },
      { title: "Look for the pink door", photo: undefined as string | undefined, alt: "Pink House storefront, Suite #217", body: "Suite #217. You can't miss it." },
    ],
  },
  services: { label: "The menu", title: "What everyone's booking.", from: "From", tbd: "TBD" },
  gallery: { label: "Recent sets", title: "Fresh from the chair.", more: "See more on Instagram" },
  why: {
    label: "The studio",
    title: "Why Pink House.",
    cards: [
      { kicker: "Studio", title: "Clean & cozy pink studio.", body: "A bright, tidy space made to relax in." },
      { kicker: "Specialty", title: "Gel-X & builder gel.", body: "Length, strength and shape." },
      { kicker: "Easy", title: "Free parking. Walk-ins welcome.", body: "4 hours free in the CityCenter garage." },
    ],
  },
  reviews: { label: "Reviews", title: "Rated 4.9 on Google.", all: "All reviews", placeholder: "Placeholder" },
  visit: { label: "Visit", title: "Hours & contact.", hoursTbd: "Hours TBD" },
  form: { title: "Request an appointment", name: "Name", phone: "Phone", service: "Service", when: "Preferred date & time", send: "Send request" },
  footer: { websiteBy: "Website by" },
};

export type Copy = typeof en;
