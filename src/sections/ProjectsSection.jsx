import { useState } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  Layers,
  Smartphone,
  Gamepad2,
  Globe,
  Play
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { Card } from '../components/Card';
import { GithubIcon } from '../components/SocialIcons';
import { EraWatermark } from '../components/EraWatermark';
import { projectsData } from '../data/portfolioData';
import { ProjectModal } from '../components/ProjectModal';
import {
  SabrinaButterfly,
  SabrinaMonogram,
  SecretConstellation,
} from '../components/SabrinaSignatureAssets';

export const ProjectsSection = () => {
  const [activeModalProject, setActiveModalProject] = useState(null);

  const flagshipProject = projectsData.projects.find((p) => p.featured);
  const secondaryProjects = projectsData.projects.filter((p) => !p.featured);

  const getDomainLabel = (url) => {
    if (!url) return 'github.com/Aliaaanay';
    try {
      const parsed = new URL(url);
      return `${parsed.host}${parsed.pathname !== '/' ? parsed.pathname : ''}`;
    } catch {
      return url;
    }
  };

  return (
    <section id="projects" className="relative py-12 sm:py-16 scroll-mt-24 overflow-hidden">
      {/* Era Editorial Watermark Background Stamp */}
      <EraWatermark era="Reputation" align="left" />

      {/* Subtle Signature Constellation Motif */}
      <div
        className="hidden lg:block absolute top-14 right-8 pointer-events-none select-none z-[1]"
        aria-hidden="true"
      >
        <SecretConstellation width={175} opacity={0.5} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <SectionHeader
          number="REPUTATION"
          label="PROJECTS & SHOWCASE"
          actionText={projectsData.badgeCount}
          actionHref="#projects"
        />

        {/* Filter Tab Banner with Flanking Signature Butterflies & Monogram */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-10">
          <div className="hidden sm:block pointer-events-none select-none" aria-hidden="true">
            <SabrinaButterfly variant="rose" size={32} opacity={0.88} wingSpeed="0.9s" />
          </div>
          <div className="inline-flex items-center gap-2.5 py-2 px-5 rounded-full font-mono text-xs sm:text-sm font-semibold bg-[#241630] text-white shadow-md shadow-[#241630]/15 border border-[#5B4268]/40">
            <SabrinaMonogram size="xs" />
            <span>● Semua Project</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#5B4268]/70 text-[#F2D7E3]">
              {projectsData.projects.length} Proyek Aktif
            </span>
          </div>
          <div className="hidden sm:block pointer-events-none select-none" aria-hidden="true">
            <div style={{ transform: 'scaleX(-1)' }}>
              <SabrinaButterfly variant="lavender" size={28} opacity={0.84} wingSpeed="0.98s" />
            </div>
          </div>
        </div>

        {/* 1. Flagship Production System: SocialCare */}
        {flagshipProject && (
          <div className="mb-10">
            <Card className="p-6 sm:p-8 lg:p-10 border-[#E6D4DF] hover:border-[#C4849C]/65 transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Left: Clean Full-Bleed Showcase */}
                <div className="lg:col-span-7 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase bg-[#F0FDF4] text-[#16A34A] border border-[#BBF7D0] mb-3 w-fit">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-pulse"></span>
                    <span>★ {flagshipProject.badge}</span>
                  </div>

                  <div className="w-full rounded-2xl overflow-hidden shadow-2xl border border-[#3C284D]/25 bg-[#180E22] relative group aspect-[16/9]">
                    <img
                      src={flagshipProject.image}
                      alt={flagshipProject.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-wrap items-end justify-between p-4 gap-2">
                      {flagshipProject.demoUrl && (
                        <a
                          href={flagshipProject.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FBF8FA] text-[#241630] font-mono text-xs font-semibold shadow-lg hover:bg-[#F8E8EE] transition-colors"
                        >
                          <Globe className="w-3.5 h-3.5 text-[#9E5D77]" />
                          <span>{getDomainLabel(flagshipProject.demoUrl)}</span>
                          <ExternalLink className="w-3.5 h-3.5 text-[#9E5D77]" />
                        </a>
                      )}
                      {flagshipProject.videoUrl && (
                        <a
                          href={flagshipProject.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#B93855] text-white font-mono text-xs font-semibold shadow-lg hover:bg-[#9E2B46] transition-colors"
                        >
                          <Play className="w-3.5 h-3.5 fill-white" />
                          <span>Tonton Video Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Details */}
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#9E5D77] font-semibold mb-2">
                      {flagshipProject.category}
                    </div>

                    <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#241630] leading-tight mb-4">
                      {flagshipProject.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#5A4963] leading-relaxed mb-5">
                      {flagshipProject.description}
                    </p>

                    {/* Architecture Callout Box */}
                    <div className="bg-[#F8E8EE]/50 p-4 rounded-xl border border-[#E6D4DF] mb-5">
                      <div className="text-[10px] font-mono uppercase text-[#9E5D77] font-semibold mb-1 flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5" /> Sorotan Fitur & Arsitektur
                      </div>
                      <p className="text-xs text-[#241630] leading-relaxed">
                        {flagshipProject.architectureHighlight}
                      </p>
                    </div>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {flagshipProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 bg-[#FBF8FA] text-[#241630] text-[11px] font-mono rounded-md border border-[#E6D4DF] shadow-2xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Link Row */}
                  <div className="pt-4 border-t border-[#E6D4DF] flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      {flagshipProject.demoUrl && (
                        <a
                          href={flagshipProject.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#241630] text-white hover:bg-[#5B4268] text-xs font-mono font-medium shadow-xs transition-colors"
                        >
                          <Globe className="w-3.5 h-3.5 text-[#DFC5D4]" />
                          <span>Live Website</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#DFC5D4]" />
                        </a>
                      )}
                      {flagshipProject.videoUrl && (
                        <a
                          href={flagshipProject.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#B93855] text-white hover:bg-[#9E2B46] text-xs font-mono font-medium shadow-xs transition-colors"
                        >
                          <Play className="w-3 h-3 fill-white" />
                          <span>Video Demo</span>
                        </a>
                      )}
                      {flagshipProject.githubUrl && (
                        <a
                          href={flagshipProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-[#FBF8FA] text-[#241630] hover:bg-[#F8E8EE] border border-[#E6D4DF] text-xs font-mono transition-colors"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>

                    <button
                      onClick={() => setActiveModalProject(flagshipProject)}
                      className="text-xs font-mono font-semibold text-[#5B4268] hover:text-[#9E5D77] transition-colors cursor-pointer"
                    >
                      Detail & Video ↗
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* 2. Secondary Projects: Clean 3x2 Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {secondaryProjects.map((project) => (
            <Card
              key={project.id}
              className="p-5 sm:p-6 flex flex-col justify-between border-[#E6D4DF] hover:border-[#C4849C]/70 hover:shadow-xl transition-all duration-300 group"
            >
              <div>
                {/* Badge & Category Header */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-[#F8E8EE] text-[#5B4268] border border-[#DFC5D4]">
                    {project.badge}
                  </span>
                  <span className="text-[10px] font-mono text-[#86728E] uppercase truncate max-w-[130px]">
                    {project.category.split('•')[0]}
                  </span>
                </div>

                {/* Screenshot Frame according to Project Form Factor */}
                <div className="mb-4 rounded-xl overflow-hidden border border-[#E6D4DF] bg-[#F8E8EE]/35 shadow-xs relative">
                  {project.presentationShowcase ? (
                    <div className="relative aspect-[16/9] overflow-hidden bg-[#1D1228]">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      {project.videoUrl && (
                        <a
                          href={project.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#B93855] text-white text-[10px] font-mono font-semibold shadow-lg hover:bg-[#9E2B46] transition-colors"
                        >
                          <Play className="w-3 h-3 fill-white" />
                          <span>Demo YouTube</span>
                        </a>
                      )}
                    </div>
                  ) : project.id === 'smartstudent' ? (
                    /* Mobile Frame View */
                    <div className="flex flex-col items-center justify-center p-3 bg-gradient-to-b from-[#F8E8EE]/70 to-[#EFEAF8]/70">
                      <div className="w-[165px] rounded-2xl overflow-hidden border-2 border-[#241630] shadow-md bg-white">
                        <div className="h-3.5 bg-[#241630] flex items-center justify-center">
                          <span className="w-9 h-1 rounded-full bg-white/25"></span>
                        </div>
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-[185px] object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="mt-1.5 flex items-center gap-1 text-[10px] font-mono text-[#5B4268]">
                        <Smartphone className="w-3 h-3 text-[#9E5D77]" />
                        <span>Android Native App</span>
                      </div>
                    </div>
                  ) : project.id === 'flappybird' ? (
                    /* Retro Game Window Frame */
                    <div className="flex flex-col bg-[#1D1228]">
                      <div className="flex items-center justify-between px-3 py-1.5 bg-[#2B1B3A] border-b border-[#3D274D] text-[10px] font-mono text-[#E4DCF4]">
                        <div className="flex items-center gap-1.5">
                          <Gamepad2 className="w-3.5 h-3.5 text-[#DFC5D4]" />
                          <span>Flappy Bird (Java 2D)</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-[#EF4444]"></span>
                          <span className="w-2 h-2 rounded-full bg-[#F59E0B]"></span>
                          <span className="w-2 h-2 rounded-full bg-[#10B981]"></span>
                        </div>
                      </div>
                      <div className="h-[195px] overflow-hidden flex items-center justify-center bg-[#4EC0CA]/20">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    </div>
                  ) : (
                    /* Web Browser Window Frame */
                    <div className="flex flex-col bg-[#1D1228]">
                      <div className="flex items-center justify-between px-3 py-1.5 bg-[#2B1B3A] border-b border-[#3D274D] text-[10px] font-mono text-[#E4DCF4]">
                        <div className="flex items-center gap-1.5 truncate max-w-[200px]">
                          <Globe className="w-3 h-3 text-[#DFC5D4] shrink-0" />
                          <span className="truncate">{getDomainLabel(project.demoUrl)}</span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <span className="w-2 h-2 rounded-full bg-[#EF4444]"></span>
                          <span className="w-2 h-2 rounded-full bg-[#10B981]"></span>
                        </div>
                      </div>
                      <div className="aspect-[16/9] overflow-hidden bg-white">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Project Title */}
                <h3 className="font-serif font-bold text-lg sm:text-xl text-[#241630] mb-2 leading-snug">
                  {project.title}
                </h3>

                <p className="text-xs text-[#5A4963] leading-relaxed mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 bg-[#FBF8FA] text-[#241630] text-[10px] font-mono rounded border border-[#E6D4DF] shadow-2xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Action Links */}
              <div className="pt-3 border-t border-[#E6D4DF] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  {project.videoUrl ? (
                    <a
                      href={project.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#B93855] hover:text-[#9E2B46] transition-colors"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Tonton Demo</span>
                    </a>
                  ) : project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono font-medium text-[#5B4268] hover:text-[#9E5D77] transition-colors"
                    >
                      <span>Buka Live / APK</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : null}

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono text-[#5A4963] hover:text-[#241630] transition-colors"
                  >
                    <GithubIcon className="w-3 h-3" />
                    <span>GitHub</span>
                  </a>
                </div>

                <button
                  onClick={() => setActiveModalProject(project)}
                  className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#241630] hover:text-[#9E5D77] transition-colors cursor-pointer"
                >
                  <span>Detail</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Interactive Project Detail Modal */}
      {activeModalProject && (
        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />
      )}
    </section>
  );
};

export default ProjectsSection;
