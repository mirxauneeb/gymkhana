import type { Metadata } from "next";
import { Playfair_Display, Karla } from "next/font/google";
import "./globals.css";
import { restaurant } from "@/data/restaurant";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://gymkhana-tan.vercel.app"; // TODO: replace with real domain
const description =
  "Gymkhana Restaurant in Civil Lines, Sheikhupura — Pakistani cuisine, BBQ, Chinese dishes, tandoor, pizza and family dining at Services Club. All You Can Eat, Happy Hour Food and a Private Dining Room.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Gymkhana Restaurant | Pakistani Cuisine in Sheikhupura",
  description,
  keywords: [
    "Gymkhana Restaurant",
    "Sheikhupura",
    "Pakistani cuisine",
    "BBQ",
    "Chinese food",
    "Civil Lines",
    "Services Club",
    "family dining",
  ],
  openGraph: {
    title: "Gymkhana Restaurant | Pakistani Cuisine in Sheikhupura",
    description,
    type: "website",
    locale: "en_PK",
    siteName: "Gymkhana Restaurant",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gymkhana Restaurant | Pakistani Cuisine in Sheikhupura",
    description,
  },
  robots: { index: true, follow: true },
};

/** Schema.org Restaurant structured data — factual info only. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: restaurant.name,
  servesCuisine: ["Pakistani", "BBQ", "Chinese"],
  address: {
    "@type": "PostalAddress",
    streetAddress: `${restaurant.address.line1}, ${restaurant.address.line2}`,
    addressLocality: restaurant.address.city,
    addressCountry: "PK",
  },
  ...(restaurant.phoneIntl ? { telephone: restaurant.phoneIntl } : {}),
  sameAs: [restaurant.instagram],
  url: siteUrl,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${karla.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col grain">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
