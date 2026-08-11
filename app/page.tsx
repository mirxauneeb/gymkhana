import { Navbar } from "@/components/navbar/Navbar";
import { Hero } from "@/components/hero/Hero";
import { Intro } from "@/components/sections/Intro";
import { Services } from "@/components/sections/Services";
import { FeaturedDishes } from "@/components/sections/FeaturedDishes";
import { ShowcaseStrip } from "@/components/sections/ShowcaseStrip";
import { BBQSection } from "@/components/sections/BBQSection";
import { MenuExplorer } from "@/components/menu/MenuExplorer";
import { Offer } from "@/components/sections/Offer";
import { Gallery } from "@/components/gallery/Gallery";
import { Atmosphere } from "@/components/sections/Atmosphere";
import { Location } from "@/components/contact/Location";
import { Contact } from "@/components/contact/Contact";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/contact/WhatsAppButton";
import { Cursor } from "@/components/animations/Cursor";
import { Loader } from "@/components/ui/Loader";
import { images } from "@/data/images";

export default function Home() {
  return (
    <>
      <Loader />
      <Cursor />
      <Navbar />
      <main id="main">
        <Hero />
        <Intro />
        <Services />
        <FeaturedDishes />
        <ShowcaseStrip
          eyebrow="Pakistani Cuisine"
          title="Karahi, handi & the slow-cooked classics"
          description="The heart of the menu — rich gravies, chef specials and the dishes every table starts with."
          category="Pakistani"
          image={images.pakistani}
        />
        <BBQSection />
        <ShowcaseStrip
          eyebrow="Fresh From The Tandoor"
          title="Naan, roti & paratha — baked to order"
          description="Every gravy deserves the right bread. Straight from the clay oven to your table."
          category="Tandoor"
          image={images.tandoor}
          reverse
        />
        <MenuExplorer />
        <Offer />
        <Gallery />
        <Atmosphere />
        <Location />
        <Contact />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
