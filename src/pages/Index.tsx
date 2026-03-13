import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ServicesSection from "@/components/ServicesSection";
import FounderSection from "@/components/FounderSection";
import ContactSection from "@/components/ContactSection";
import FooterSection from "@/components/FooterSection";
import TechStackSlider from "@/components/TechStackSlider";
import ScrollToTop from "@/components/ScrollToTop";
import ExperienceSection from "@/components/ExperienceSection";
import PageTransition from "@/components/PageTransition";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden">
      <PageTransition />
      <div className="absolute inset-0 bg-grid pointer-events-none z-0" />
      <div className="relative z-10">
        <Header />
        <HeroSection />
        <TechStackSlider />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <ServicesSection />
        <FounderSection />
        <ContactSection />
        <FooterSection />
        <ScrollToTop />
      </div>
    </div>
  );
};

export default Index;
