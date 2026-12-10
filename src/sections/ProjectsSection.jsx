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
import { projectsData } from '../data/portfolioData';
import { ProjectModal } from '../components/ProjectModal';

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
      <div className="absolute left-[-2%] top-[6%] watermark-era text-[110px] sm:text-[180px] lg:text-[230px] select-none pointer-events-none -z-10">
        REPUTATION
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          number="REPUTATION"
          label="PROJECTS & SHOWCASE"
          actionText={projectsData.badgeCount}
          actionHref="#projects"
        />

        {/* Filter Tab Banner */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex items-center gap-2 py-2 px-6 rounded-full font-mono text-xs sm:text-sm font-semibold bg-[#191424] text-white shadow-md">
            <span>● Semua Project</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/20 text-[#E9D5FF]">
              {projectsData.projects.length} Proyek Aktif
            </span>
          </div>
        </div>

        {/* 1. Flagship Production System: SocialCare */}
        {flagshipProject && (
          <div className="mb-10">
            <Card className="p-6 sm:p-8 lg:p-10 border-[#E8E2D9] hover:border-[#D8B4FE] transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Left: Clean Full-Bleed Showcase */}
                <div className="lg:col-span-7 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase bg-[#F0FDF4] text-[#16A34A] border border-[#BBF7D0] mb-3 w-fit">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-pulse"></span>
                    <span>★ {flagshipProject.badge}</span>
                  </div>

                  <div className="w-full rounded-2xl overflow-hidden shadow-2xl border border-[#2F2642]/20 bg-[#0D0914] relative group aspect-[16/9]">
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
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#191424] font-mono text-xs font-semibold shadow-lg hover:bg-[#FAF5FF] transition-colors"
                        >
                          <Globe className="w-3.5 h-3.5 text-[#7E42D6]" />
                          <span>{getDomainLabel(flagshipProject.demoUrl)}</span>
                          <ExternalLink className="w-3.5 h-3.5 text-[#7E42D6]" />
                        </a>
                      )}
                      {flagshipProject.videoUrl && (
                        <a
                          href={flagshipProject.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#DC2626] text-white font-mono text-xs font-semibold shadow-lg hover:bg-[#B91C1C] transition-colors"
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
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#7E42D6] font-semibold mb-2">
                      {flagshipProject.category}
                    </div>

                    <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#191424] leading-tight mb-4">
                      {flagshipProject.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#60576B] leading-relaxed mb-5">
                      {flagshipProject.description}
                    </p>

                    {/* Architecture Callout Box */}
                    <div className="bg-[#FAF7F2] p-4 rounded-xl border border-[#EDE8E0] mb-5">
                      <div className="text-[10px] font-mono uppercase text-[#7E42D6] font-semibold mb-1 flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5" /> Sorotan Fitur & Arsitektur
                      </div>
                      <p className="text-xs text-[#241E2B] leading-relaxed">
                        {flagshipProject.architectureHighlight}
                      </p>
                    </div>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {flagshipProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 bg-white text-[#241E2B] text-[11px] font-mono rounded-md border border-[#EDE8E0] shadow-2xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Link Row */}
                  <div className="pt-4 border-t border-[#EDE8E0] flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      {flagshipProject.demoUrl && (
                        <a
                          href={flagshipProject.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#191424] text-white hover:bg-[#281F3B] text-xs font-mono font-medium shadow-xs transition-colors"
                        >
                          <Globe className="w-3.5 h-3.5 text-[#B58CFF]" />
                          <span>Live Website</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#B58CFF]" />
                        </a>
                      )}
                      {flagshipProject.videoUrl && (
                        <a
                          href={flagshipProject.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#DC2626] text-white hover:bg-[#B91C1C] text-xs font-mono font-medium shadow-xs transition-colors"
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
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-white text-[#191424] hover:bg-[#FAF7F2] border border-[#EDE8E0] text-xs font-mono transition-colors"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>

                    <button
                      onClick={() => setActiveModalProject(flagshipProject)}
                      className="text-xs font-mono font-semibold text-[#7E42D6] hover:text-[#9333EA] transition-colors cursor-pointer"
                    >
                      Detail & Video ↗
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* 2. Secondary Projects: Clean 3x2 Responsive Grid (6 Projects) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {secondaryProjects.map((project) => (
            <Card
              key={project.id}
              className="p-5 sm:p-6 flex flex-col justify-between border-[#E8E2D9] hover:border-[#D8B4FE] hover:shadow-xl transition-all duration-300 group"
            >
              <div>
                {/* Badge & Category Header */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-[#F5F0FF] text-[#7E42D6] border border-[#E9D5FF]">
                    {project.badge}
                  </span>
                  <span className="text-[10px] font-mono text-[#8E8597] uppercase truncate max-w-[130px]">
                    {project.category.split('•')[0]}
                  </span>
                </div>

                {/* Screenshot Frame according to Project Form Factor */}
                <div className="mb-4 rounded-xl overflow-hidden border border-[#EDE8E0] bg-[#FAF7F2] shadow-xs relative">
                  {project.presentationShowcase ? (
                    /* Clean 16:9 Presentation Banner (SocialCare, Portal Praktikum Laravel) */
                    <div className="relative aspect-[16/9] overflow-hidden bg-[#14101F]">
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
                          className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#DC2626] text-white text-[10px] font-mono font-semibold shadow-lg hover:bg-[#B91C1C] transition-colors"
                        >
                          <Play className="w-3 h-3 fill-white" />
                          <span>Demo YouTube</span>
                        </a>
                      )}
                    </div>
                  ) : project.id === 'smartstudent' ? (
                    /* Mobile Frame View */
                    <div className="flex flex-col items-center justify-center p-3 bg-gradient-to-b from-[#F5F0FF] to-[#FAF5FF]">
                      <div className="w-[165px] rounded-2xl overflow-hidden border-2 border-[#191424] shadow-md bg-white">
                        <div className="h-3.5 bg-[#191424] flex items-center justify-center">
                          <span className="w-9 h-1 rounded-full bg-white/20"></span>
                        </div>
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-[185px] object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="mt-1.5 flex items-center gap-1 text-[10px] font-mono text-[#7E42D6]">
                        <Smartphone className="w-3 h-3" />
                        <span>Android Native App</span>
                      </div>
                    </div>
                  ) : project.id === 'flappybird' ? (
                    /* Retro Game Window Frame */
                    <div className="flex flex-col bg-[#14101F]">
                      <div className="flex items-center justify-between px-3 py-1.5 bg-[#1F1930] border-b border-[#2F2642] text-[10px] font-mono text-[#D8B4FE]">
                        <div className="flex items-center gap-1.5">
                          <Gamepad2 className="w-3.5 h-3.5 text-[#A855F7]" />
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
                    /* Web Browser Window Frame (Zullstore / TutoWeb) */
                    <div className="flex flex-col bg-[#14101F]">
                      <div className="flex items-center justify-between px-3 py-1.5 bg-[#1F1930] border-b border-[#2F2642] text-[10px] font-mono text-[#D8B4FE]">
                        <div className="flex items-center gap-1.5 truncate max-w-[200px]">
                          <Globe className="w-3 h-3 text-[#A855F7] shrink-0" />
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
                <h3 className="font-serif font-bold text-lg sm:text-xl text-[#191424] mb-2 leading-snug">
                  {project.title}
                </h3>

                <p className="text-xs text-[#60576B] leading-relaxed mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 bg-white text-[#241E2B] text-[10px] font-mono rounded border border-[#EDE8E0] shadow-2xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Action Links */}
              <div className="pt-3 border-t border-[#EDE8E0] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  {project.videoUrl ? (
                    <a
                      href={project.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#DC2626] hover:text-[#B91C1C] transition-colors"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Tonton Demo</span>
                    </a>
                  ) : project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono font-medium text-[#7E42D6] hover:text-[#9333EA] transition-colors"
                    >
                      <span>Buka Live / APK</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : null}

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono text-[#60576B] hover:text-[#191424] transition-colors"
                  >
                    <GithubIcon className="w-3 h-3" />
                    <span>GitHub</span>
                  </a>
                </div>

                <button
                  onClick={() => setActiveModalProject(project)}
                  className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#191424] hover:text-[#7E42D6] transition-colors cursor-pointer"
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
