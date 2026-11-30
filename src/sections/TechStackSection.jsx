import { useState } from 'react';
import { Server, Database, Cpu, Layout, Smartphone, Gauge, GitBranch, Code, Sparkles } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { Card } from '../components/Card';
import { techStackData } from '../data/portfolioData';

export const TechStackSection = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const getPillarIcon = (iconName) => {
    switch (iconName) {
      case 'Layout':
        return <Layout className="w-5 h-5 text-[#8B5CF6]" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-[#8B5CF6]" />;
      case 'Smartphone':
        return <Smartphone className="w-5 h-5 text-[#8B5CF6]" />;
      case 'Server':
        return <Server className="w-5 h-5 text-[#8B5CF6]" />;
      default:
        return <Code className="w-5 h-5 text-[#8B5CF6]" />;
    }
  };

  const getSkillIcon = (iconName) => {
    switch (iconName) {
      case 'React':
        return <Layout className="w-4 h-4 text-[#8B5CF6]" />;
      case 'Code':
        return <Code className="w-4 h-4 text-[#8B5CF6]" />;
      case 'Smartphone':
        return <Smartphone className="w-4 h-4 text-[#8B5CF6]" />;
      case 'Gauge':
        return <Gauge className="w-4 h-4 text-[#8B5CF6]" />;
      case 'Database':
        return <Database className="w-4 h-4 text-[#8B5CF6]" />;
      case 'GitBranch':
        return <GitBranch className="w-4 h-4 text-[#8B5CF6]" />;
      default:
        return <Sparkles className="w-4 h-4 text-[#8B5CF6]" />;
    }
  };

  return (
    <section id="tech" className="relative py-12 sm:py-16 scroll-mt-24 overflow-hidden">
      {/* Era Editorial Watermark Background Stamp */}
      <div className="absolute right-[-3%] top-[10%] watermark-era text-[110px] sm:text-[180px] lg:text-[230px] select-none pointer-events-none -z-10">
        MIDNIGHTS
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          number="MIDNIGHTS"
          label="TECH ARSENAL"
          actionText={techStackData.actionText}
          actionHref="#projects"
        />

        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase bg-[#FAF5FF] text-[#7E42D6] border border-[#DDD6FE] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            {techStackData.subtitle}
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#191424]">
            {techStackData.title}
          </h2>
        </div>

        {/* Core Percentage Skills Grid (From user's tentang.html) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-10">
          {techStackData.skillsPercentage.map((skill, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-4 border border-[#EDE8E0] shadow-xs hover:border-[#D8B4FE] hover:shadow-md transition-all duration-200 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 rounded-xl bg-[#FAF5FF] border border-[#E9D5FF]">
                  {getSkillIcon(skill.icon)}
                </div>
                <span className="font-mono text-xs font-bold text-[#8B5CF6]">
                  {skill.level}%
                </span>
              </div>
              <div>
                <h4 className="font-medium text-xs text-[#191424] mb-2 truncate">
                  {skill.name}
                </h4>
                <div className="w-full bg-[#FAF5FF] h-1.5 rounded-full overflow-hidden border border-[#E9D5FF]/60">
                  <div
                    className="bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] h-full rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 4 Pillars of Tech Stack */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {techStackData.categories.map((category) => (
            <Card
              key={category.id}
              className={`flex flex-col justify-between p-6 transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'border-[#8B5CF6] shadow-lg shadow-[#B58CFF]/10'
                  : ''
              }`}
              onClick={() =>
                setSelectedCategory(
                  selectedCategory === category.id ? null : category.id
                )
              }
            >
              <div>
                {/* Icon header */}
                <div className="w-11 h-11 rounded-2xl bg-[#FAF5FF] border border-[#E9D5FF] flex items-center justify-center mb-5 shadow-xs">
                  {getPillarIcon(category.icon)}
                </div>

                {/* Title */}
                <h3 className="font-serif font-bold text-xl text-[#191424] mb-2">
                  {category.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#60576B] leading-relaxed mb-6">
                  {category.description}
                </p>
              </div>

              {/* Badges list */}
              <div className="pt-4 border-t border-[#EDE8E0]">
                <div className="text-[10px] font-mono uppercase text-[#8E8597] tracking-wider mb-2.5">
                  Core Toolchains
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 bg-[#FAF7F2] hover:bg-[#F5F0FF] hover:border-[#D8B4FE] text-[#241E2B] hover:text-[#7E42D6] text-[11px] font-mono rounded-md border border-[#EDE8E0] transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
