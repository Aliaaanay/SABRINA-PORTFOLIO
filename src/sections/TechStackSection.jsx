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
import {
  SabrinaButterfly,
  SecretConstellation,
} from '../components/SabrinaSignatureAssets';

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
      return <Database className="w-4 h-4 text-[#5B4268]" />;
    }
    if (categories.includes('ai-network')) {
      return categories.includes('tools') || categories.includes('programming') ? (
        <Cpu className="w-4 h-4 text-[#9E5D77]" />
      ) : (
        <Network className="w-4 h-4 text-[#5B4268]" />
      );
    }
    if (categories.includes('mobile')) {
      return <Smartphone className="w-4 h-4 text-[#9E5D77]" />;
    }
    if (categories.includes('backend')) {
      return <Server className="w-4 h-4 text-[#5B4268]" />;
    }
    if (categories.includes('frontend')) {
      return <Layout className="w-4 h-4 text-[#9E5D77]" />;
    }
    if (categories.includes('tools')) {
      return <Wrench className="w-4 h-4 text-[#5B4268]" />;
    }
    return <Code2 className="w-4 h-4 text-[#9E5D77]" />;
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
        <div className="text-center max-w-3xl mx-auto mb-8 relative">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase bg-[#EFEAF8]/90 text-[#5B4268] border border-[#D4C6EA]">
              <Sparkles className="w-3.5 h-3.5 text-[#9E5D77]" />
              {techStackData.subtitle}
            </span>
            <div className="hidden sm:block pointer-events-none select-none" aria-hidden="true">
              <SabrinaButterfly variant="lavender" size={28} opacity={0.86} wingSpeed="0.96s" />
            </div>
          </div>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-[#241630] mb-3">
            {techStackData.title}
          </h2>
          <p className="text-sm sm:text-base text-[#362247] font-medium leading-relaxed bg-[#FBF8FA]/85 backdrop-blur-md px-5 py-2.5 rounded-2xl border border-[#DFC5D4] shadow-2xs inline-block">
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
                    ? 'bg-[#241630] text-white shadow-md scale-[1.02]'
                    : 'bg-[#FBF8FA]/90 text-[#5A4963] border border-[#E6D4DF] hover:border-[#C4849C] hover:text-[#5B4268] hover:bg-[#F8E8EE]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isActive
                      ? 'bg-[#9E5D77] text-white'
                      : 'bg-[#EFEAF8] text-[#5B4268]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tech Stack Interactive Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 mb-12">
          {filteredTechs.map((tech) => (
            <div
              key={tech.name}
              className="group bg-[#FBF8FA]/90 backdrop-blur-sm rounded-2xl p-4 border border-[#E6D4DF] shadow-xs hover:border-[#C4849C]/70 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#EFEAF8] border border-[#D4C6EA] flex items-center justify-center group-hover:bg-[#F8E8EE] transition-colors">
                    {getCategoryIcon(tech.categories)}
                  </div>
                  <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F8E8EE]/80 text-[#9E5D77] border border-[#DFC5D4] truncate max-w-[110px]">
                    {tech.categories[0]}
                  </span>
                </div>
                <h3 className="font-serif font-bold text-sm sm:text-base text-[#241630] mb-1 group-hover:text-[#9E5D77] transition-colors">
                  {tech.name}
                </h3>
                <div className="text-[10px] font-mono text-[#5B4268] font-medium mb-1.5">
                  {tech.tag}
                </div>
              </div>
              <p className="text-[11px] text-[#5A4963] leading-snug line-clamp-2">
                {tech.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Implementasi Logika Kode Produksi Nyata (Clean Architecture) */}
        <Card className="p-0 overflow-hidden border-[#3C284D] bg-[#241630] text-white shadow-xl shadow-[#241630]/15 mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Info & Architecture Pillars */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#3C284D] bg-gradient-to-br from-[#2B1B3A] to-[#1D1228] relative overflow-hidden">
              <div
                className="hidden sm:block absolute bottom-2 right-2 pointer-events-none select-none opacity-80"
                aria-hidden="true"
              >
                <SecretConstellation variant="darkBg" width={150} opacity={0.34} />
              </div>
              <div className="relative z-10">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase bg-[#5B4268]/45 text-[#F2D7E3] border border-[#C4849C]/35 mb-4">
                  <Terminal className="w-3.5 h-3.5 text-[#DFC5D4]" />
                  <span>{techStackData.productionCodeShowcase.heading}</span>
                </div>

                <h3 className="font-serif font-bold text-2xl sm:text-3xl text-white mb-3 leading-snug">
                  {techStackData.productionCodeShowcase.subheading}
                </h3>

                <p className="text-xs sm:text-sm text-[#E4DCF4]/85 leading-relaxed mb-6">
                  {techStackData.productionCodeShowcase.description}
                </p>

                {/* Active Snippet Security & Best Practice Highlights */}
                <div className="space-y-2.5 mb-6">
                  <div className="text-[10px] font-mono uppercase text-[#B8A5BD] tracking-wider">
                    Applied Principles
                  </div>
                  {activeSnippet.highlights.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-xs text-[#F2D7E3] bg-[#321F44]/75 px-3 py-2 rounded-xl border border-[#4B3161]"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Language Switch Tabs */}
              <div className="pt-4 border-t border-[#3C284D]">
                <div className="text-[10px] font-mono uppercase text-[#B8A5BD] mb-2">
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
                            ? 'bg-[#9E5D77] text-white shadow-sm'
                            : 'bg-[#321F44] text-[#E4DCF4] hover:bg-[#412B58] border border-[#5B4268]/70'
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
            <div className="lg:col-span-7 flex flex-col bg-[#160D1E]">
              {/* Window Top Chrome */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#1E1229] border-b border-[#342146]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]"></span>
                  <span className="ml-2 text-[11px] font-mono text-[#F2D7E3]">
                    {activeSnippet.label}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-mono bg-[#10B981]/15 text-[#34D399] border border-[#10B981]/30">
                    {activeSnippet.badge}
                  </span>
                  <button
                    onClick={handleCopySnippet}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#321F44] hover:bg-[#452C5C] text-[10px] font-mono text-[#F8E8EE] border border-[#5B4268] transition-colors cursor-pointer"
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
                <pre className="text-[11px] sm:text-xs font-mono leading-relaxed text-[#F2ECF8]">
                  <code>{activeSnippet.code}</code>
                </pre>
              </div>
            </div>
          </div>
        </Card>

        {/* CV Competencies & Soft Skills Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Hard Skills Groups */}
          <Card className="lg:col-span-8 p-6 border-[#E6D4DF]">
            <div className="text-[11px] font-mono uppercase text-[#9E5D77] font-semibold tracking-wider mb-3">
              KOMPETENSI INTI (HARD SKILLS)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {techStackData.cvCompetencies.hardSkills.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#F8E8EE]/45 p-3.5 rounded-xl border border-[#E6D4DF]"
                >
                  <div className="text-xs font-bold text-[#241630] mb-1">
                    {item.category}
                  </div>
                  <p className="text-[11px] text-[#5A4963] leading-relaxed">
                    {item.items}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          {/* Soft Skills & Languages */}
          <Card className="lg:col-span-4 p-6 border-[#E6D4DF] flex flex-col justify-between">
            <div className="mb-4">
              <div className="text-[11px] font-mono uppercase text-[#9E5D77] font-semibold tracking-wider mb-3">
                SOFT SKILLS & KARAKTER KERJA
              </div>
              <div className="flex flex-wrap gap-1.5">
                {techStackData.cvCompetencies.softSkills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono bg-[#EFEAF8] text-[#5B4268] border border-[#D4C6EA]"
                  >
                    <CheckCircle2 className="w-3 h-3 text-[#9E5D77]" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#E6D4DF]">
              <div className="text-[10px] font-mono uppercase text-[#86728E] tracking-wider mb-2">
                Kemampuan Bahasa
              </div>
              <div className="space-y-1.5">
                {techStackData.cvCompetencies.languages.map((lang, idx) => (
                  <div key={idx} className="text-xs text-[#241630] font-medium flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C4849C]"></span>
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
