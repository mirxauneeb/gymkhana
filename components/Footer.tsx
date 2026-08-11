import Link from "next/link";
import { restaurant, whatsappLink } from "@/data/restaurant";

const footerLinks = [
  { href: "#home", label: "Home" },
  { href: "#menu", label: "Menu" },
  { href: "#about", label: "About" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  const wa = whatsappLink();

  return (
    <footer className="border-t border-cream-100/8 bg-char-950">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="#home" className="font-display text-2xl text-cream-50">
              Gymkhana
              <span className="ml-2 text-[0.6rem] font-sans font-semibold uppercase tracking-[0.3em] text-brass-400">
                Restaurant
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream-200/60">
              Pakistani cuisine, BBQ, Chinese and family dining at Services
              Club, Civil Lines, {restaurant.city}.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="eyebrow">Explore</p>
            <ul className="mt-5 space-y-3">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="cursor-pointer text-sm text-cream-200/70 transition-colors hover:text-brass-300"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow">Connect</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a
                  href={restaurant.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer text-cream-200/70 transition-colors hover:text-brass-300"
                >
                  Instagram — {restaurant.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={restaurant.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer text-cream-200/70 transition-colors hover:text-brass-300"
                >
                  Get Directions
                </a>
              </li>
              {wa && (
                <li>
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer text-cream-200/70 transition-colors hover:text-brass-300"
                  >
                    WhatsApp
                  </a>
                </li>
              )}
            </ul>
            <address className="mt-6 text-xs not-italic leading-relaxed text-cream-200/45">
              {restaurant.address.line1}, {restaurant.address.line2},{" "}
              {restaurant.address.city}
            </address>
          </div>
        </div>

        <div className="divider-brass mt-14" />
        <p className="mt-7 text-center text-xs text-cream-200/40">
          © {new Date().getFullYear()} {restaurant.name} · {restaurant.city},{" "}
          {restaurant.country}
        </p>
      </div>
    </footer>
  );
}
