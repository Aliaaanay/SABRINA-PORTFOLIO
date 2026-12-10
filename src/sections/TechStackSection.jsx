import { useState } from 'react';
import {
  Server,
  Database,
  Cpu,
  Layout,
  Code2,
  Sparkles,
  Wrench,
  Network,
  Terminal,
  ShieldCheck,
  Copy,
  Check,
  CheckCircle2,
  Smartphone
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { Card } from '../components/Card';
import { EraWatermark } from '../components/EraWatermark';
import { techStackData } from '../data/portfolioData';

export const TechStackSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeSnippetId, setActiveSnippetId] = useState(
    techStackData.productionCodeShowcase.snippets[0].id
  );
  const [copiedCode, setCopiedCode] = useState(false);

  const filteredTechs = techStackData.techItems.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.categories.includes(activeFilter);
  });

  const activeSnippet =
    techStackData.productionCodeShowcase.snippets.find(
      (s) => s.id === activeSnippetId
    ) || techStackData.productionCodeShowcase.snippets[0];

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(activeSnippet.code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Ignore clipboard permission errors in restricted contexts
    }
  };

  const getCategoryIcon = (categories) => {
    if (categories.includes('database')) {
      return <Database className="w-4 h-4 text-[#7E42D6]" />;
    }
    if (categories.includes('ai-network')) {
      return categories.includes('tools') || categories.includes('programming') ? (
        <Cpu className="w-4 h-4 text-[#7E42D6]" />
      ) : (
        <Network className="w-4 h-4 text-[#7E42D6]" />
      );
    }
    if (categories.includes('mobile')) {
      return <Smartphone className="w-4 h-4 text-[#7E42D6]" />;
    }
    if (categories.includes('backend')) {
      return <Server className="w-4 h-4 text-[#7E42D6]" />;
    }
    if (categories.includes('frontend')) {
      return <Layout className="w-4 h-4 text-[#7E42D6]" />;
    }
    if (categories.includes('tools')) {
      return <Wrench className="w-4 h-4 text-[#7E42D6]" />;
    }
    return <Code2 className="w-4 h-4 text-[#7E42D6]" />;
  };

  return (
    <section id="tech" className="relative py-12 sm:py-16 scroll-mt-24 overflow-hidden">
      {/* Era Editorial Watermark Background Stamp */}
      <EraWatermark era="Midnights" align="right" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <SectionHeader
          number="MIDNIGHTS"
          label="TECH ARSENAL"
          actionText={techStackData.actionText}
          actionHref="#credentials"
        />

        {/* Section Title & Description */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase bg-[#FAF5FF] text-[#7E42D6] border border-[#DDD6FE] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            {techStackData.subtitle}
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-[#191424] mb-3">
            {techStackData.title}
          </h2>
          <p className="text-sm sm:text-base text-[#241E2B] font-medium leading-relaxed bg-white/85 backdrop-blur-sm px-5 py-2.5 rounded-2xl border border-[#FBCFE8] shadow-2xs inline-block">
            {techStackData.description}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {techStackData.filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            const count =
              tab.id === 'all'
                ? techStackData.techItems.length
                : techStackData.techItems.filter((item) =>
                    item.categories.includes(tab.id)
                  ).length;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded-full font-mono text-xs font-semibold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#191424] text-white shadow-md scale-[1.02]'
                    : 'bg-white text-[#60576B] border border-[#EDE8E0] hover:border-[#D8B4FE] hover:text-[#7E42D6] hover:bg-[#FAF5FF]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isActive
                      ? 'bg-[#8B5CF6] text-white'
                      : 'bg-[#FAF7F2] text-[#8E8597]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tech Stack Interactive Grid (All 22 Technologies) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 mb-12">
          {filteredTechs.map((tech) => (
            <div
              key={tech.name}
              className="group bg-white rounded-2xl p-4 border border-[#EDE8E0] shadow-xs hover:border-[#8B5CF6]/60 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#FAF5FF] border border-[#E9D5FF] flex items-center justify-center group-hover:bg-[#F3E8FF] transition-colors">
                    {getCategoryIcon(tech.categories)}
                  </div>
                  <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FAF7F2] text-[#7E42D6] border border-[#EDE8E0] truncate max-w-[110px]">
                    {tech.categories[0]}
                  </span>
                </div>
                <h3 className="font-serif font-bold text-sm sm:text-base text-[#191424] mb-1 group-hover:text-[#7E42D6] transition-colors">
                  {tech.name}
                </h3>
                <div className="text-[10px] font-mono text-[#7E42D6] font-medium mb-1.5">
                  {tech.tag}
                </div>
              </div>
              <p className="text-[11px] text-[#60576B] leading-snug line-clamp-2">
                {tech.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Implementasi Logika Kode Produksi Nyata (Clean Architecture) */}
        <Card className="p-0 overflow-hidden border-[#2F2642] bg-[#161121] text-white shadow-xl shadow-[#161121]/10 mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Info & Architecture Pillars */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#2F2642] bg-gradient-to-br from-[#1B152A] to-[#140F20]">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase bg-[#8B5CF6]/20 text-[#D8B4FE] border border-[#A855F7]/30 mb-4">
                  <Terminal className="w-3.5 h-3.5 text-[#C084FC]" />
                  <span>{techStackData.productionCodeShowcase.heading}</span>
                </div>

                <h3 className="font-serif font-bold text-2xl sm:text-3xl text-white mb-3 leading-snug">
                  {techStackData.productionCodeShowcase.subheading}
                </h3>

                <p className="text-xs sm:text-sm text-[#C4B5FD]/85 leading-relaxed mb-6">
                  {techStackData.productionCodeShowcase.description}
                </p>

                {/* Active Snippet Security & Best Practice Highlights */}
                <div className="space-y-2.5 mb-6">
                  <div className="text-[10px] font-mono uppercase text-[#9E94B2] tracking-wider">
                    Applied Principles
                  </div>
                  {activeSnippet.highlights.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-xs text-[#E9D5FF] bg-[#221A34]/70 px-3 py-2 rounded-xl border border-[#32264D]"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Language Switch Tabs */}
              <div className="pt-4 border-t border-[#2F2642]">
                <div className="text-[10px] font-mono uppercase text-[#9E94B2] mb-2">
                  Pilih Modul Produksi:
                </div>
                <div className="flex flex-wrap gap-2">
                  {techStackData.productionCodeShowcase.snippets.map((snippet) => {
                    const active = snippet.id === activeSnippetId;
                    return (
                      <button
                        key={snippet.id}
                        onClick={() => setActiveSnippetId(snippet.id)}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-mono transition-all cursor-pointer ${
                          active
                            ? 'bg-[#8B5CF6] text-white shadow-sm'
                            : 'bg-[#231B36] text-[#C4B5FD] hover:bg-[#2E2447] border border-[#3A2E57]'
                        }`}
                      >
                        {snippet.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Interactive Code Editor Window */}
            <div className="lg:col-span-7 flex flex-col bg-[#0F0B17]">
              {/* Window Top Chrome */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#151021] border-b border-[#271F3A]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]"></span>
                  <span className="ml-2 text-[11px] font-mono text-[#D8B4FE]">
                    {activeSnippet.label}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-mono bg-[#10B981]/15 text-[#34D399] border border-[#10B981]/30">
                    {activeSnippet.badge}
                  </span>
                  <button
                    onClick={handleCopySnippet}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#231B36] hover:bg-[#31264A] text-[10px] font-mono text-[#E9D5FF] border border-[#3B2E59] transition-colors cursor-pointer"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="w-3 h-3 text-[#34D399]" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Code Content */}
              <div className="p-4 sm:p-6 overflow-x-auto flex-1">
                <pre className="text-[11px] sm:text-xs font-mono leading-relaxed text-[#E2DCEE]">
                  <code>{activeSnippet.code}</code>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* CV Competencies & Soft Skills Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Hard Skills Groups */}
          <Card className="lg:col-span-8 p-6 border-[#EDE8E0]">
            <div className="text-[11px] font-mono uppercase text-[#7E42D6] font-semibold tracking-wider mb-3">
              KOMPETENSI INTI (HARD SKILLS)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {techStackData.cvCompetencies.hardSkills.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#FAF7F2] p-3.5 rounded-xl border border-[#EDE8E0]"
                >
                  <div className="text-xs font-bold text-[#191424] mb-1">
                    {item.category}
                  </div>
                  <p className="text-[11px] text-[#60576B] leading-relaxed">
                    {item.items}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          {/* Soft Skills & Languages */}
          <Card className="lg:col-span-4 p-6 border-[#EDE8E0] flex flex-col justify-between">
            <div className="mb-4">
              <div className="text-[11px] font-mono uppercase text-[#7E42D6] font-semibold tracking-wider mb-3">
                SOFT SKILLS & KARAKTER KERJA
              </div>
              <div className="flex flex-wrap gap-1.5">
                {techStackData.cvCompetencies.softSkills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono bg-[#FAF5FF] text-[#4B2E83] border border-[#E9D5FF]"
                  >
                    <CheckCircle2 className="w-3 h-3 text-[#8B5CF6]" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#EDE8E0]">
              <div className="text-[10px] font-mono uppercase text-[#8E8597] tracking-wider mb-2">
                Kemampuan Bahasa
              </div>
              <div className="space-y-1.5">
                {techStackData.cvCompetencies.languages.map((lang, idx) => (
                  <div key={idx} className="text-xs text-[#241E2B] font-medium flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]"></span>
                    <span>{lang}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
