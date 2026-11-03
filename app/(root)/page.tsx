import Hero from "@/components/sections/hero";
import DestinationsSection from "@/components/sections/destinations-section";
import TourTypes from "@/components/sections/tour-types";
import Testimonials from "@/components/testimonials";
import Cta from "@/components/sections/cta";
import FaqSection from "@/components/sections/faq-section";
import ContactCta from "@/components/sections/contact-cta";
import TravelHighlights from "@/components/sections/highlights";

export default function Home() {
  return (
    <div className="font-sans">
        <Hero/>
        <TravelHighlights/>
        <DestinationsSection/>
        <TourTypes/>
        <Cta/>
        <FaqSection/>
        <Testimonials/>
        <ContactCta/>
    </div>
  );
}
