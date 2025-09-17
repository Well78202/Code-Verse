import { Box } from "@chakra-ui/react";
import Hero from "../components/Hero";
import CardsSection from "../components/CardsSection";
import StatsSection from "../components/StatsSection";
import AboutMe from "../components/AboutMe";
import SkillsSection from "../components/SkillsSection";
import ExperienceSection from "../components/ExperienceSection";
import ProjectsSection from "../components/ProjectsSection";
import ContactSection from "../components/ContactSection";
// import BackToTop from "../components/BackToTop"; // اختياري

export default function Home() {
  return (
    <Box as="main" bg="#0B0C2A">
      {/* لازم يكون لـ Hero id="hero" */}
      <Hero />

      {/* مميزات/قيم */}
      <CardsSection />

      {/* أرقام وإنجازات */}
      <StatsSection />

      {/* عنّي */}
      {/* تأكد يكون فيه id="about" */}
      <AboutMe />

      {/* مهارات وأدوات */}
      {/* تأكد يكون فيه id="skills" */}
      <SkillsSection />

      {/* الخبرات */}
      {/* id="experience" داخل الكمبوننت */}
      <ExperienceSection />

      {/* لازم id="projects" */}
      <ProjectsSection />

      {/* لازم id="contact" */}
      <ContactSection />

      {/* زر الرجوع للأعلى (اختياري) */}
      {/* <BackToTop /> */}
    </Box>
  );
}
