export const Badge = ({
  children,
  variant = 'default',
  icon: Icon,
  className = '',
}) => {
  const variants = {
    default:
      'bg-[#F8E8EE]/90 text-[#5B4268] border border-[#DFC5D4] hover:border-[#C4849C]',
    lavender:
      'bg-[#EFEAF8]/90 text-[#5B4268] border border-[#D4C6EA]',
    dark:
      'bg-[#241630] text-[#FBF8FA] border border-[#3C284D]',
    outline:
      'bg-transparent text-[#5A4963] border border-[#E6D4DF]',
    success:
      'bg-[#F0FDF4] text-[#15803D] border border-[#BBF7D0]',
    featured:
      'bg-gradient-to-r from-[#5B4268] via-[#7A547B] to-[#9E5D77] text-white shadow-sm',
    editorial:
      'bg-[#FBF8FA]/85 backdrop-blur-sm text-[#5B4268] border border-[#DFC5D4]/80 shadow-xs',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono tracking-wide uppercase transition-all duration-200 ${variants[variant] || variants.default} ${className}`}
    >
      {Icon && <Icon className="w-3.5 h-3.5" />}
      {children}
    </span>
  );
};

export default Badge;
