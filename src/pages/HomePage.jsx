import { HeroSection } from '../sections/HeroSection';
import { AboutSection } from '../sections/AboutSection';
import { TechStackSection } from '../sections/TechStackSection';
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

      {/* 4. CERTIFICATIONS & LICENSES */}
      <CertificationsSection />

      {/* 5. PROJECTS */}
      <ProjectsSection />

      {/* 6. JOURNEY */}
      <ErasTimelineSection />

      {/* 7. CONTACT */}
      <ContactSection />
    </div>
  );
};

export default HomePage;
