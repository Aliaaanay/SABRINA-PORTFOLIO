export const Card = ({
  children,
  className = '',
  hoverEffect = true,
  glow = false,
  ...props
}) => {
  return (
    <div
      className={`relative bg-[#FBF8FA]/84 backdrop-blur-md rounded-2xl sm:rounded-3xl border border-[#E6D4DF]/80 p-6 sm:p-8 shadow-sm shadow-[#5B4268]/[0.03] transition-all duration-300 ${
        hoverEffect
          ? 'hover:border-[#C4849C]/55 hover:shadow-xl hover:shadow-[#5B4268]/[0.07] hover:-translate-y-0.5'
          : ''
      } ${glow ? 'shadow-lg shadow-[#9A86BA]/12' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
