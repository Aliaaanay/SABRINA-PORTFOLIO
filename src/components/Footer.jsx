import { ArrowUp, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="relative z-10 w-full bg-white/85 backdrop-blur-md border-t border-[#FBCFE8] mt-20 pt-16 pb-12 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-12 border-b border-[#EDE8E0]">
          {/* Left Brand & Mission */}
          <div className="max-w-xl">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#1B1526] to-[#3B2D54] flex items-center justify-center text-white shadow-xs">
                <span className="font-serif italic font-semibold text-sm text-[#E9D5FF]">S</span>
              </div>
              <span className="font-serif font-bold text-lg text-[#191424]">
                {personalInfo.name}
              </span>
            </div>
            <p className="text-sm text-[#60576B] leading-relaxed">
              {personalInfo.tagline} {personalInfo.bio}
            </p>
          </div>

          {/* Right Socials & Quick Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-xs font-mono text-[#60576B]">
            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-full border border-[#EDE8E0] hover:text-[#7E42D6] hover:border-[#8B5CF6] transition-colors"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>

            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-full border border-[#EDE8E0] hover:text-[#7E42D6] hover:border-[#8B5CF6] transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href={personalInfo.emailComposeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-full border border-[#EDE8E0] hover:text-[#7E42D6] hover:border-[#8B5CF6] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </a>
          </div>
        </div>

        {/* Bottom Sub-row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#3F3552]">
          <div>
            {personalInfo.copyright}
          </div>

          <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center">
            <a href="#hero" className="hover:text-[#7E42D6] transition-colors">
              LOVER
            </a>
            <a href="#about" className="hover:text-[#7E42D6] transition-colors">
              1989
            </a>
            <a href="#tech" className="hover:text-[#7E42D6] transition-colors">
              MIDNIGHTS
            </a>
            <a href="#projects" className="hover:text-[#7E42D6] transition-colors">
              REPUTATION
            </a>
            <a href="#eras" className="hover:text-[#7E42D6] transition-colors">
              FOLKLORE
            </a>
            <a href="#contact" className="hover:text-[#7E42D6] transition-colors">
              FEARLESS
            </a>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-[#7E42D6] hover:text-[#9333EA] transition-colors group cursor-pointer"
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
