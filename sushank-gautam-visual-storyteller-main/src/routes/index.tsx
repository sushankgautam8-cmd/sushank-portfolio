import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { GS3Section } from "@/components/GS3Section";
import { ServicesSection } from "@/components/ServicesSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { StarfieldBackground } from "@/components/StarfieldBackground";
import { LoadingScreen } from "@/components/LoadingScreen";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Sushank Gautam — Creative Designer & Visual Storyteller" },
      { name: "description", content: "Portfolio of Sushank Gautam — creative designer, social media handler, photographer, and video editor based in Nepal." },
      { property: "og:title", content: "Sushank Gautam — Creative Designer" },
      { property: "og:description", content: "Design, Photography, Video Editing & Social Media" },
    ],
  }),
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <LoadingScreen />
      <StarfieldBackground />
      <Navbar />
      <HeroSection />
      <GS3Section />
      <ServicesSection />
      <ExperienceSection />
      <AboutSection />
      <SkillsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
