import { Reveal } from "@/components/animations/Reveal";
import { restaurant, whatsappLink } from "@/data/restaurant";

const iconClass = "h-5 w-5";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <path d="M17.3 6.7h.01" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
    </svg>
  );
}

export function Contact() {
  const wa = whatsappLink();

  const cards = [
    {
      title: "Instagram",
      body: restaurant.instagramHandle,
      href: restaurant.instagram,
      cta: "Follow us on Instagram",
      icon: <InstagramIcon />,
    },
    {
      title: "Visit Us",
      body: `${restaurant.address.line1}, Civil Lines, ${restaurant.address.city}`,
      href: restaurant.directionsUrl,
      cta: "Get Directions",
      icon: <PinIcon />,
    },
    ...(restaurant.phone && restaurant.phoneIntl
      ? [
          {
            title: "Call Us",
            body: restaurant.phone,
            href: `tel:${restaurant.phoneIntl}`,
            cta: "Call now",
            icon: <PhoneIcon />,
            sameTab: true,
          },
        ]
      : []),
    ...(wa
      ? [
          {
            title: "WhatsApp",
            body: "Message us directly for menu questions and orders.",
            href: wa,
            cta: "Chat on WhatsApp",
            icon: <ChatIcon />,
          },
        ]
      : []),
  ];

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Get In Touch</p>
          <h2 className="mt-4 font-display text-3xl leading-[1.15] text-cream-50 sm:text-4xl lg:text-5xl">
            Plan your visit
          </h2>
          <p className="mt-5 text-cream-200/70 sm:text-lg">
            Contact us for reservations, private dining and group bookings.
          </p>
          <div className="divider-brass mx-auto mt-7 w-24" />
        </Reveal>

        <div
          className={`mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-2 sm:gap-6 ${
            cards.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
          }`}
        >
          {cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.1} className="h-full">
              <a
                href={card.href}
                target={"sameTab" in card && card.sameTab ? undefined : "_blank"}
                rel={"sameTab" in card && card.sameTab ? undefined : "noopener noreferrer"}
                data-cursor="button"
                className="group flex h-full cursor-pointer flex-col rounded-2xl border border-cream-100/10 bg-char-850 p-7 transition-all duration-400 hover:-translate-y-1.5 hover:border-brass-400/50 hover:shadow-lift"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-brass-400/30 text-brass-300 transition-transform duration-300 group-hover:scale-110">
                  {card.icon}
                </div>
                <h3 className="mt-5 font-display text-xl text-cream-50">
                  {card.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-cream-200/65">
                  {card.body}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brass-300">
                  {card.cta}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                    <path d="M5 12h14m-7-7 7 7-7 7" />
                  </svg>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
