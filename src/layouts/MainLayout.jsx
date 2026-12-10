import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { BackToTop } from '../components/BackToTop';
import { ErasFixedOverlay, ErasScrollBackdrop } from '../components/ErasAtmosphere';

export const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-canvas-pattern text-[#241E2B] font-sans selection:bg-[#B58CFF]/30 selection:text-[#191424] relative overflow-x-hidden">
      {/* Full-Document Scroll Watercolor Ribbons & Era Butterflies */}
      <ErasScrollBackdrop />

      {/* Fixed Viewport Atmospheric Sparks & Live Flying Butterflies */}
      <ErasFixedOverlay />

      {/* Main Content Elements */}
      <Navbar />
      <main className="flex-1 relative z-10">
        {children}
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default MainLayout;
