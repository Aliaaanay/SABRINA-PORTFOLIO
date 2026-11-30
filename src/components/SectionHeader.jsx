export const SectionHeader = ({
  number,
  label,
  actionText,
  actionHref,
  className = '',
}) => {
  return (
    <div
      className={`flex items-center justify-between border-b border-[#EDE8E0] pb-3 mb-8 sm:mb-12 ${className}`}
    >
      <div className="flex items-center gap-2">
        <span className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-[#8B5CF6]">
          [ {number} — {label} ]
        </span>
      </div>

      {actionText && (
        <a
          href={actionHref || '#'}
          className="group inline-flex items-center gap-1 text-xs sm:text-sm font-mono text-[#60576B] hover:text-[#8B5CF6] transition-colors duration-200"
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
