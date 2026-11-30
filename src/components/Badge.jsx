export const Badge = ({
  children,
  variant = 'default',
  icon: Icon,
  className = '',
}) => {
  const variants = {
    default:
      'bg-[#F5F0FF] text-[#7E42D6] border border-[#E9D5FF] hover:border-[#D8B4FE]',
    lavender:
      'bg-[#FAF5FF] text-[#8B5CF6] border border-[#DDD6FE]',
    dark:
      'bg-[#191424] text-[#F3E8FF] border border-[#2D243F]',
    outline:
      'bg-transparent text-[#60576B] border border-[#E8E2D9]',
    success:
      'bg-[#F0FDF4] text-[#16A34A] border border-[#BBF7D0]',
    featured:
      'bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-white shadow-sm',
    editorial:
      'bg-white/80 backdrop-blur-sm text-[#7E42D6] border border-[#E9D5FF]/80 shadow-xs',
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
