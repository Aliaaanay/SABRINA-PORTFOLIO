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
    <footer className="relative z-10 w-full bg-[#FBF8FA]/82 backdrop-blur-xl border-t border-[#DFC5D4] mt-20 pt-16 pb-12 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-12 border-b border-[#E6D4DF]">
          {/* Left Brand & Mission */}
          <div className="max-w-xl">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#241630] to-[#5B4268] flex items-center justify-center text-white shadow-xs">
                <span className="font-serif italic font-semibold text-sm text-[#F2D7E3]">S</span>
              </div>
              <span className="font-serif font-bold text-lg text-[#241630]">
                {personalInfo.name}
              </span>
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
