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
          <span className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-[#9D174D] bg-white/90 backdrop-blur-sm px-3.5 py-1 rounded-full border border-[#F472B6]/45 shadow-2xs">
            [ {number} — {label} ]
          </span>
        </div>

        {actionText && (
          <a
            href={actionHref || '#'}
            className="group inline-flex items-center gap-1 text-xs sm:text-sm font-mono font-medium text-[#241E2B] hover:text-[#DB2777] bg-white/90 backdrop-blur-sm px-3.5 py-1 rounded-full border border-[#D8B4FE]/60 hover:border-[#EC4899]/60 shadow-2xs transition-colors duration-200"
          >
            <span>{actionText}</span>
            <span className="text-xs text-[#9D174D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </a>
        )}
      </div>

      {/* Visible Rose-Lavender-Gold Gradient Divider Line */}
      <div className="h-[2px] w-full rounded-full bg-gradient-to-r from-[#EC4899]/60 via-[#8B5CF6]/55 to-[#F59E0B]/50 shadow-2xs" />
    </div>
  );
};

export default SectionHeader;
