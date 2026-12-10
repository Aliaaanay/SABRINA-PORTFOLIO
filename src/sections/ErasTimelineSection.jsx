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
import { erasTimelineData, personalInfo } from '../data/portfolioData';

export const ErasTimelineSection = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const getEraIcon = (iconName) => {
    switch (iconName) {
      case 'Briefcase':
        return <Briefcase className="w-4 h-4 text-[#8B5CF6]" />;
      case 'GraduationCap':
        return <GraduationCap className="w-4 h-4 text-[#8B5CF6]" />;
      case 'Sparkles':
        return <Sparkles className="w-4 h-4 text-[#8B5CF6]" />;
      case 'Layers':
        return <Layers className="w-4 h-4 text-[#8B5CF6]" />;
      case 'Compass':
        return <Compass className="w-4 h-4 text-[#8B5CF6]" />;
      default:
        return <Code className="w-4 h-4 text-[#8B5CF6]" />;
    }
  };

  const filteredEras = erasTimelineData.eras.filter((era) => {
    if (activeCategory === 'all') return true;
    return era.category === activeCategory;
  });

  return (
    <section id="eras" className="relative py-12 sm:py-20 scroll-mt-24 overflow-hidden">
      {/* Background Watermark */}
      <div className="absolute right-[-2%] top-[8%] watermark-era text-[110px] sm:text-[180px] lg:text-[230px] select-none pointer-events-none -z-10">
        FOLKLORE
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <SectionHeader
          number="FOLKLORE"
          label="JOURNEY & CAREER"
          actionText={erasTimelineData.subtitle}
          actionHref="#eras"
        />

        {/* Section Intro Title */}
        <div className="max-w-3xl mx-auto text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase bg-[#FAF5FF] text-[#7E42D6] border border-[#DDD6FE] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            FOLKLORE — PENDIDIKAN & PENGALAMAN KERJA
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-[#191424] mb-3">
            {erasTimelineData.title}
          </h2>
          <p className="font-serif italic text-base sm:text-lg text-[#241E2B] font-medium leading-relaxed mb-6 bg-white/75 backdrop-blur-sm px-5 py-2.5 rounded-2xl border border-white/80 shadow-2xs inline-block">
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
                      ? 'bg-[#191424] text-white shadow-md'
                      : 'bg-white text-[#60576B] border border-[#EDE8E0] hover:border-[#D8B4FE] hover:text-[#7E42D6]'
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
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF5FF] text-[#7E42D6] border border-[#DDD6FE] hover:bg-[#8B5CF6] hover:text-white font-mono text-xs font-semibold transition-all shadow-2xs"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Lihat Full CV (PDF)</span>
            </a>
          </div>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Center/Left Timeline Line */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#E9D5FF] via-[#8B5CF6] to-[#E9D5FF] -translate-x-1/2"></div>
          <div className="md:hidden absolute left-4 top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#E9D5FF] via-[#8B5CF6] to-[#E9D5FF] -translate-x-1/2"></div>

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
                    <Card className="p-6 border-[#EDE8E0] hover:border-[#8B5CF6]/60 hover:shadow-lg transition-all duration-300 text-left">
                      {/* Period & Category Badge */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase bg-[#FAF5FF] text-[#7E42D6] border border-[#E9D5FF] font-semibold">
                          {era.period}
                        </span>
                        <span
                          className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border font-semibold ${
                            era.category === 'experience'
                              ? 'bg-[#F0FDF4] text-[#16A34A] border-[#BBF7D0]'
                              : 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]'
                          }`}
                        >
                          {era.eraName}
                        </span>
                      </div>

                      {/* Company / Institution & Role Title */}
                      <div className="text-xs font-mono text-[#7E42D6] mb-1 font-semibold">
                        {era.tagline}
                      </div>

                      <h3 className="font-serif font-bold text-lg sm:text-xl text-[#191424] mb-2.5 leading-snug">
                        {era.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#60576B] leading-relaxed mb-3.5">
                        {era.description}
                      </p>

                      {/* Detailed Bullet Highlights */}
                      {era.highlights && era.highlights.length > 0 && (
                        <ul className="space-y-1.5 mb-4 bg-[#FAF7F2] p-3.5 rounded-xl border border-[#EDE8E0]">
                          {era.highlights.map((bullet, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start gap-2 text-[11px] sm:text-xs text-[#241E2B] leading-relaxed"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0 mt-0.5" />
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
                            className="px-2 py-0.5 bg-white text-[#241E2B] text-[10px] font-mono rounded border border-[#EDE8E0]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </Card>
                  </div>

                  {/* Center Node Icon */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-[#8B5CF6] shadow-md flex items-center justify-center z-10">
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
