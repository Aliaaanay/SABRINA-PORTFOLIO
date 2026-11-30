import { X, CheckCircle2, Layers, ExternalLink } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-[#EDE8E0] max-h-[90vh] overflow-y-auto p-6 sm:p-8 text-[#241E2B]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#60576B] hover:text-[#191424] hover:bg-black/5 transition-colors cursor-pointer"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase bg-[#F5F0FF] text-[#7E42D6] border border-[#E9D5FF] mb-3">
            {project.badge || project.category}
          </div>
          <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#191424] mb-2">
            {project.title}
          </h3>
          <p className="text-sm sm:text-base text-[#60576B] leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Real Screenshot Preview Inside Modal */}
        {project.image && (
          <div className="mb-6 rounded-2xl overflow-hidden border border-[#EDE8E0] shadow-sm bg-[#FAF7F2] flex items-center justify-center">
            <img
              src={project.image}
              alt={project.title}
              className={`w-full object-contain max-h-[420px] rounded-xl ${
                project.aspect === 'portrait' ? 'max-w-[280px] my-3 shadow-md' : 'w-full'
              }`}
            />
          </div>
        )}

        {/* Architecture & Contribution */}
        <div className="space-y-4 mb-6">
          <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#EDE8E0]">
            <h4 className="text-xs font-mono uppercase text-[#7E42D6] font-semibold mb-1 flex items-center gap-1.5">
              <Layers className="w-4 h-4" /> Architectural Highlights
            </h4>
            <p className="text-sm text-[#241E2B] leading-relaxed">
              {project.architectureHighlight}
            </p>
          </div>

          <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#EDE8E0]">
            <h4 className="text-xs font-mono uppercase text-[#7E42D6] font-semibold mb-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Scope & Kontribusi
            </h4>
            <p className="text-sm text-[#241E2B] leading-relaxed">
              {project.contribution}
            </p>
          </div>
        </div>

        {/* Technologies Grid */}
        <div className="mb-6">
          <h4 className="text-xs font-mono uppercase text-[#8E8597] tracking-wider mb-2">
            Technologies & Frameworks
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-white text-[#241E2B] text-xs font-mono rounded-lg border border-[#EDE8E0] shadow-2xs"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#EDE8E0]">
          <div className="flex items-center gap-2">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#7E42D6] text-white hover:bg-[#6D28D9] text-xs font-mono transition-colors shadow-xs"
              >
                <span>Buka Demo / Rilis ↗</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#EDE8E0] text-xs font-mono text-[#241E2B] hover:bg-[#FAF7F2] transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub Repository</span>
              </a>
            )}
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-[#191424] text-white hover:bg-[#281F3B] text-xs font-medium transition-colors cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
