import {
  ArrowUpRight,
  Mail,
  Sparkles,
  Layers,
  Lightbulb,
  Rocket
} from 'lucide-react';
import { personalInfo, universeIdentity, heroMetrics, featuredPublication } from '../data/portfolioData';
import { ErasHeroPass } from '../components/ErasHeroPass';
import { EraWatermark } from '../components/EraWatermark';
import {
  SabrinaButterfly,
  SecretConstellation,
  SignatureRibbon,
} from '../components/SabrinaSignatureAssets';

export const HeroSection = () => {
  return (
    <section id="hero" className="relative pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-24 overflow-hidden">
      {/* Era Editorial Watermark Background Stamp */}
      <EraWatermark era="Lover" align="right" topClass="top-20 sm:top-24" />

      {/* Hero Secret Constellation Motif Backdrop */}
      <div
        className="hidden lg:block absolute top-28 right-8 xl:right-16 pointer-events-none select-none z-[1]"
        aria-hidden="true"
      >
        <SecretConstellation width={240} opacity={0.56} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Personal Introduction & Metrics */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Academic & Era Badges */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-mono tracking-wide bg-[#FBF8FA]/90 border border-[#DFC5D4] text-[#5B4268] shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C4849C] animate-pulse"></span>
                <span>{personalInfo.academicPill}</span>
              </div>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-mono uppercase bg-[#EFEAF8]/90 text-[#5B4268] border border-[#D4C6EA]">
                <Sparkles className="w-3 h-3 text-[#9E5D77]" />
                LOVER — HOME
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#FBF8FA]/85 backdrop-blur-sm border border-[#DFC5D4]/80 text-[11px] font-mono tracking-widest uppercase text-[#9E5D77] font-semibold shadow-2xs w-fit">
                {personalInfo.subTag}
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-serif italic text-[#5B4268] bg-[#EFEAF8]/65 px-3 py-1 rounded-full border border-[#D4C6EA]/70">
                <SignatureRibbon width={24} color="#C4849C" opacity={0.85} />
                <span>{universeIdentity.brandName}</span>
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-[#241630] leading-[1.1] mb-4">
              {personalInfo.name.split(' ').slice(0, 2).join(' ')} <br />
              <span className="font-normal italic text-[#5B4268]">
                {personalInfo.name.split(' ').slice(2).join(' ')}
              </span>
            </h1>

            {/* Poetic & Architectural Subheading */}
            <div className="mb-5">
              <p className="font-serif italic text-lg sm:text-xl text-[#9E5D77] font-semibold leading-snug">
                {personalInfo.poeticQuote} —
              </p>
              <p className="font-serif text-lg sm:text-xl text-[#241630] font-bold mt-0.5">
                {personalInfo.tagline}
              </p>
              <p className="font-serif italic text-xs sm:text-sm text-[#5B4268]/85 mt-1.5 flex items-center gap-1.5">
                <span className="text-[#C4849C]">✦</span>
                <span>&ldquo;{universeIdentity.tagline}&rdquo;</span>
              </p>
            </div>

            {/* Bio paragraph */}
            <p className="text-sm sm:text-base text-[#362247] font-medium leading-relaxed max-w-2xl mb-6 bg-[#FBF8FA]/84 backdrop-blur-md rounded-2xl p-3.5 border border-[#DFC5D4]/75 shadow-2xs">
              {personalInfo.bio}
            </p>

            {/* Floating Tags Chips */}
            <div className="flex flex-wrap items-center gap-2 mb-7">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#5B4268] bg-[#FBF8FA]/85 border border-[#D4C6EA]/75 px-3.5 py-1.5 rounded-full backdrop-blur-xs shadow-2xs hover:border-[#C4849C] transition-colors">
                <Lightbulb className="w-3.5 h-3.5 text-[#9E5D77]" /> Strategi Produk
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#5B4268] bg-[#FBF8FA]/85 border border-[#D4C6EA]/75 px-3.5 py-1.5 rounded-full backdrop-blur-xs shadow-2xs hover:border-[#C4849C] transition-colors">
                <Layers className="w-3.5 h-3.5 text-[#9E5D77]" /> Desain Antarmuka
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#5B4268] bg-[#FBF8FA]/85 border border-[#D4C6EA]/75 px-3.5 py-1.5 rounded-full backdrop-blur-xs shadow-2xs hover:border-[#C4849C] transition-colors">
                <Rocket className="w-3.5 h-3.5 text-[#9E5D77]" /> Siap Launch
              </span>
            </div>

            {/* 3 Metric Cards Row */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 mb-8 max-w-xl">
              {heroMetrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="bg-[#FBF8FA]/90 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 border border-[#E6D4DF] shadow-xs hover:border-[#C4849C]/65 hover:shadow-md transition-all duration-200"
                >
                  <div className="font-serif font-bold text-xl sm:text-2xl text-[#241630]">
                    {metric.value}
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#9E5D77] mt-0.5 font-semibold">
                    {metric.label}
                  </div>
                  <div className="hidden sm:block text-[10px] text-[#5A4963] font-medium mt-1 leading-tight">
                    {metric.description}
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-6">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#241630] text-white hover:bg-[#5B4268] text-xs sm:text-sm font-medium tracking-wide shadow-md shadow-[#241630]/15 hover:shadow-lg transition-all duration-200 group"
              >
                <span>Lihat Karya & Proyek</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#5B4268]/70 text-[#F2D7E3] border border-[#C4849C]/35">
                  REPUTATION
                </span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-[#FBF8FA]/92 text-[#241630] hover:bg-[#F8E8EE] hover:border-[#C4849C] border border-[#E6D4DF] text-xs sm:text-sm font-medium shadow-2xs transition-all duration-200 group"
              >
                <span>Mulai Kolaborasi</span>
                <ArrowUpRight className="w-4 h-4 text-[#9E5D77] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Email & Footnote info — Crisp Frosted Container for Maximum Readability */}
            <div className="inline-flex flex-col gap-1.5 bg-[#FBF8FA]/88 backdrop-blur-md border border-[#DFC5D4] rounded-2xl px-4 py-3 shadow-sm max-w-xl">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#9E5D77] shrink-0" />
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="font-mono text-xs font-semibold text-[#241630] hover:text-[#9E5D77] transition-colors"
                >
                  {personalInfo.email}
                </a>
              </div>
              <p className="font-mono text-[11px] text-[#5A4963] leading-snug">
                *Fokus pada pengalaman pengguna yang halus, visual modern, dan eksekusi produksi siap pakai 2026.
              </p>
            </div>
          </div>

          {/* Right Column: Creative Non-Basic Eras All-Access Pass & Music Player */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            {/* Focal Point Sabrina Signature Butterfly Flanking the Collector Pass */}
            <div
              className="hidden sm:block absolute -top-2 -left-4 xl:-left-8 pointer-events-none z-30 animate-float-dream"
              style={{ '--float-speed': '11s' }}
              aria-hidden="true"
            >
              <div style={{ transform: 'rotate(-16deg)' }}>
                <SabrinaButterfly variant="rose" size={48} opacity={0.92} wingSpeed="0.88s" />
              </div>
            </div>
            <div
              className="hidden sm:block absolute bottom-20 -right-3 xl:-right-6 pointer-events-none z-30 animate-float-dream"
              style={{ '--float-speed': '14s', animationDelay: '2.5s' }}
              aria-hidden="true"
            >
              <div style={{ transform: 'rotate(18deg)' }}>
                <SabrinaButterfly variant="lavender" size={34} opacity={0.86} wingSpeed="0.96s" />
              </div>
            </div>

            {/* The Eras VIP Pass with Floating Widgets */}
            <ErasHeroPass />

            {/* Featured Publication / Proyek Unggulan Callout beneath pass */}
            <div className="w-full max-w-[360px] mt-4 bg-gradient-to-r from-[#F8E8EE]/90 to-[#EFEAF8]/90 backdrop-blur-md border border-[#DFC5D4] rounded-2xl p-3 flex items-center justify-between gap-3 shadow-xs hover:border-[#C4849C] transition-colors">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#5B4268] to-[#9E5D77] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Rocket className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="text-[9px] font-mono uppercase text-[#9E5D77] font-semibold tracking-wider">
                    {featuredPublication.tag}
                  </div>
                  <div className="text-xs font-semibold text-[#241630] line-clamp-1">
                    {featuredPublication.title}
                  </div>
                </div>
              </div>

              <a
                href={featuredPublication.actionUrl}
                className="shrink-0 inline-flex items-center gap-1 text-[11px] font-mono font-medium text-[#5B4268] hover:text-[#241630] bg-[#FBF8FA] px-2.5 py-1 rounded-full border border-[#DFC5D4] shadow-2xs hover:shadow-xs transition-all"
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
