import { ArrowUp, Mail } from 'lucide-react';
import { personalInfo, universeIdentity } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import {
  SabrinaMonogram,
  SabrinaButterfly,
  SecretConstellation,
  SignatureRibbon,
} from './SabrinaSignatureAssets';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="relative z-10 w-full bg-[#FBF8FA]/84 backdrop-blur-xl border-t border-[#DFC5D4] mt-20 pt-16 pb-12 px-4 sm:px-8 overflow-hidden">
      {/* Subtle Signature Constellation Closure Backdrop */}
      <div
        className="hidden md:block absolute top-6 right-8 pointer-events-none select-none z-0"
        aria-hidden="true"
      >
        <SecretConstellation width={210} opacity={0.44} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-12 border-b border-[#E6D4DF]">
          {/* Left Brand & Secret Universe Identity Seal */}
          <div className="max-w-2xl">
            <div className="flex items-center gap-3.5 mb-3">
              <SabrinaMonogram size="lg" />
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#9E5D77] font-semibold">
                    {universeIdentity.brandName}
                  </span>
                  <SabrinaButterfly variant="rose" size={26} opacity={0.9} wingSpeed="0.95s" />
                </div>
                <span className="font-serif font-bold text-lg sm:text-xl text-[#241630]">
                  {personalInfo.name}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <SignatureRibbon width={34} color="#C4849C" opacity={0.8} />
              <p className="font-serif italic text-sm sm:text-base text-[#5B4268] font-semibold">
                &ldquo;{universeIdentity.tagline}&rdquo;
              </p>
            </div>
            <p className="text-sm text-[#5A4963] leading-relaxed">
              {personalInfo.tagline} {personalInfo.bio}
            </p>
          </div>

          {/* Right Socials & Quick Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-xs font-mono text-[#5A4963]">
            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#FBF8FA] px-3.5 py-2 rounded-full border border-[#E6D4DF] hover:text-[#9E5D77] hover:border-[#C4849C] transition-colors"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>

            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#FBF8FA] px-3.5 py-2 rounded-full border border-[#E6D4DF] hover:text-[#9E5D77] hover:border-[#C4849C] transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href={personalInfo.emailComposeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#FBF8FA] px-3.5 py-2 rounded-full border border-[#E6D4DF] hover:text-[#9E5D77] hover:border-[#C4849C] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </a>
          </div>
        </div>

        {/* Bottom Sub-row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#5B4268]">
          <div>
            {personalInfo.copyright}
          </div>

          <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center">
            <a href="#hero" className="hover:text-[#9E5D77] transition-colors">
              LOVER
            </a>
            <a href="#about" className="hover:text-[#9E5D77] transition-colors">
              1989
            </a>
            <a href="#tech" className="hover:text-[#9E5D77] transition-colors">
              MIDNIGHTS
            </a>
            <a href="#projects" className="hover:text-[#9E5D77] transition-colors">
              REPUTATION
            </a>
            <a href="#eras" className="hover:text-[#9E5D77] transition-colors">
              FOLKLORE
            </a>
            <a href="#contact" className="hover:text-[#9E5D77] transition-colors">
              FEARLESS
            </a>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-[#9E5D77] hover:text-[#5B4268] transition-colors group cursor-pointer"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
