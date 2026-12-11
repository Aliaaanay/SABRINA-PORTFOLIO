import { useState } from 'react';
import { X, CheckCircle2, Layers, ExternalLink, Play, Image as ImageIcon } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

const getYoutubeEmbedUrl = (url) => {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) {
      return `https://www.youtube-nocookie.com/embed/${parsed.pathname.replace('/', '')}`;
    }
    const vParam = parsed.searchParams.get('v');
    if (vParam) {
      return `https://www.youtube-nocookie.com/embed/${vParam}`;
    }
    return null;
  } catch {
    return null;
  }
};

export const ProjectModal = ({ project, onClose }) => {
  const [viewMode, setViewMode] = useState('image');

  if (!project) return null;

  const embedUrl = getYoutubeEmbedUrl(project.videoUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#241630]/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#FBF8FA] rounded-3xl shadow-2xl border border-[#DFC5D4] max-h-[90vh] overflow-y-auto p-6 sm:p-8 text-[#241630]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#5A4963] hover:text-[#241630] hover:bg-[#F8E8EE] transition-colors cursor-pointer"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-5 pr-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase bg-[#F8E8EE] text-[#5B4268] border border-[#DFC5D4] mb-3">
            {project.badge || project.category}
          </div>
          <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#241630] mb-2">
            {project.title}
          </h3>
          <p className="text-sm sm:text-base text-[#5A4963] leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Media Switcher if YouTube Video Demo exists */}
        {embedUrl && (
          <div className="flex items-center gap-2 mb-3">
            <button
              onClick={() => setViewMode('image')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-colors cursor-pointer ${
                viewMode === 'image'
                  ? 'bg-[#241630] text-white'
                  : 'bg-[#F8E8EE]/60 text-[#5A4963] border border-[#E6D4DF] hover:text-[#241630]'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Preview Aplikasi</span>
            </button>
            <button
              onClick={() => setViewMode('video')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-colors cursor-pointer ${
                viewMode === 'video'
                  ? 'bg-[#B93855] text-white shadow-xs'
                  : 'bg-[#FBF0F2] text-[#9E2B46] border border-[#EBC0CB] hover:bg-[#F7DCE2]'
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Video Demo YouTube</span>
            </button>
          </div>
        )}

        {/* Real Screenshot or Video Preview Inside Modal */}
        {viewMode === 'video' && embedUrl ? (
          <div className="mb-6 rounded-2xl overflow-hidden border border-[#E6D4DF] shadow-sm bg-[#180E22] aspect-video">
            <iframe
              src={embedUrl}
              title={`Video Demo - ${project.title}`}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : project.image ? (
          <div className="mb-6 rounded-2xl overflow-hidden border border-[#E6D4DF] shadow-sm bg-[#F8E8EE]/40 flex items-center justify-center">
            <img
              src={project.image}
              alt={project.title}
              className={`w-full object-contain max-h-[420px] rounded-xl ${
                project.aspect === 'portrait' ? 'max-w-[280px] my-3 shadow-md' : 'w-full'
              }`}
            />
          </div>
        ) : null}

        {/* Architecture & Contribution */}
        <div className="space-y-4 mb-6">
          <div className="bg-[#F8E8EE]/45 p-4 rounded-2xl border border-[#E6D4DF]">
            <h4 className="text-xs font-mono uppercase text-[#9E5D77] font-semibold mb-1 flex items-center gap-1.5">
              <Layers className="w-4 h-4" /> Architectural Highlights
            </h4>
            <p className="text-sm text-[#241630] leading-relaxed">
              {project.architectureHighlight}
            </p>
          </div>

          <div className="bg-[#EFEAF8]/50 p-4 rounded-2xl border border-[#D4C6EA]">
            <h4 className="text-xs font-mono uppercase text-[#5B4268] font-semibold mb-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Scope & Kontribusi
            </h4>
            <p className="text-sm text-[#241630] leading-relaxed">
              {project.contribution}
            </p>
          </div>
        </div>

        {/* Technologies Grid */}
        <div className="mb-6">
          <h4 className="text-xs font-mono uppercase text-[#86728E] tracking-wider mb-2">
            Technologies & Frameworks
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-white text-[#241630] text-xs font-mono rounded-lg border border-[#E6D4DF] shadow-2xs"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E6D4DF]">
          <div className="flex flex-wrap items-center gap-2">
            {project.videoUrl && (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#B93855] text-white hover:bg-[#9E2B46] text-xs font-mono transition-colors shadow-xs"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>Tonton di YouTube ↗</span>
              </a>
            )}
            {project.demoUrl && project.demoUrl !== project.videoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#5B4268] text-white hover:bg-[#9E5D77] text-xs font-mono transition-colors shadow-xs"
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
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E6D4DF] text-xs font-mono text-[#241630] hover:bg-[#F8E8EE] transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub Repository</span>
              </a>
            )}
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-[#241630] text-white hover:bg-[#362247] text-xs font-medium transition-colors cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
