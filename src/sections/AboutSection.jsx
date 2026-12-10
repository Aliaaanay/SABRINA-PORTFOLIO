import {
  GraduationCap,
  Award,
  Quote,
  Sparkles,
  MapPin,
  Code2,
  Cpu,
  BarChart3,
  Layers
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { Card } from '../components/Card';
import { academicData } from '../data/portfolioData';

export const AboutSection = () => {
  const { philosophy, education } = academicData;

  const getPillarIcon = (iconName) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-5 h-5 text-[#8B5CF6]" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-[#8B5CF6]" />;
      case 'BarChart3':
        return <BarChart3 className="w-5 h-5 text-[#8B5CF6]" />;
      case 'Layers':
        return <Layers className="w-5 h-5 text-[#8B5CF6]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#8B5CF6]" />;
    }
  };

  return (
    <section id="about" className="relative py-12 sm:py-16 scroll-mt-24 overflow-hidden">
      {/* Era Editorial Watermark Background Stamp */}
      <div className="absolute left-[-3%] top-[8%] watermark-era text-[130px] sm:text-[220px] lg:text-[280px] select-none pointer-events-none -z-10">
        1989
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader number="1989" label="ABOUT THE ARCHITECT" />

        {/* Section Intro Tag & Title */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase bg-[#F5F0FF] text-[#7E42D6] border border-[#E9D5FF] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            {academicData.subtitle}
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-[#191424] mb-3">
            {academicData.title}
          </h2>
          <p className="text-sm sm:text-base text-[#241E2B] font-medium leading-relaxed bg-white/75 backdrop-blur-sm px-5 py-2.5 rounded-2xl border border-white/80 shadow-2xs inline-block">
            {academicData.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left Card: Engineering Philosophy */}
          <div className="lg:col-span-7 flex flex-col">
            <Card className="h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-[#FAF5FF] border border-[#E9D5FF] flex items-center justify-center text-[#8B5CF6]">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-mono uppercase tracking-wider text-[#7E42D6] font-semibold">
                    VISI & FILOSOFI KERJA
                  </span>
                </div>

                <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#191424] mb-4">
                  {philosophy.title}
                </h3>

                <div className="space-y-3 text-sm sm:text-base text-[#60576B] leading-relaxed mb-6">
                  <p>
                    <strong className="text-[#191424] font-bold">{philosophy.greeting}</strong> {philosophy.narrative}
                  </p>
                  {philosophy.narrativeSecondary && (
                    <p>{philosophy.narrativeSecondary}</p>
                  )}
                </div>

                {/* Poetic Quote Box */}
                <div className="relative bg-[#FAF5FF] border-l-4 border-[#8B5CF6] p-4 rounded-r-2xl mb-6">
                  <Quote className="w-6 h-6 text-[#C4B5FD] absolute top-2 right-3 opacity-40" />
                  <div className="text-xs font-mono uppercase text-[#7E42D6] font-bold mb-1">
                    {philosophy.creedHeading}
                  </div>
                  <p className="font-serif italic text-sm sm:text-base text-[#241E2B] font-medium leading-relaxed">
                    {philosophy.quote}
                  </p>
                </div>
              </div>

              {/* 4 Pilar Keahlian Mini Grid */}
              <div className="pt-4 border-t border-[#EDE8E0]">
                <div className="text-[11px] font-mono uppercase text-[#8E8597] tracking-wider mb-3">
                  Pilar Keahlian & Fokus
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {philosophy.pillars.map((pillar, idx) => (
                    <div
                      key={idx}
                      className="bg-[#FAF7F2] p-3 rounded-xl border border-[#EDE8E0] flex items-start gap-2.5"
                    >
                      <div className="p-1.5 rounded-lg bg-white border border-[#EDE8E0] shrink-0">
                        {getPillarIcon(pillar.icon)}
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#191424] mb-0.5">
                          {pillar.title}
                        </div>
                        <div className="text-[11px] text-[#60576B] leading-tight">
                          {pillar.description}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Right Card: Academic Foundation (UNPAM + SMKN 8) */}
          <div className="lg:col-span-5 flex flex-col">
            <Card className="h-full flex flex-col justify-between bg-gradient-to-b from-white to-[#FAF5FF]/30 border-[#E9D5FF]/80">
              <div>
                {/* Academic Header Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase bg-[#F5F0FF] text-[#7E42D6] border border-[#E9D5FF] font-semibold">
                    <Award className="w-3.5 h-3.5" />
                    {education.badge}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#8B5CF6] text-white flex items-center justify-center shadow-xs">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                </div>

                {/* S1 Teknik Informatika - Universitas Pamulang */}
                <div className="mb-5 pb-5 border-b border-[#EDE8E0]">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FAF5FF] border border-[#E9D5FF] text-[10px] font-mono text-[#7E42D6] font-semibold">
                      {education.period}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F0FDF4] border border-[#BBF7D0] text-[10px] font-mono text-[#16A34A] font-semibold">
                      {education.statusBadge}
                    </span>
                  </div>

                  <h3 className="font-serif font-bold text-2xl text-[#191424] mb-0.5">
                    {education.degree}
                  </h3>
                  <p className="text-sm font-medium text-[#7E42D6] mb-2.5">
                    {education.institution}
                  </p>

                  <p className="text-xs text-[#60576B] leading-relaxed mb-3.5">
                    {education.description}
                  </p>

                  <div className="space-y-2">
                    {education.specializations.map((spec, idx) => (
                      <div key={idx} className="bg-white/80 p-2.5 rounded-xl border border-[#EDE8E0] text-xs">
                        <div className="font-semibold text-[#191424] mb-0.5">
                          • {spec.title}
                        </div>
                        <p className="text-[#60576B] text-[11px] leading-relaxed">
                          {spec.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* SMK Teknik Komputer & Jaringan - SMKN 8 Kab. Tangerang */}
                {education.vocational && (
                  <div className="bg-[#FAF7F2] p-3.5 rounded-2xl border border-[#EDE8E0] mb-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="text-[10px] font-mono font-semibold text-[#7E42D6] uppercase tracking-wider">
                        {education.vocational.period} • SMK
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-white border border-[#E9D5FF] text-[10px] font-mono font-semibold text-[#191424]">
                        {education.vocational.gpa}
                      </span>
                    </div>
                    <h4 className="font-serif font-bold text-sm text-[#191424]">
                      {education.vocational.school}
                    </h4>
                    <div className="text-xs font-medium text-[#7E42D6] mb-1.5">
                      {education.vocational.major}
                    </div>
                    <p className="text-[11px] text-[#60576B] leading-relaxed">
                      {education.vocational.subjects}
                    </p>
                  </div>
                )}
              </div>

              {/* Bottom Location Badge */}
              <div className="pt-4 border-t border-[#EDE8E0] flex items-center justify-between text-xs font-mono text-[#7E42D6]">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {education.locationFooter}
                </span>
                <span className="text-[10px] bg-[#8B5CF6]/10 px-2 py-0.5 rounded text-[#7E42D6]">
                  Semester 7 • Active
                </span>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
