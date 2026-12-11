import { SecretConstellation } from './SabrinaSignatureAssets';

export const EraWatermark = ({
  era,
  subtitle = "SABRINA'S SECRET UNIVERSE • ERAS EDITION",
  align = 'right',
  topClass = 'top-4 sm:top-8',
}) => {
  const isRight = align === 'right';

  return (
    <div
      className={`absolute ${topClass} ${
        isRight ? 'right-4 sm:right-10 text-right' : 'left-4 sm:left-10 text-left'
      } select-none pointer-events-none z-0 overflow-hidden max-w-[92vw]`}
      aria-hidden="true"
    >
      <div className={`flex items-center gap-2 mb-0.5 ${isRight ? 'justify-end' : 'justify-start'}`}>
        <SecretConstellation width={88} opacity={0.38} animated={false} />
        <div className="font-mono text-[9px] sm:text-[11px] uppercase tracking-[0.26em] text-[#5B4268]/50 font-semibold">
          {subtitle}
        </div>
      </div>
      <div className="watermark-era text-[68px] sm:text-[120px] lg:text-[165px] tracking-tight leading-none">
        {era}
      </div>
    </div>
  );
};

export default EraWatermark;
