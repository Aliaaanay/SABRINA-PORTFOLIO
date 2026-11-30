import { HeroSection } from '../sections/HeroSection';
import { AboutSection } from '../sections/AboutSection';
import { TechStackSection } from '../sections/TechStackSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { ErasTimelineSection } from '../sections/ErasTimelineSection';
import { ContactSection } from '../sections/ContactSection';

export const HomePage = () => {
  return (
    <div className="w-full">
      {/* 1. HOME */}
      <HeroSection />

      {/* 2. ABOUT */}
      <AboutSection />

      {/* 3. TECH ARSENAL */}
      <TechStackSection />

      {/* 4. PROJECTS */}
      <ProjectsSection />

      {/* 5. JOURNEY */}
      <ErasTimelineSection />

      {/* 6. CONTACT */}
      <ContactSection />
    </div>
  );
};

export default HomePage;
