export const Card = ({
  children,
  className = '',
  hoverEffect = true,
  glow = false,
  ...props
}) => {
  return (
    <div
      className={`relative bg-white/90 backdrop-blur-md rounded-2xl sm:rounded-3xl border border-[#EDE8E0] p-6 sm:p-8 transition-all duration-300 ${
        hoverEffect
          ? 'hover:border-[#D8B4FE] hover:shadow-xl hover:shadow-[#B58CFF]/5 hover:-translate-y-0.5'
          : ''
      } ${glow ? 'shadow-lg shadow-[#B58CFF]/10' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
