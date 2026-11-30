import { Sparkles, Layers, Compass, Code } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { Card } from '../components/Card';
import { erasTimelineData } from '../data/portfolioData';

export const ErasTimelineSection = () => {
  const getEraIcon = (iconName) => {
    switch (iconName) {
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
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase bg-[#FAF5FF] text-[#7E42D6] border border-[#DDD6FE] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            FOLKLORE — THE ERAS OF CODE
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-[#191424] mb-3">
            {erasTimelineData.title}
          </h2>
          <p className="font-serif italic text-base sm:text-lg text-[#60576B] leading-relaxed">
            {erasTimelineData.intro}
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Center/Left Timeline Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#E9D5FF] via-[#8B5CF6] to-[#E9D5FF] -translate-x-1/2"></div>

          {/* Timeline Nodes */}
          <div className="space-y-8 sm:space-y-12">
            {erasTimelineData.eras.map((era, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className={`relative flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8 ${
                    isEven ? 'sm:flex-row' : 'sm:flex-row-reverse'
                  }`}
                >
                  {/* Content Card */}
                  <div
                    className={`w-full sm:w-[calc(50%-2rem)] pl-10 sm:pl-0 ${
                      isEven ? 'sm:text-right' : 'sm:text-left'
                    }`}
                  >
                    <Card className="p-6 border-[#EDE8E0] hover:border-[#D8B4FE] transition-all duration-300">
                      {/* Period Badge */}
                      <div
                        className={`flex items-center gap-2 mb-2 ${
                          isEven ? 'sm:justify-end' : 'sm:justify-start'
                        }`}
                      >
                        <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase bg-[#FAF5FF] text-[#7E42D6] border border-[#E9D5FF] font-semibold">
                          {era.period}
                        </span>
                        <span className="text-[11px] font-mono text-[#8E8597]">
                          {era.eraName}
                        </span>
                      </div>

                      {/* Tagline & Title */}
                      <div className="text-xs font-serif italic text-[#7E42D6] mb-1 font-medium">
                        {era.tagline}
                      </div>

                      <h3 className="font-serif font-bold text-lg sm:text-xl text-[#191424] mb-2.5">
                        {era.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#60576B] leading-relaxed mb-4">
                        {era.description}
                      </p>

                      {/* Tags */}
                      <div
                        className={`flex flex-wrap gap-1.5 ${
                          isEven ? 'sm:justify-end' : 'sm:justify-start'
                        }`}
                      >
                        {era.tags.map((tag, tagIdx) => (
                          <span
                            key={tagIdx}
                            className="px-2 py-0.5 bg-[#FAF7F2] text-[#241E2B] text-[10px] font-mono rounded border border-[#EDE8E0]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </Card>
                  </div>

                  {/* Center Node Icon */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-[#8B5CF6] shadow-md flex items-center justify-center z-10">
                    {getEraIcon(era.icon)}
                  </div>

                  {/* Empty Spacer on other side for desktop symmetry */}
                  <div className="hidden sm:block sm:w-[calc(50%-2rem)]"></div>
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
