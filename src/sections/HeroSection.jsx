import {
  ArrowUpRight,
  Mail,
  Sparkles,
  Layers,
  Lightbulb,
  Rocket
} from 'lucide-react';
import { personalInfo, heroMetrics, featuredPublication } from '../data/portfolioData';
import { ErasHeroPass } from '../components/ErasHeroPass';

export const HeroSection = () => {
  return (
    <section id="hero" className="relative pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-24 overflow-hidden">
      {/* Era Editorial Watermark Background Stamp */}
      <div className="absolute right-[-4%] top-[12%] watermark-era text-[120px] sm:text-[200px] lg:text-[260px] select-none pointer-events-none -z-10">
        LOVER
      </div>
      {/* Ambient background soft light radial gradient */}
      <div className="absolute top-16 right-1/4 w-[450px] h-[450px] bg-[#B58CFF]/15 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse duration-1000"></div>
      <div className="absolute top-36 left-12 w-80 h-80 bg-[#F3E8FF]/50 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#FFE4E6]/25 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Personal Introduction & Metrics */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Academic & Era Badges */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-mono tracking-wide bg-white border border-[#E9D5FF] text-[#7E42D6] shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7] animate-pulse"></span>
                <span>{personalInfo.academicPill}</span>
              </div>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-mono uppercase bg-[#FAF5FF] text-[#7E42D6] border border-[#DDD6FE]">
                <Sparkles className="w-3 h-3 text-[#A855F7]" />
                LOVER — HOME
              </span>
            </div>

            <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/80 backdrop-blur-sm border border-[#FBCFE8] text-[11px] font-mono tracking-widest uppercase text-[#9D174D] font-semibold shadow-2xs w-fit mb-3">
              {personalInfo.subTag}
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-[#191424] leading-[1.1] mb-4">
              {personalInfo.name.split(' ').slice(0, 2).join(' ')} <br />
              <span className="font-normal italic text-[#3F3552]">
                {personalInfo.name.split(' ').slice(2).join(' ')}
              </span>
            </h1>

            {/* Poetic & Architectural Subheading */}
            <div className="mb-5">
              <p className="font-serif italic text-lg sm:text-xl text-[#9D174D] font-semibold leading-snug">
                {personalInfo.poeticQuote} —
              </p>
              <p className="font-serif text-lg sm:text-xl text-[#191424] font-bold mt-0.5">
                {personalInfo.tagline}
              </p>
            </div>

            {/* Bio paragraph */}
            <p className="text-sm sm:text-base text-[#2D243B] font-medium leading-relaxed max-w-2xl mb-6 bg-white/55 backdrop-blur-xs rounded-2xl p-3.5 border border-white/70 shadow-2xs">
              {personalInfo.bio}
            </p>

            {/* Floating Tags Chips */}
            <div className="flex flex-wrap items-center gap-2 mb-7">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#4B2E83] bg-white/80 border border-[#B58CFF]/30 px-3.5 py-1.5 rounded-full backdrop-blur-xs shadow-2xs hover:border-[#8B5CF6] transition-colors">
                <Lightbulb className="w-3.5 h-3.5 text-[#A855F7]" /> Strategi Produk
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#4B2E83] bg-white/80 border border-[#B58CFF]/30 px-3.5 py-1.5 rounded-full backdrop-blur-xs shadow-2xs hover:border-[#8B5CF6] transition-colors">
                <Layers className="w-3.5 h-3.5 text-[#A855F7]" /> Desain Antarmuka
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#4B2E83] bg-white/80 border border-[#B58CFF]/30 px-3.5 py-1.5 rounded-full backdrop-blur-xs shadow-2xs hover:border-[#8B5CF6] transition-colors">
                <Rocket className="w-3.5 h-3.5 text-[#A855F7]" /> Siap Launch
              </span>
            </div>

            {/* 3 Metric Cards Row */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 mb-8 max-w-xl">
              {heroMetrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-3.5 sm:p-4 border border-[#EDE8E0] shadow-xs hover:border-[#D8B4FE] hover:shadow-md transition-all duration-200"
                >
                  <div className="font-serif font-bold text-xl sm:text-2xl text-[#191424]">
                    {metric.value}
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#7E42D6] mt-0.5 font-semibold">
                    {metric.label}
                  </div>
                  <div className="hidden sm:block text-[10px] text-[#4B3F5E] font-medium mt-1 leading-tight">
                    {metric.description}
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-6">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#191424] text-white hover:bg-[#2A1F3D] text-xs sm:text-sm font-medium tracking-wide shadow-md hover:shadow-lg transition-all duration-200 group"
              >
                <span>Lihat Karya & Proyek</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#8B5CF6]/40 text-[#E9D5FF] border border-[#A855F7]/30">
                  REPUTATION
                </span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-white text-[#191424] hover:bg-[#F5F0FF] hover:border-[#D8B4FE] border border-[#EDE8E0] text-xs sm:text-sm font-medium shadow-2xs transition-all duration-200 group"
              >
                <span>Mulai Kolaborasi</span>
                <ArrowUpRight className="w-4 h-4 text-[#7E42D6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Email & Footnote info — Crisp Frosted Container for Maximum Readability */}
            <div className="inline-flex flex-col gap-1.5 bg-white/85 backdrop-blur-md border border-[#FBCFE8] rounded-2xl px-4 py-3 shadow-sm max-w-xl">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#DB2777] shrink-0" />
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="font-mono text-xs font-semibold text-[#191424] hover:text-[#DB2777] transition-colors"
                >
                  {personalInfo.email}
                </a>
              </div>
              <p className="font-mono text-[11px] text-[#3F3552] leading-snug">
                *Fokus pada pengalaman pengguna yang halus, visual modern, dan eksekusi produksi siap pakai 2026.
              </p>
            </div>
          </div>

          {/* Right Column: Creative Non-Basic Eras All-Access Pass & Music Player */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            {/* The Eras VIP Pass with Floating Widgets */}
            <ErasHeroPass />

            {/* Featured Publication / Proyek Unggulan Callout beneath pass */}
            <div className="w-full max-w-[360px] mt-4 bg-gradient-to-r from-[#F5F0FF] to-[#FAF5FF] border border-[#E9D5FF] rounded-2xl p-3 flex items-center justify-between gap-3 shadow-xs hover:border-[#D8B4FE] transition-colors">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#8B5CF6] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Rocket className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="text-[9px] font-mono uppercase text-[#7E42D6] font-semibold tracking-wider">
                    {featuredPublication.tag}
                  </div>
                  <div className="text-xs font-semibold text-[#191424] line-clamp-1">
                    {featuredPublication.title}
                  </div>
                </div>
              </div>

              <a
                href={featuredPublication.actionUrl}
                className="shrink-0 inline-flex items-center gap-1 text-[11px] font-mono font-medium text-[#7E42D6] hover:text-[#9333EA] bg-white px-2.5 py-1 rounded-full border border-[#E9D5FF] shadow-2xs hover:shadow-xs transition-all"
              >
                <span>Lihat</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
