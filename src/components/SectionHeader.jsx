export const SectionHeader = ({
  number,
  label,
  actionText,
  actionHref,
  className = '',
}) => {
  return (
    <div className={`mb-8 sm:mb-12 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-[#5B4268] bg-[#FBF8FA]/88 backdrop-blur-md px-3.5 py-1 rounded-full border border-[#DFC5D4]/75 shadow-2xs">
            [ {number} — {label} ]
          </span>
        </div>

        {actionText && (
          <a
            href={actionHref || '#'}
            className="group inline-flex items-center gap-1 text-xs sm:text-sm font-mono font-medium text-[#241630] hover:text-[#9E5D77] bg-[#FBF8FA]/88 backdrop-blur-md px-3.5 py-1 rounded-full border border-[#D4C6EA]/75 hover:border-[#C4849C]/70 shadow-2xs transition-colors duration-200"
          >
            <span>{actionText}</span>
            <span className="text-xs text-[#9E5D77] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </a>
        )}
      </div>

      {/* Signature Universe Sparkle & Constellation Divider Line */}
      <div className="relative flex items-center gap-3">
        <div className="h-[1.5px] flex-1 rounded-full bg-gradient-to-r from-[#C4849C]/65 via-[#9A86BA]/50 to-[#DFC5D4]/30" />
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FBF8FA]/88 border border-[#DFC5D4]/75 text-[10px] font-serif text-[#9E5D77] shadow-2xs select-none" aria-hidden="true">
          <span>✧</span>
          <span className="text-[#5B4268]">✦</span>
          <span className="text-[#C4849C]">♡</span>
          <span className="text-[#5B4268]">✦</span>
          <span>✧</span>
        </div>
        <div className="h-[1.5px] flex-1 rounded-full bg-gradient-to-r from-[#DFC5D4]/30 via-[#9A86BA]/50 to-[#5B4268]/45" />
      </div>
    </div>
  );
};

export default SectionHeader;
