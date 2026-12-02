import Hero from "@/components/sections/Hero";
import Comparison from "@/components/sections/Comparison";
import Features from "@/components/sections/Features";
import Relationships from "@/components/sections/Relationships";
import HowItWorks from "@/components/sections/HowItWorks";
import Business from "@/components/sections/Business";
import Privacy from "@/components/sections/Privacy";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";
import { usePageMeta } from "@/hooks/use-page-meta";

const Index = () => {
  usePageMeta({
    title: "Maaleek | La carte de visite digitale",
    description:
      "Créez votre carte de visite digitale, échangez-la d'un scan de QR code et entretenez votre réseau professionnel : relances, rappels et anniversaires au même endroit.",
    path: "/",
  });

  return (
    <>
      <Hero />
      <Comparison />
      <Features />
      <Relationships />
      <HowItWorks />
      <Business />
      <Privacy />
      <Faq />
      <FinalCta />
    </>
  );
};

export default Index;
