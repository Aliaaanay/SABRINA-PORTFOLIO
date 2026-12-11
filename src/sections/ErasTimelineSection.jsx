import { useState } from 'react';
import {
  Sparkles,
  Layers,
  Compass,
  Code,
  Briefcase,
  GraduationCap,
  CheckCircle2,
  FileText
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { Card } from '../components/Card';
import { EraWatermark } from '../components/EraWatermark';
import { erasTimelineData, personalInfo } from '../data/portfolioData';
import { SabrinaButterfly, SignatureRibbon } from '../components/SabrinaSignatureAssets';

export const ErasTimelineSection = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const getEraIcon = (iconName) => {
    switch (iconName) {
      case 'Briefcase':
        return <Briefcase className="w-4 h-4 text-[#9E5D77]" />;
      case 'GraduationCap':
        return <GraduationCap className="w-4 h-4 text-[#5B4268]" />;
      case 'Sparkles':
        return <Sparkles className="w-4 h-4 text-[#9E5D77]" />;
      case 'Layers':
        return <Layers className="w-4 h-4 text-[#5B4268]" />;
      case 'Compass':
        return <Compass className="w-4 h-4 text-[#9E5D77]" />;
      default:
        return <Code className="w-4 h-4 text-[#5B4268]" />;
    }
  };

  const filteredEras = erasTimelineData.eras.filter((era) => {
    if (activeCategory === 'all') return true;
    return era.category === activeCategory;
  });

  return (
    <section id="eras" className="relative py-12 sm:py-20 scroll-mt-24 overflow-hidden">
      {/* Background Watermark */}
      <EraWatermark era="Folklore" align="right" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <SectionHeader
          number="FOLKLORE"
          label="JOURNEY & CAREER"
          actionText={erasTimelineData.subtitle}
          actionHref="#eras"
        />

        {/* Section Intro Title */}
        <div className="max-w-3xl mx-auto text-center mb-10 relative">
          <div className="inline-flex items-center gap-2 mb-3">
            <SignatureRibbon width={28} color="#C4849C" opacity={0.82} />
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase bg-[#F8E8EE]/90 text-[#5B4268] border border-[#DFC5D4]">
              <Sparkles className="w-3.5 h-3.5 text-[#9E5D77]" />
              FOLKLORE — PENDIDIKAN & PENGALAMAN KERJA
            </span>
            <div className="hidden sm:block pointer-events-none select-none" aria-hidden="true">
              <SabrinaButterfly variant="plum" size={30} opacity={0.86} wingSpeed="0.95s" />
            </div>
          </div>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-[#241630] mb-3">
            {erasTimelineData.title}
          </h2>
          <p className="font-serif italic text-base sm:text-lg text-[#362247] font-medium leading-relaxed mb-6 bg-[#FBF8FA]/85 backdrop-blur-md px-5 py-2.5 rounded-2xl border border-[#DFC5D4] shadow-2xs inline-block">
            {erasTimelineData.intro}
          </p>

          {/* Filter Tabs & Quick CV Button */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {[
              { id: 'all', label: 'Semua Riwayat' },
              { id: 'experience', label: 'Pengalaman Kerja' },
              { id: 'education', label: 'Pendidikan' },
            ].map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-4 py-2 rounded-full font-mono text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#241630] text-white shadow-md'
                      : 'bg-[#FBF8FA]/90 text-[#5A4963] border border-[#E6D4DF] hover:border-[#C4849C] hover:text-[#5B4268]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EFEAF8] text-[#5B4268] border border-[#D4C6EA] hover:bg-[#5B4268] hover:text-white font-mono text-xs font-semibold transition-all shadow-2xs"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Lihat Full CV (PDF)</span>
            </a>
          </div>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Center/Left Timeline Line */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#DFC5D4] via-[#9E5D77] to-[#D4C6EA] -translate-x-1/2"></div>
          <div className="md:hidden absolute left-4 top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#DFC5D4] via-[#9E5D77] to-[#D4C6EA] -translate-x-1/2"></div>

          {/* Timeline Nodes */}
          <div className="space-y-8 sm:space-y-10">
            {filteredEras.map((era, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={`${era.title}-${idx}`}
                  className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Content Card */}
                  <div className="w-full md:w-[calc(50%-2rem)] pl-10 md:pl-0">
                    <Card className="p-6 border-[#E6D4DF] hover:border-[#C4849C]/70 hover:shadow-lg transition-all duration-300 text-left">
                      {/* Period & Category Badge */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase bg-[#F8E8EE] text-[#9E5D77] border border-[#DFC5D4] font-semibold">
                          {era.period}
                        </span>
                        <span
                          className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border font-semibold ${
                            era.category === 'experience'
                              ? 'bg-[#F0FDF4] text-[#16A34A] border-[#BBF7D0]'
                              : 'bg-[#EFEAF8] text-[#5B4268] border-[#D4C6EA]'
                          }`}
                        >
                          {era.eraName}
                        </span>
                      </div>

                      {/* Company / Institution & Role Title */}
                      <div className="text-xs font-mono text-[#9E5D77] mb-1 font-semibold">
                        {era.tagline}
                      </div>

                      <h3 className="font-serif font-bold text-lg sm:text-xl text-[#241630] mb-2.5 leading-snug">
                        {era.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#5A4963] leading-relaxed mb-3.5">
                        {era.description}
                      </p>

                      {/* Detailed Bullet Highlights */}
                      {era.highlights && era.highlights.length > 0 && (
                        <ul className="space-y-1.5 mb-4 bg-[#F8E8EE]/40 p-3.5 rounded-xl border border-[#E6D4DF]">
                          {era.highlights.map((bullet, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start gap-2 text-[11px] sm:text-xs text-[#241630] leading-relaxed"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#9E5D77] shrink-0 mt-0.5" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {era.tags.map((tag, tagIdx) => (
                          <span
                            key={tagIdx}
                            className="px-2 py-0.5 bg-[#FBF8FA] text-[#241630] text-[10px] font-mono rounded border border-[#E6D4DF]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </Card>
                  </div>

                  {/* Center Node Icon */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#FBF8FA] border-2 border-[#C4849C] shadow-md flex items-center justify-center z-10">
                    {getEraIcon(era.icon)}
                  </div>

                  {/* Empty Spacer on other side for desktop symmetry */}
                  <div className="hidden md:block md:w-[calc(50%-2rem)]"></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ErasTimelineSection;
