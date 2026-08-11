/**
 * ─────────────────────────────────────────────────────────────
 *  RESTAURANT CONFIGURATION
 *  Update contact details, links and address here.
 *  Anything marked TODO is a placeholder awaiting real info.
 * ─────────────────────────────────────────────────────────────
 */

export const restaurant = {
  name: "Gymkhana Restaurant",
  tagline: "Pakistani Cuisine • BBQ • Chinese • Family Dining",
  city: "Sheikhupura",
  country: "Pakistan",

  address: {
    line1: "Services Club",
    line2: "PX96+9J7 Marriage Lawn No. 2, Civil Lines",
    city: "Sheikhupura",
    country: "Pakistan",
    plusCode: "PX96+9J7",
  },

  /** Google Maps directions link built from the Plus Code (no invented coordinates). */
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=PX96%2B9J7%20Civil%20Lines%2C%20Sheikhupura%2C%20Pakistan",

  /** Embeddable map search URL (query-based — no fabricated coordinates). */
  mapEmbedUrl:
    "https://www.google.com/maps?q=PX96%2B9J7%20Civil%20Lines%20Sheikhupura%20Pakistan&output=embed",

  instagram: "https://www.instagram.com/gymkhana.restaurant/",
  instagramHandle: "@gymkhana.restaurant",

  /**
   * WhatsApp number in international format WITHOUT "+".
   * Set to null to hide all WhatsApp buttons automatically.
   */
  whatsappNumber: "923347677776" as string | null, // 0334 7677776
  whatsappMessage:
    "Hi, I'd like to know more about Gymkhana Restaurant and the menu.",

  /** Displayed in the contact section. Set to null to hide. */
  phone: "0334 7677776" as string | null,
  phoneIntl: "+923347677776" as string | null, // used for tel: links

  services: [
    {
      title: "All You Can Eat",
      description:
        "One seating, an open spread. Return to the buffet as many times as your appetite allows.",
    },
    {
      title: "Happy Hour Food",
      description:
        "Selected dishes served during happy hours — the same kitchen, a friendlier bill.",
    },
    {
      title: "Private Dining Room",
      description:
        "A reserved space for family gatherings, private dinners and occasions that deserve their own room.",
    },
  ],
} as const;

export function whatsappLink(): string | null {
  if (!restaurant.whatsappNumber) return null;
  return `https://wa.me/${restaurant.whatsappNumber}?text=${encodeURIComponent(
    restaurant.whatsappMessage
  )}`;
}
