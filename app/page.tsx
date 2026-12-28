import {
  AboutSection,
  ContactSection,
  HeroSection,
  ProjectsSection,
  ServicesSection,
  SiteFooter,
  StrengthsSection,
} from "@/components/homepage-sections";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <StrengthsSection />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
