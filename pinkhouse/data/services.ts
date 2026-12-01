// Prices are placeholders. `price: null` shows "FROM TBD" instead of a number,
// so a made-up price can never end up in the pitch. Use a number, e.g. 35, for "FROM $35".
// `thumb` is an optional photo from /public/images shown in the menu row.

export type Service = { name: string; desc: string; price: number | null; note?: string; thumb?: string };
export type ServiceGroup = { id: string; title: string; items: Service[] };

export const SERVICES: ServiceGroup[] = [
  {
    id: "extensions",
    title: "Gel-X & Builder",
    items: [
      { name: "Gel-X Full Set", desc: "Soft-gel tips for instant length and shape.", price: null, thumb: "/images/gallery-08.webp" },
      { name: "Builder Gel", desc: "A strong overlay on your natural nails.", price: null, thumb: "/images/gallery-10.webp" },
      { name: "Builder Gel Refill", desc: "Fill in the regrowth, keep the set.", price: null, thumb: "/images/gallery-04.webp" },
    ],
  },
  {
    id: "manicures",
    title: "Manicures",
    items: [
      { name: "Gel Manicure", desc: "Shape, cuticle care and a glossy gel color.", price: null, thumb: "/images/gallery-02.webp" },
      { name: "Classic Manicure", desc: "Shape, cuticle care and regular polish.", price: null, thumb: "/images/gallery-03.webp" },
      { name: "French Manicure", desc: "Clean tips, classic or in color.", price: null, thumb: "/images/gallery-01.webp" },
      { name: "Kids' Manicure", desc: "A little color for little hands.", price: null },
      { name: "Men's Manicure", desc: "Neat, clean and buffed.", price: null },
    ],
  },
  {
    id: "pedicures",
    title: "Pedicures",
    items: [
      { name: "Classic Pedicure", desc: "Soak, scrub, shape and polish.", price: null },
      { name: "Gel Pedicure", desc: "A pedicure finished with gel color.", price: null },
      { name: "Spa Pedicure", desc: "The full pedicure with extra pampering.", price: null },
    ],
  },
  {
    id: "art",
    title: "Nail Art",
    items: [
      { name: "Simple Art", desc: "Dots, lines or an accent nail.", price: null, note: "per nail", thumb: "/images/gallery-05.webp" },
      { name: "Custom Design", desc: "Bring your inspo, we'll paint it.", price: null, thumb: "/images/gallery-09.webp" },
      { name: "Chrome / Glitter", desc: "Add shine or sparkle to any set.", price: null, note: "add-on", thumb: "/images/gallery-12.webp" },
    ],
  },
  {
    id: "addons",
    title: "Add-ons",
    items: [
      { name: "Hand & Foot Massage", desc: "A few extra minutes to unwind.", price: null },
      { name: "Gel Removal", desc: "Gentle removal of an old set.", price: null },
      { name: "Paraffin", desc: "Warm wax treatment for soft skin.", price: null, note: "confirm with owner" },
    ],
  },
];
