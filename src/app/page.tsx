import { Hero } from "@/components/sections/Hero";
import { SocialProof } from "@/components/sections/SocialProof";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Testimonials } from "@/components/sections/Testimonials";
import { TechStack } from "@/components/sections/TechStack";
import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { CTABanner } from "@/components/sections/CTABanner";

export default function HomePage() {
  // Sections in the exact order specified in the brief / blueprint PHASE 6.
  return (
    <>
      <Hero />
      <SocialProof />
      <FeaturedProjects />
      <ServicesGrid />
      <Testimonials />
      <TechStack />
      <AboutTeaser />
      <CTABanner />
    </>
  );
}
