import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Terminal } from 'lucide-react';
import { personalInfo, universeIdentity } from '../data/portfolioData';
import { DeveloperConsoleModal } from './DeveloperConsole';
import { SabrinaMonogram } from './SabrinaSignatureAssets';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [consoleOpen, setConsoleOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track sections
      const sections = ['hero', 'about', 'tech', 'projects', 'eras', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { era: 'LOVER', label: 'HOME', href: '#hero', id: 'hero' },
    { era: '1989', label: 'ABOUT', href: '#about', id: 'about' },
    { era: 'MIDNIGHTS', label: 'TECH ARSENAL', href: '#tech', id: 'tech' },
    { era: 'REPUTATION', label: 'PROJECTS', href: '#projects', id: 'projects' },
    { era: 'FOLKLORE', label: 'JOURNEY', href: '#eras', id: 'eras' },
    { era: 'FEARLESS', label: 'CONTACT', href: '#contact', id: 'contact' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 lg:px-8 py-3 transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto rounded-full transition-all duration-300 px-4 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between border ${
          isScrolled
            ? 'bg-[#FBF8FA]/92 backdrop-blur-xl border-[#E6D4DF] shadow-md shadow-[#241630]/[0.05]'
            : 'bg-[#FBF8FA]/80 backdrop-blur-xl border-[#E6D4DF]/80 shadow-xs'
        }`}
      >
        {/* Brand / Logo */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 group shrink-0"
          title={universeIdentity.brandName}
        >
          <SabrinaMonogram size="sm" />
          <div className="flex flex-col leading-none">
            <span className="font-serif font-bold text-base sm:text-lg tracking-tight text-[#241630] group-hover:text-[#9E5D77] transition-colors">
              {personalInfo.shortName}
              <span className="text-[#C4849C]">.</span>
            </span>
            <span className="hidden sm:inline-block font-mono text-[8.5px] uppercase tracking-[0.22em] text-[#9E5D77]/80 mt-0.5">
              Secret Universe ✦
            </span>
          </div>
        </a>

        {/* Desktop Nav Links with Taylor Swift Eras */}
        <nav className="hidden xl:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`px-3 py-1.5 rounded-full text-xs transition-all duration-200 flex items-center gap-1.5 ${
                  isActive
                    ? 'text-[#5B4268] bg-[#F8E8EE]/90 font-semibold border border-[#DFC5D4]'
                    : 'text-[#5A4963] hover:text-[#241630] hover:bg-[#EFEAF8]/55 font-medium'
                }`}
              >
                <span className="font-serif italic text-[11px] text-[#9E5D77] opacity-85">
                  {link.era}
                </span>
                <span className="text-[9px] text-[#B8A5BD]">·</span>
                <span className="font-mono text-[10px] tracking-wider uppercase">
                  {link.label}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Compact Desktop Navigation for Medium Screens (lg to xl) */}
        <nav className="hidden lg:flex xl:hidden items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`px-2.5 py-1 rounded-full text-xs transition-all duration-200 font-mono tracking-wide ${
                  isActive
                    ? 'text-[#5B4268] bg-[#F8E8EE]/90 font-semibold'
                    : 'text-[#5A4963] hover:text-[#241630]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Action Buttons & Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setConsoleOpen(true)}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#241630] text-[#F2D7E3] hover:bg-[#362247] border border-[#5B4268]/70 text-[11px] font-mono font-semibold shadow-xs transition-all cursor-pointer"
            title="Buka Developer Console"
          >
            <Terminal className="w-3.5 h-3.5 text-[#C4849C]" />
            <span>Console</span>
          </button>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full bg-[#241630] text-[#FBF8FA] hover:bg-[#5B4268] hover:text-white text-xs font-medium tracking-wide shadow-sm hover:shadow transition-all duration-200 group"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#DFC5D4]" />
          </a>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full text-[#241630] hover:bg-[#EFEAF8]/60 transition-colors focus:outline-hidden"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 max-w-7xl mx-auto bg-[#FBF8FA]/95 backdrop-blur-xl rounded-2xl border border-[#E6D4DF] p-4 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-[#EADBE3]">
            <span className="text-xs font-mono uppercase text-[#5B4268] font-semibold">
              {personalInfo.badgeRole}
            </span>
            <span className="text-xs font-mono text-[#10B981] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] inline-block animate-pulse"></span>
              Available
            </span>
          </div>

          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm text-[#241630] hover:bg-[#F8E8EE]/80 hover:text-[#5B4268] font-medium transition-colors flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <span className="font-serif italic text-xs text-[#9E5D77]">{link.era}</span>
                  <span className="text-xs text-[#A490AC]">•</span>
                  <span>{link.label}</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#86728E]" />
              </a>
            ))}
          </nav>

          <div className="mt-4 pt-3 border-t border-[#EADBE3] flex items-center justify-between text-xs text-[#5A4963]">
            <span>{personalInfo.location}</span>
            <a
              href={`mailto:${personalInfo.email}`}
              className="font-mono text-[#9E5D77] hover:underline"
            >
              {personalInfo.email}
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setConsoleOpen(true);
            }}
            className="mt-3 w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#241630] text-[#F2D7E3] border border-[#5B4268]/70 text-xs font-mono font-semibold cursor-pointer"
          >
            <Terminal className="w-3.5 h-3.5 text-[#C4849C]" />
            <span>Buka Developer Console (&gt;_)</span>
          </button>
        </div>
      )}
    </header>

    <DeveloperConsoleModal isOpen={consoleOpen} onClose={() => setConsoleOpen(false)} />
    </>
  );
};

export default Navbar;
