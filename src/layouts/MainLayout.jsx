import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { BackToTop } from '../components/BackToTop';

export const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-canvas-pattern text-[#241E2B] font-sans selection:bg-[#B58CFF]/30 selection:text-[#191424] relative overflow-x-hidden">
      
      {/* ATMOSPHERIC DYNAMIC AURAS & GLOW MESH LAYER (Rich Non-Plain Background) */}
      <div className="bg-mesh-aurora">
        {/* Top-Right Hero / Lover Glow Orb (Lavender & Rose Quartz) */}
        <div className="absolute -top-24 -right-24 w-[600px] h-[600px] bg-gradient-to-br from-[#B58CFF]/20 via-[#E9D5FF]/25 to-[#FFD6E8]/20 rounded-full blur-[140px] animate-pulse duration-1000"></div>

        {/* Top-Left Accent Glow */}
        <div className="absolute top-72 -left-32 w-[500px] h-[500px] bg-gradient-to-tr from-[#DDD6FE]/25 via-[#FCE7F3]/20 to-transparent rounded-full blur-[130px]"></div>

        {/* Mid-Page 1989 / Midnights Atmospheric Glow (Sky Blue & Deep Indigo) */}
        <div className="absolute top-[35%] right-[-10%] w-[650px] h-[650px] bg-gradient-to-bl from-[#38BDF8]/15 via-[#818CF8]/18 to-[#DDD6FE]/15 rounded-full blur-[150px]"></div>

        {/* Mid-Page Left Reputation Mist (Violet Slate) */}
        <div className="absolute top-[55%] -left-32 w-[550px] h-[550px] bg-gradient-to-tr from-[#A855F7]/15 via-[#C084FC]/12 to-[#E0E7FF]/15 rounded-full blur-[140px]"></div>

        {/* Lower Page Folklore & Fearless Glow (Champagne Warm Amber & Sunset Rose) */}
        <div className="absolute top-[75%] -right-20 w-[600px] h-[600px] bg-gradient-to-tl from-[#FDE68A]/18 via-[#FBCFE8]/20 to-[#DDD6FE]/15 rounded-full blur-[150px]"></div>

        {/* Bottom Footer Ambient Glow */}
        <div className="absolute bottom-0 left-1/3 w-[700px] h-[400px] bg-gradient-to-t from-[#E9D5FF]/25 via-[#FCE7F3]/15 to-transparent rounded-full blur-[130px]"></div>

        {/* Floating Constellation Stars Scattered Across Canvas */}
        <span className="absolute top-28 left-[15%] text-xs text-[#B58CFF]/60 animate-twinkle" style={{ animationDelay: '0s' }}>✦</span>
        <span className="absolute top-48 right-[20%] text-sm text-[#F472B6]/50 animate-twinkle" style={{ animationDelay: '1.2s' }}>✧</span>
        <span className="absolute top-[28%] left-[8%] text-xs text-[#818CF8]/60 animate-twinkle" style={{ animationDelay: '2.5s' }}>✦</span>
        <span className="absolute top-[42%] right-[12%] text-base text-[#C084FC]/50 animate-twinkle" style={{ animationDelay: '0.8s' }}>✧</span>
        <span className="absolute top-[60%] left-[18%] text-sm text-[#38BDF8]/50 animate-twinkle" style={{ animationDelay: '1.8s' }}>✦</span>
        <span className="absolute top-[78%] right-[15%] text-xs text-[#F59E0B]/60 animate-twinkle" style={{ animationDelay: '2.2s' }}>✧</span>
        <span className="absolute top-[90%] left-[25%] text-sm text-[#B58CFF]/50 animate-twinkle" style={{ animationDelay: '1.5s' }}>✦</span>
      </div>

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
