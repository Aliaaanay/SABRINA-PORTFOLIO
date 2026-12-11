import { HeroSection } from '../sections/HeroSection';
import { AboutSection } from '../sections/AboutSection';
import { TechStackSection } from '../sections/TechStackSection';
import { DeveloperConsoleSection } from '../sections/DeveloperConsoleSection';
import { CertificationsSection } from '../sections/CertificationsSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { ErasTimelineSection } from '../sections/ErasTimelineSection';
import { ContactSection } from '../sections/ContactSection';
import { UniverseReveal } from '../components/UniverseReveal';

export const HomePage = () => {
  return (
    <div className="w-full">
      {/* 1. HOME (Immediate paint on initial viewport) */}
      <HeroSection />

      {/* 2. ABOUT */}
      <UniverseReveal>
        <AboutSection />
      </UniverseReveal>

      {/* 3. TECH ARSENAL */}
      <UniverseReveal>
        <TechStackSection />
      </UniverseReveal>

      {/* 4. INTERACTIVE DEVELOPER CONSOLE */}
      <UniverseReveal>
        <DeveloperConsoleSection />
      </UniverseReveal>

      {/* 5. CERTIFICATIONS & LICENSES */}
      <UniverseReveal>
        <CertificationsSection />
      </UniverseReveal>

      {/* 6. PROJECTS */}
      <UniverseReveal>
        <ProjectsSection />
      </UniverseReveal>

      {/* 7. JOURNEY */}
      <UniverseReveal>
        <ErasTimelineSection />
      </UniverseReveal>

      {/* 8. CONTACT */}
      <UniverseReveal>
        <ContactSection />
      </UniverseReveal>
    </div>
  );
};

export default HomePage;
