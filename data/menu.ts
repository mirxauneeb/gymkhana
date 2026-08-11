/**
 * ─────────────────────────────────────────────────────────────
 *  GYMKHANA RESTAURANT — MENU DATA (source of truth)
 *
 *  • Prices are in PKR. `price: null` = price not yet provided
 *    (the UI hides the price rather than inventing one).
 *  • `serving` preserves supplied portion info (e.g. "8 pieces").
 *  • Spellings were professionally cleaned; dish identity kept.
 *  • To update the menu: edit this file only.
 * ─────────────────────────────────────────────────────────────
 */

export type MenuCategory =
  | "Pakistani"
  | "BBQ"
  | "Kababs"
  | "Chinese"
  | "Rice"
  | "Tandoor"
  | "Pizza"
  | "Burgers"
  | "Shawarma & Rolls"
  | "Sandwiches"
  | "Pasta & Noodles"
  | "Salads"
  | "Raita & Sauces"
  | "Fries & Sides"
  | "Desserts"
  | "Shakes & Drinks"
  | "Tea & Coffee";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number | null;
  currency: "PKR";
  serving: string | null;
  featured?: boolean;
  special?: boolean; // explicitly named "Gymkhana Special"
  description?: string;
}

export const menuCategories: MenuCategory[] = [
  "Pakistani",
  "BBQ",
  "Kababs",
  "Chinese",
  "Rice",
  "Tandoor",
  "Pizza",
  "Burgers",
  "Shawarma & Rolls",
  "Sandwiches",
  "Pasta & Noodles",
  "Salads",
  "Raita & Sauces",
  "Fries & Sides",
  "Desserts",
  "Shakes & Drinks",
  "Tea & Coffee",
];

const PKR = "PKR" as const;

export const menu: MenuItem[] = [
  /* ── Pakistani ──────────────────────────────────────────── */
  { id: "chicken-karahi", name: "Chicken Karahi", category: "Pakistani", price: 1000, currency: PKR, serving: null, featured: true },
  { id: "chicken-mughlai-karahi", name: "Chicken Mughlai Karahi", category: "Pakistani", price: null, currency: PKR, serving: null, featured: true },
  { id: "chicken-achari-karahi", name: "Chicken Achari Karahi", category: "Pakistani", price: null, currency: PKR, serving: null },
  { id: "chicken-jalfarezi", name: "Chicken Jalfarezi", category: "Pakistani", price: null, currency: PKR, serving: null },
  { id: "chef-special-handi", name: "Chef Special Handi", category: "Pakistani", price: null, currency: PKR, serving: null },
  { id: "gymkhana-special-mutton-handi", name: "Gymkhana Special Mutton Handi", category: "Pakistani", price: null, currency: PKR, serving: null, featured: true, special: true },
  { id: "chicken-kabab-masala", name: "Chicken Kabab Masala", category: "Pakistani", price: null, currency: PKR, serving: null },
  { id: "batair-karahi", name: "Batair Karahi", category: "Pakistani", price: 3000, currency: PKR, serving: "10 pieces" },

  /* ── BBQ ────────────────────────────────────────────────── */
  { id: "gymkhana-special-bbq-platter", name: "Gymkhana Special BBQ Platter", category: "BBQ", price: 3500, currency: PKR, serving: null, featured: true, special: true },
  { id: "chicken-malai-boti", name: "Chicken Malai Boti", category: "BBQ", price: 900, currency: PKR, serving: "8 pieces", featured: true },
  { id: "chicken-sesame-boti", name: "Chicken Sesame Boti", category: "BBQ", price: 940, currency: PKR, serving: "8 pieces" },
  { id: "chicken-tikka-boti", name: "Chicken Tikka Boti", category: "BBQ", price: 850, currency: PKR, serving: "8 pieces" },
  { id: "chicken-kastoori-boti", name: "Chicken Kastoori Boti", category: "BBQ", price: 950, currency: PKR, serving: "8 pieces" },
  { id: "chicken-cheese-boti", name: "Chicken Cheese Boti", category: "BBQ", price: 1140, currency: PKR, serving: "8 pieces" },
  { id: "chicken-achari-boti", name: "Chicken Achari Boti", category: "BBQ", price: 850, currency: PKR, serving: "8 pieces" },
  { id: "chicken-leg-piece", name: "Chicken Leg Piece", category: "BBQ", price: 400, currency: PKR, serving: null },
  { id: "batair-grill", name: "Batair Grill", category: "BBQ", price: 3000, currency: PKR, serving: "10 pieces" },

  /* ── Kababs ─────────────────────────────────────────────── */
  { id: "chicken-kabab", name: "Chicken Kabab", category: "Kababs", price: 850, currency: PKR, serving: "4 pieces" },
  { id: "chicken-cheese-kabab", name: "Chicken Cheese Kabab", category: "Kababs", price: 1100, currency: PKR, serving: "4 pieces" },
  { id: "chicken-rashmi-kabab", name: "Chicken Rashmi Kabab", category: "Kababs", price: 1000, currency: PKR, serving: "4 pieces" },
  { id: "gymkhana-special-kabab", name: "Gymkhana Special Kabab", category: "Kababs", price: 1200, currency: PKR, serving: "4 pieces", featured: true, special: true },

  /* ── Chinese ────────────────────────────────────────────── */
  { id: "chicken-manchurian", name: "Chicken Manchurian", category: "Chinese", price: null, currency: PKR, serving: null },
  { id: "chicken-black-pepper-gravy", name: "Chicken Black Pepper Gravy", category: "Chinese", price: null, currency: PKR, serving: null },
  { id: "chicken-garlic-gravy", name: "Chicken Garlic Gravy", category: "Chinese", price: null, currency: PKR, serving: null },
  { id: "chicken-shashlik", name: "Chicken Shashlik", category: "Chinese", price: null, currency: PKR, serving: null },
  { id: "chicken-cashew-nuts", name: "Chicken & Cashew Nuts", category: "Chinese", price: null, currency: PKR, serving: null },
  { id: "chicken-with-almond", name: "Chicken With Almond", category: "Chinese", price: null, currency: PKR, serving: null },
  { id: "chicken-chilly-dry", name: "Chicken Chilly Dry", category: "Chinese", price: null, currency: PKR, serving: null },

  /* ── Rice ───────────────────────────────────────────────── */
  { id: "gymkhana-special-rice", name: "Gymkhana Special Rice", category: "Rice", price: null, currency: PKR, serving: null, featured: true, special: true },
  { id: "chicken-fried-rice", name: "Chicken Fried Rice", category: "Rice", price: null, currency: PKR, serving: null },
  { id: "chicken-masala-rice", name: "Chicken Masala Rice", category: "Rice", price: null, currency: PKR, serving: null },

  /* ── Tandoor ────────────────────────────────────────────── */
  { id: "roghni-naan", name: "Roghni Naan", category: "Tandoor", price: 70, currency: PKR, serving: null },
  { id: "plain-naan", name: "Plain Naan", category: "Tandoor", price: 50, currency: PKR, serving: null },
  { id: "kalwanji-naan", name: "Kalwanji Naan", category: "Tandoor", price: 80, currency: PKR, serving: null },
  { id: "tandoori-roti", name: "Tandoori Roti", category: "Tandoor", price: 30, currency: PKR, serving: null },
  { id: "garlic-naan", name: "Garlic Naan", category: "Tandoor", price: 100, currency: PKR, serving: null },
  { id: "tandoori-paratha", name: "Tandoori Paratha", category: "Tandoor", price: 80, currency: PKR, serving: null },
  { id: "meetha-naan", name: "Meetha Naan", category: "Tandoor", price: 100, currency: PKR, serving: null },
  { id: "khamiri-roti", name: "Khamiri Roti", category: "Tandoor", price: 50, currency: PKR, serving: null },

  /* ── Pizza ──────────────────────────────────────────────── */
  { id: "gymkhana-special-pizza", name: "Gymkhana Special Pizza", category: "Pizza", price: null, currency: PKR, serving: null, featured: true, special: true },
  { id: "chicken-tikka-pizza", name: "Chicken Tikka Pizza", category: "Pizza", price: null, currency: PKR, serving: null },
  { id: "chicken-fajita-pizza", name: "Chicken Fajita Pizza", category: "Pizza", price: null, currency: PKR, serving: null },
  { id: "chicken-supreme-pizza", name: "Chicken Supreme Pizza", category: "Pizza", price: null, currency: PKR, serving: null },
  { id: "chicken-malai-boti-pizza", name: "Chicken Malai Boti Pizza", category: "Pizza", price: null, currency: PKR, serving: null },
  { id: "chicken-kababish-pizza", name: "Chicken Kababish Pizza", category: "Pizza", price: null, currency: PKR, serving: null },

  /* ── Burgers ────────────────────────────────────────────── */
  { id: "gymkhana-special-burger", name: "Gymkhana Special Burger", category: "Burgers", price: null, currency: PKR, serving: null, featured: true, special: true },
  { id: "chicken-cheese-burger", name: "Chicken Cheese Burger", category: "Burgers", price: null, currency: PKR, serving: null },
  { id: "jalapeno-chicken-burger", name: "Jalapeno Chicken Burger", category: "Burgers", price: null, currency: PKR, serving: null },
  { id: "mushroom-chicken-burger", name: "Mushroom Chicken Burger", category: "Burgers", price: null, currency: PKR, serving: null },
  { id: "zinger-burger", name: "Zinger Burger", category: "Burgers", price: null, currency: PKR, serving: null },
  { id: "mini-burgers", name: "Mini Burgers", category: "Burgers", price: null, currency: PKR, serving: null },

  /* ── Shawarma & Rolls ───────────────────────────────────── */
  { id: "shawarma", name: "Shawarma", category: "Shawarma & Rolls", price: null, currency: PKR, serving: null },
  { id: "paratha-roll", name: "Paratha Roll", category: "Shawarma & Rolls", price: null, currency: PKR, serving: null },

  /* ── Sandwiches ─────────────────────────────────────────── */
  { id: "gymkhana-special-sandwich", name: "Gymkhana Special Sandwich", category: "Sandwiches", price: null, currency: PKR, serving: null, special: true },
  { id: "chicken-sandwich", name: "Chicken Sandwich", category: "Sandwiches", price: null, currency: PKR, serving: null },

  /* ── Pasta & Noodles ────────────────────────────────────── */
  { id: "chicken-chowmein", name: "Chicken Chowmein", category: "Pasta & Noodles", price: null, currency: PKR, serving: null },
  { id: "chicken-macaroni", name: "Chicken Macaroni", category: "Pasta & Noodles", price: null, currency: PKR, serving: null },

  /* ── Salads ─────────────────────────────────────────────── */
  { id: "gymkhana-special-russian-salad", name: "Gymkhana Special Russian Salad", category: "Salads", price: null, currency: PKR, serving: null, special: true },
  { id: "russian-salad", name: "Russian Salad", category: "Salads", price: null, currency: PKR, serving: null },
  { id: "kachumber-salad", name: "Kachumber Salad", category: "Salads", price: null, currency: PKR, serving: null },
  { id: "fresh-salad", name: "Fresh Salad", category: "Salads", price: null, currency: PKR, serving: null },

  /* ── Raita & Sauces ─────────────────────────────────────── */
  { id: "zeera-raita", name: "Zeera Raita", category: "Raita & Sauces", price: null, currency: PKR, serving: null },
  { id: "mint-raita", name: "Mint Raita", category: "Raita & Sauces", price: null, currency: PKR, serving: null },
  { id: "imli-sauce", name: "Imli Sauce", category: "Raita & Sauces", price: null, currency: PKR, serving: null },
  { id: "mint-sauce", name: "Mint Sauce", category: "Raita & Sauces", price: null, currency: PKR, serving: null },

  /* ── Fries & Sides ──────────────────────────────────────── */
  { id: "fries", name: "Fries", category: "Fries & Sides", price: 300, currency: PKR, serving: null },
  { id: "loaded-fries", name: "Loaded Fries", category: "Fries & Sides", price: 700, currency: PKR, serving: null, featured: true },
  { id: "nuggets", name: "Nuggets", category: "Fries & Sides", price: null, currency: PKR, serving: null },
  { id: "potato-wedges", name: "Potato Wedges", category: "Fries & Sides", price: null, currency: PKR, serving: null },
  { id: "peri-peri-bites", name: "Peri Peri Bites", category: "Fries & Sides", price: null, currency: PKR, serving: null },
  { id: "onion-rings", name: "Onion Rings", category: "Fries & Sides", price: null, currency: PKR, serving: null },
  { id: "samosa", name: "Samosa", category: "Fries & Sides", price: null, currency: PKR, serving: null },
  { id: "dahi-bharay", name: "Dahi Bharay", category: "Fries & Sides", price: null, currency: PKR, serving: null },
  { id: "assorted-pakora", name: "Assorted Pakora", category: "Fries & Sides", price: null, currency: PKR, serving: null },
  { id: "channa-chaat", name: "Channa Chaat", category: "Fries & Sides", price: null, currency: PKR, serving: null },
  { id: "fruit-chaat", name: "Fruit Chaat", category: "Fries & Sides", price: null, currency: PKR, serving: null },
  { id: "dates", name: "Dates", category: "Fries & Sides", price: null, currency: PKR, serving: null },

  /* ── Desserts ───────────────────────────────────────────── */
  { id: "gajar-ka-halwa", name: "Gajar Ka Halwa", category: "Desserts", price: null, currency: PKR, serving: null },
  { id: "fruit-cake-halwa", name: "Fruit Cake Halwa", category: "Desserts", price: null, currency: PKR, serving: null },
  { id: "gulab-jamun", name: "Gulab Jamun", category: "Desserts", price: null, currency: PKR, serving: "4 pieces" },

  /* ── Shakes & Drinks ────────────────────────────────────── */
  { id: "oreo-shake", name: "Oreo Shake", category: "Shakes & Drinks", price: null, currency: PKR, serving: null },
  { id: "chocolate-shake", name: "Chocolate Shake", category: "Shakes & Drinks", price: null, currency: PKR, serving: null },
  { id: "cane", name: "Cane", category: "Shakes & Drinks", price: null, currency: PKR, serving: null },
  { id: "mint-margarita", name: "Mint Margarita", category: "Shakes & Drinks", price: null, currency: PKR, serving: null },

  /* ── Tea & Coffee ───────────────────────────────────────── */
  { id: "tea", name: "Tea", category: "Tea & Coffee", price: 150, currency: PKR, serving: null },
  { id: "coffee", name: "Coffee", category: "Tea & Coffee", price: 300, currency: PKR, serving: null },
  { id: "black-coffee", name: "Black Coffee", category: "Tea & Coffee", price: 300, currency: PKR, serving: null },
];

/* ── Current special offer (as supplied) ──────────────────── */
export const specialOffer = {
  title: "Buy 1 Get 1 Free",
  subtitle: "Current special offer",
  items: [
    { name: "Family Pizza", note: "with bottle" },
    { name: "Large Pizza", note: "with bottle" },
    { name: "Medium Pizza", note: "with bottle" },
  ],
  disclaimer: "Offer details available at the restaurant.",
} as const;

/* ── Helpers ──────────────────────────────────────────────── */
export function formatPrice(price: number): string {
  return `Rs ${price.toLocaleString("en-PK")}`;
}

export const featuredDishes = menu.filter((m) => m.featured);

export function itemsByCategory(category: MenuCategory): MenuItem[] {
  return menu.filter((m) => m.category === category);
}
