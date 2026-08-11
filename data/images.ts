/**
 * ─────────────────────────────────────────────────────────────
 *  IMAGE PLACEHOLDERS
 *
 *  ⚠ These are high-quality STOCK placeholders (Unsplash), NOT
 *  actual photos of Gymkhana Restaurant. Replace each URL with
 *  real restaurant photography when available — either remote
 *  URLs or files placed in /public (e.g. "/photos/hero.jpg").
 *  Every image on the site is referenced from this single file.
 * ─────────────────────────────────────────────────────────────
 */

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  hero: {
    src: u("photo-1546833999-b9f581a1996d", 2000),
    alt: "Rich Pakistani karahi dish served in a traditional wok — placeholder image",
  },
  intro: {
    src: u("photo-1585937421612-70a008356fbe", 1200),
    alt: "Spiced rice and curry spread on a dining table — placeholder image",
  },
  bbq: {
    src: u("photo-1544025162-d76694265947", 1600),
    alt: "Charcoal-grilled barbecue platter — placeholder image",
  },
  bbqSide: {
    src: u("photo-1529193591184-b1d58069ecdd", 900),
    alt: "Skewers of grilled meat over coals — placeholder image",
  },
  tandoor: {
    src: u("photo-1601050690597-df0568f70950", 1200),
    alt: "Freshly baked flatbread and South Asian snacks — placeholder image",
  },
  pakistani: {
    src: u("photo-1606491956689-2ea866880c84", 1400),
    alt: "Traditional Pakistani curry with garnish — placeholder image",
  },
  atmosphere: {
    src: u("photo-1414235077428-338989a2e8c0", 1800),
    alt: "Warmly lit restaurant dining room — placeholder image",
  },
  dishes: {
    karahi: { src: u("photo-1546833999-b9f581a1996d", 900), alt: "Chicken karahi — placeholder image" },
    handi: { src: u("photo-1631452180519-c014fe946bc7", 900), alt: "Mutton handi curry — placeholder image" },
    platter: { src: u("photo-1544025162-d76694265947", 900), alt: "BBQ platter — placeholder image" },
    boti: { src: u("photo-1529193591184-b1d58069ecdd", 900), alt: "Grilled boti skewers — placeholder image" },
    kabab: { src: u("photo-1603360946369-dc9bb6258143", 900), alt: "Seekh kabab — placeholder image" },
    rice: { src: u("photo-1512058564366-18510be2db19", 900), alt: "Special rice — placeholder image" },
    pizza: { src: u("photo-1513104890138-7c749659a591", 900), alt: "Fresh baked pizza — placeholder image" },
    burger: { src: u("photo-1568901346375-23c9450c58cd", 900), alt: "Signature burger — placeholder image" },
    fries: { src: u("photo-1573080496219-bb080dd4f877", 900), alt: "Loaded fries — placeholder image" },
    mughlai: { src: u("photo-1567620905732-2d1ec7ab7445", 900), alt: "Mughlai karahi — placeholder image" },
  },
  gallery: [
    { src: u("photo-1546833999-b9f581a1996d", 1200), alt: "Karahi dish — placeholder image", tag: "Food" },
    { src: u("photo-1544025162-d76694265947", 1200), alt: "BBQ platter — placeholder image", tag: "BBQ" },
    { src: u("photo-1601050690597-df0568f70950", 1200), alt: "Flatbread and snacks — placeholder image", tag: "Tandoor" },
    { src: u("photo-1606491956689-2ea866880c84", 1200), alt: "Pakistani curry — placeholder image", tag: "Pakistani Cuisine" },
    { src: u("photo-1517248135467-4c7edcad34c4", 1200), alt: "Restaurant interior — placeholder image", tag: "Dining" },
    { src: u("photo-1512058564366-18510be2db19", 1200), alt: "Rice dish — placeholder image", tag: "Food" },
    { src: u("photo-1513104890138-7c749659a591", 1200), alt: "Pizza — placeholder image", tag: "Food" },
    { src: u("photo-1552566626-52f8b828add9", 1200), alt: "Restaurant tables — placeholder image", tag: "Restaurant" },
    { src: u("photo-1529193591184-b1d58069ecdd", 1200), alt: "Grill skewers — placeholder image", tag: "BBQ" },
  ],
} as const;

export type GalleryImage = (typeof images.gallery)[number];
