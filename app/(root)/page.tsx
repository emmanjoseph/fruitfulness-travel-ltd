import Hero from "@/components/sections/hero";
import DestinationsSection from "@/components/sections/destinations-section";
import TourTypes from "@/components/sections/tour-types";
import Testimonials from "@/components/testimonials";
import Cta from "@/components/sections/cta";
import FaqSection from "@/components/sections/faq-section";
import ContactCta from "@/components/sections/partners";
import TravelHighlights from "@/components/sections/highlights";
import Partners from "@/components/sections/partners";
import {WhatsAppButton} from "@/components/whatsapp-button";

export default function Home() {
  return (
    <div className="font-sans">
        <Hero/>
        <TravelHighlights/>
        <DestinationsSection/>
        <TourTypes/>
        <FaqSection/>
        <Partners/>
        <Testimonials/>
        <Cta/>
        <WhatsAppButton />
    </div>
  );
}
