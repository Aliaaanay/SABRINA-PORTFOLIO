export const SectionHeader = ({
  number,
  label,
  actionText,
  actionHref,
  className = '',
}) => {
  return (
    <div
      className={`flex items-center justify-between border-b border-white/75 pb-3 mb-8 sm:mb-12 ${className}`}
    >
      <div className="flex items-center gap-2">
        <span className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-[#9D174D] bg-white/85 backdrop-blur-sm px-3.5 py-1 rounded-full border border-[#FBCFE8] shadow-2xs">
          [ {number} — {label} ]
        </span>
      </div>

      {actionText && (
        <a
          href={actionHref || '#'}
          className="group inline-flex items-center gap-1 text-xs sm:text-sm font-mono font-medium text-[#241E2B] hover:text-[#DB2777] bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full border border-white/80 shadow-2xs transition-colors duration-200"
        >
          <span>{actionText}</span>
          <span className="text-xs transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            ↗
          </span>
        </a>
      )}
    </div>
  );
};

export default SectionHeader;
