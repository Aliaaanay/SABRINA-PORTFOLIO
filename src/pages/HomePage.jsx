import { HeroSection } from '../sections/HeroSection';
import { AboutSection } from '../sections/AboutSection';
import { TechStackSection } from '../sections/TechStackSection';
import { DeveloperConsoleSection } from '../sections/DeveloperConsoleSection';
import { CertificationsSection } from '../sections/CertificationsSection';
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

      {/* 4. INTERACTIVE DEVELOPER CONSOLE */}
      <DeveloperConsoleSection />

      {/* 5. CERTIFICATIONS & LICENSES */}
      <CertificationsSection />

      {/* 6. PROJECTS */}
      <ProjectsSection />

      {/* 7. JOURNEY */}
      <ErasTimelineSection />

      {/* 8. CONTACT */}
      <ContactSection />
    </div>
  );
};

export default HomePage;
