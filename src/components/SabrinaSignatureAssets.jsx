import { useId } from 'react';

/* ═════════════════════════════════════════════════════════════════════════════
 * SABRINA'S SECRET UNIVERSE — SIGNATURE VISUAL BRAND SYSTEM
 * Original brand assets crafted specifically for Sabrina Luna Apsari Faizah:
 *   1. SabrinaButterfly  — Bespoke sculpted swallowtail silhouette + pearls + star
 *   2. SabrinaMonogram   — Engraved serif "S" in celestial crescent orbit + hover glow
 *   3. SecretConstellation — Signature 8-star geometric pattern + traveling starlight
 *   4. SignatureSparkle / RomanticHeart / CrescentMoon / SignatureRibbon
 *   5. SignatureDivider  — Section divider motif uniting all 10 page sections
 * ═════════════════════════════════════════════════════════════════════════════ */

const BUTTERFLY_THEMES = {
  rose: {
    foreTop: '#F7E3EC',
    foreMid: '#DFACC0',
    foreTip: '#B6728E',
    hindTop: '#F3DCE8',
    hindBot: '#9E5D77',
    vein: '#6E425B',
    body: '#241630',
    pearl: '#FFFFFF',
    glow: 'rgba(196, 132, 156, 0.36)',
  },
  lavender: {
    foreTop: '#F4EFFB',
    foreMid: '#D4C4EE',
    foreTip: '#9A84C2',
    hindTop: '#EAE1F8',
    hindBot: '#6C5392',
    vein: '#4A3666',
    body: '#241630',
    pearl: '#FBF8FA',
    glow: 'rgba(154, 134, 186, 0.36)',
  },
  moonlight: {
    foreTop: '#FFFFFF',
    foreMid: '#F1E1EC',
    foreTip: '#C99CB2',
    hindTop: '#ECE5F7',
    hindBot: '#8D76A6',
    vein: '#5B4268',
    body: '#2E1C3D',
    pearl: '#FFFFFF',
    glow: 'rgba(228, 220, 244, 0.55)',
  },
  plum: {
    foreTop: '#EFE4F2',
    foreMid: '#BE96B5',
    foreTip: '#754C75',
    hindTop: '#DFC5D4',
    hindBot: '#462952',
    vein: '#331E40',
    body: '#241630',
    pearl: '#FBF8FA',
    glow: 'rgba(91, 66, 104, 0.32)',
  },
};

/**
 * THE SABRINA BUTTERFLY
 * Identifiable bespoke butterfly vector: scalloped petal forewing + delicate
 * swallowtail hindwing tip, pearl edge beads, upper-wing ✦ gleam, fine veins.
 */
export const SabrinaButterfly = ({
  variant = 'rose',
  size = 38,
  opacity = 0.86,
  wingSpeed = '0.92s',
  animated = true,
  className = '',
  style = {},
}) => {
  const uid = useId().replace(/:/g, '');
  const t = BUTTERFLY_THEMES[variant] || BUTTERFLY_THEMES.rose;
  const gForeL = `sb-fl-${uid}`;
  const gForeR = `sb-fr-${uid}`;
  const gHind = `sb-hn-${uid}`;

  const leftStyle = animated
    ? {
        transformOrigin: '40px 34px',
        animation: `butterflyWingLeft ${wingSpeed} cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite`,
      }
    : undefined;

  const rightStyle = animated
    ? {
        transformOrigin: '40px 34px',
        animation: `butterflyWingRight ${wingSpeed} cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite`,
      }
    : undefined;

  return (
    <svg
      width={size}
      height={Math.round(size * 0.9)}
      viewBox="0 0 80 72"
      fill="none"
      className={className}
      style={{
        opacity,
        filter: `drop-shadow(0 4px 10px ${t.glow})`,
        ...style,
      }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gForeL} x1="8%" y1="6%" x2="92%" y2="90%">
          <stop offset="0%" stopColor={t.foreTip} stopOpacity="0.94" />
          <stop offset="48%" stopColor={t.foreMid} stopOpacity="0.92" />
          <stop offset="100%" stopColor={t.foreTop} stopOpacity="0.96" />
        </linearGradient>
        <linearGradient id={gForeR} x1="92%" y1="6%" x2="8%" y2="90%">
          <stop offset="0%" stopColor={t.foreTip} stopOpacity="0.94" />
          <stop offset="48%" stopColor={t.foreMid} stopOpacity="0.92" />
          <stop offset="100%" stopColor={t.foreTop} stopOpacity="0.96" />
        </linearGradient>
        <linearGradient id={gHind} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor={t.hindTop} stopOpacity="0.94" />
          <stop offset="100%" stopColor={t.hindBot} stopOpacity="0.88" />
        </linearGradient>
      </defs>

      {/* Left Sculpted Forewing + Swallowtail Hindwing */}
      <g style={leftStyle}>
        <path
          d="M38.5 31C30 14 14 4 6.5 11C1.5 15.8 3.5 26 11 31.5C18.5 36.8 29 36.2 37.5 34.5Z"
          fill={`url(#${gForeL})`}
          stroke={t.vein}
          strokeOpacity="0.52"
          strokeWidth="0.75"
        />
        <path
          d="M37.5 36C24 37.5 12 45 14 55C15.5 62.5 22 65.5 22.8 68.8C25.2 63.5 29.8 59.8 33.8 53C36.8 47.8 38.2 42 38.6 38Z"
          fill={`url(#${gHind})`}
          stroke={t.vein}
          strokeOpacity="0.46"
          strokeWidth="0.7"
        />
        {/* Filigree Inner Veins */}
        <path
          d="M35 31.5C26 23.5 17 17 10.5 14.5M34 33C24 29.5 16.5 26.5 9.8 24.5M35 39C27.5 44 22.5 49 18.8 54"
          stroke={t.vein}
          strokeOpacity="0.34"
          strokeWidth="0.55"
          strokeLinecap="round"
        />
        {/* Signature Pearl Bead Spots on Wing Margin */}
        <circle cx="10" cy="14" r="1.5" fill={t.pearl} fillOpacity="0.95" />
        <circle cx="8" cy="20.5" r="1.15" fill={t.pearl} fillOpacity="0.9" />
        <circle cx="17.5" cy="52.5" r="1.15" fill={t.pearl} fillOpacity="0.88" />
      </g>

      {/* Right Sculpted Forewing + Swallowtail Hindwing */}
      <g style={rightStyle}>
        <path
          d="M41.5 31C50 14 66 4 73.5 11C78.5 15.8 76.5 26 69 31.5C61.5 36.8 51 36.2 42.5 34.5Z"
          fill={`url(#${gForeR})`}
          stroke={t.vein}
          strokeOpacity="0.52"
          strokeWidth="0.75"
        />
        <path
          d="M42.5 36C56 37.5 68 45 66 55C64.5 62.5 58 65.5 57.2 68.8C54.8 63.5 50.2 59.8 46.2 53C43.2 47.8 41.8 42 41.4 38Z"
          fill={`url(#${gHind})`}
          stroke={t.vein}
          strokeOpacity="0.46"
          strokeWidth="0.7"
        />
        {/* Filigree Inner Veins */}
        <path
          d="M45 31.5C54 23.5 63 17 69.5 14.5M46 33C56 29.5 63.5 26.5 70.2 24.5M45 39C52.5 44 57.5 49 61.2 54"
          stroke={t.vein}
          strokeOpacity="0.34"
          strokeWidth="0.55"
          strokeLinecap="round"
        />
        {/* Signature Pearl Bead Spots */}
        <circle cx="70" cy="14" r="1.5" fill={t.pearl} fillOpacity="0.95" />
        <circle cx="72" cy="20.5" r="1.15" fill={t.pearl} fillOpacity="0.9" />
        <circle cx="62.5" cy="52.5" r="1.15" fill={t.pearl} fillOpacity="0.88" />
        {/* Signature 4-Point Upper Wing Sparkle ✦ */}
        <path
          d="M61 16L61.7 18.6L64.3 19.3L61.7 20L61 22.6L60.3 20L57.7 19.3L60.3 18.6Z"
          fill={t.pearl}
          fillOpacity="0.95"
        />
      </g>

      {/* Slender Body + Pearl Thorax Accent + Arched Antennae */}
      <ellipse cx="40" cy="37.5" rx="1.7" ry="11.5" fill={t.body} fillOpacity="0.88" />
      <circle cx="40" cy="24" r="2.1" fill={t.body} fillOpacity="0.9" />
      <circle cx="40" cy="30" r="1.1" fill={t.pearl} fillOpacity="0.85" />
      <path
        d="M39.2 22.2C36.8 16.5 33.4 13.5 30.8 14"
        stroke={t.body}
        strokeOpacity="0.72"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <path
        d="M40.8 22.2C43.2 16.5 46.6 13.5 49.2 14"
        stroke={t.body}
        strokeOpacity="0.72"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <circle cx="30.8" cy="14" r="1.1" fill={t.pearl} stroke={t.vein} strokeWidth="0.5" />
      <circle cx="49.2" cy="14" r="1.1" fill={t.pearl} stroke={t.vein} strokeWidth="0.5" />
    </svg>
  );
};

/**
 * SABRINA MONOGRAM — BESPOKE "S" CREST
 * Custom engraved italic S with orbital crescent arc, miniature ✦ star,
 * and delicate hover micro-interaction.
 */
export const SabrinaMonogram = ({
  size = 'sm',
  variant = 'dark',
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const dims =
    size === 'xs'
      ? 32
      : size === 'sm'
      ? 36
      : size === 'md'
      ? 48
      : 66;

  const isLightSeal = variant === 'light';
  const ringGrad = `sm-ring-${uid}`;
  const bgGrad = `sm-bg-${uid}`;
  const letterGrad = `sm-let-${uid}`;

  return (
    <div
      className={`group/monogram relative inline-flex items-center justify-center shrink-0 select-none transition-transform duration-300 hover:scale-105 ${className}`}
      style={{ width: dims, height: dims }}
      aria-hidden="true"
    >
      {/* Subtle Orbit Glow on Hover */}
      <span
        className="pointer-events-none absolute -inset-1 rounded-full opacity-0 blur-md transition-opacity duration-300 group-hover/monogram:opacity-75"
        style={{
          background:
            'radial-gradient(circle, rgba(242,215,227,0.75) 0%, rgba(196,132,156,0.35) 55%, transparent 75%)',
        }}
      />

      <svg
        width={dims}
        height={dims}
        viewBox="0 0 64 64"
        fill="none"
        className="relative z-10 overflow-visible drop-shadow-xs"
      >
        <defs>
          <linearGradient id={bgGrad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isLightSeal ? '#FBF8FA' : '#241630'} />
            <stop offset="55%" stopColor={isLightSeal ? '#F8E8EE' : '#3C264F'} />
            <stop offset="100%" stopColor={isLightSeal ? '#EFEAF8' : '#5B4268'} />
          </linearGradient>
          <linearGradient id={ringGrad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F2D7E3" />
            <stop offset="50%" stopColor="#C4849C" />
            <stop offset="100%" stopColor="#E4DCF4" />
          </linearGradient>
          <linearGradient id={letterGrad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isLightSeal ? '#241630' : '#FFFFFF'} />
            <stop offset="55%" stopColor={isLightSeal ? '#5B4268' : '#F8E8EE'} />
            <stop offset="100%" stopColor={isLightSeal ? '#9E5D77' : '#E4DCF4'} />
          </linearGradient>
        </defs>

        {/* Celestial Orbital Dashed Ring (Rotates softly on hover) */}
        <circle
          cx="32"
          cy="32"
          r="29.5"
          stroke={`url(#${ringGrad})`}
          strokeOpacity="0.72"
          strokeWidth="1"
          strokeDasharray="3 3.5"
          className="origin-center transition-transform duration-700 ease-out group-hover/monogram:rotate-45"
        />

        {/* Core Seal Medallion */}
        <circle
          cx="32"
          cy="32"
          r="26"
          fill={`url(#${bgGrad})`}
          stroke={`url(#${ringGrad})`}
          strokeWidth="1.25"
        />

        {/* Subtle Inner Crescent Flourish */}
        <path
          d="M17.5 22.5C15 28.5 15.8 36 20 41.5"
          stroke="#C4849C"
          strokeOpacity="0.48"
          strokeWidth="0.9"
          strokeLinecap="round"
        />

        {/* Custom Sculpted Italic "S" Monogram Glyph */}
        <text
          x="31.5"
          y="42.5"
          textAnchor="middle"
          fontFamily="'Playfair Display', Georgia, serif"
          fontSize="31"
          fontStyle="italic"
          fontWeight="700"
          fill={`url(#${letterGrad})`}
        >
          S
        </text>

        {/* Signature Starlight ✦ Crest Accent on Top-Right */}
        <path
          d="M47 12.5L48.1 16.4L52 17.5L48.1 18.6L47 22.5L45.9 18.6L42 17.5L45.9 16.4Z"
          fill={isLightSeal ? '#9E5D77' : '#F8E8EE'}
          className="origin-[47px_17.5px] transition-transform duration-300 group-hover/monogram:scale-125 group-hover/monogram:rotate-12"
        />

        {/* Tiny Pearl Dot at Bottom-Left */}
        <circle
          cx="18"
          cy="47.5"
          r="1.7"
          fill={isLightSeal ? '#C4849C' : '#F2D7E3'}
        />
      </svg>
    </div>
  );
};

/**
 * SECRET CONSTELLATION — SABRINA'S SIGNATURE 8-STAR BRAND PATTERN
 * Always maintains the exact same geometric constellation shape across the entire
 * portfolio, connecting pearl-white, soft lavender, and muted plum stars with a
 * subtle traveling starlight beam along the orbital thread.
 */
export const SecretConstellation = ({
  width = 210,
  opacity = 0.72,
  variant = 'lightBg',
  animated = true,
  highlighted = false,
  className = '',
  style = {},
}) => {
  const uid = useId().replace(/:/g, '');
  const isDarkBg = variant === 'darkBg';
  const gradLine = `sc-line-${uid}`;
  const gradGlow = `sc-glow-${uid}`;

  // Fixed LUNA-VII 8-star geometric silhouette (unmistakably Sabrina)
  const stars = [
    { x: 24, y: 92, r: 2.3, sparkle: false, tint: 'lavender' },
    { x: 64, y: 58, r: 3.1, sparkle: true, tint: 'pearl' },
    { x: 108, y: 70, r: 2.5, sparkle: false, tint: 'rose' },
    { x: 146, y: 30, r: 3.8, sparkle: true, tint: 'pearl' }, // North Guiding Star
    { x: 192, y: 44, r: 2.6, sparkle: false, tint: 'lavender' },
    { x: 158, y: 94, r: 3.0, sparkle: true, tint: 'rose' },
    { x: 112, y: 114, r: 2.2, sparkle: false, tint: 'plum' },
    { x: 74, y: 24, r: 2.4, sparkle: false, tint: 'lavender' },
  ];

  const starColor = (tint) => {
    if (tint === 'pearl') return '#FFFFFF';
    if (tint === 'rose') return isDarkBg ? '#F2D7E3' : '#C4849C';
    if (tint === 'lavender') return isDarkBg ? '#E4DCF4' : '#8E73B5';
    return isDarkBg ? '#D4C6EA' : '#5B4268';
  };

  return (
    <svg
      width={width}
      height={Math.round(width * 0.58)}
      viewBox="0 0 220 132"
      fill="none"
      className={className}
      style={{
        opacity: highlighted ? Math.min(1, opacity + 0.22) : opacity,
        transition: 'opacity 0.4s ease, filter 0.4s ease',
        filter: highlighted
          ? 'drop-shadow(0 0 10px rgba(196, 132, 156, 0.45))'
          : 'drop-shadow(0 0 6px rgba(154, 134, 186, 0.24))',
        ...style,
      }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradLine} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor={isDarkBg ? '#E4DCF4' : '#9A86BA'} stopOpacity="0.6" />
          <stop offset="50%" stopColor={isDarkBg ? '#F2D7E3' : '#9E5D77'} stopOpacity="0.72" />
          <stop offset="100%" stopColor={isDarkBg ? '#FFFFFF' : '#5B4268'} stopOpacity="0.58" />
        </linearGradient>
        <radialGradient id={gradGlow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#E4DCF4" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#C4849C" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Main Constellation Spine Thread */}
      <path
        d="M24 92 L64 58 L108 70 L146 30 L192 44 L158 94 L112 114 L64 58 M64 58 L74 24 L146 30"
        stroke={`url(#${gradLine})`}
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="3 4"
      />

      {/* Animated Traveling Starlight Beam along Signature Thread */}
      {animated && (
        <path
          d="M24 92 L64 58 L108 70 L146 30 L192 44 L158 94 L112 114"
          stroke={isDarkBg ? '#FFFFFF' : '#F8E8EE'}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-constellation-flow"
        />
      )}

      {/* Faint Celestial Orbital Arc framing Guiding Star */}
      <ellipse
        cx="146"
        cy="30"
        rx="22"
        ry="8.5"
        transform="rotate(-18 146 30)"
        stroke={isDarkBg ? '#F2D7E3' : '#9E5D77'}
        strokeOpacity="0.32"
        strokeWidth="0.7"
        strokeDasharray="2 3"
      />

      {/* 8 Constellation Stars with Halos & Sparkles */}
      {stars.map((st, idx) => (
        <g key={idx}>
          <circle cx={st.x} cy={st.y} r={st.r * 3.8} fill={`url(#${gradGlow})`} />
          <circle
            cx={st.x}
            cy={st.y}
            r={st.r}
            fill={starColor(st.tint)}
            stroke={isDarkBg ? '#FFFFFF' : '#5B4268'}
            strokeOpacity="0.28"
            strokeWidth="0.6"
          />
          {st.sparkle && (
            <path
              d={`M${st.x} ${st.y - st.r * 2.9} L${st.x + 1.1} ${st.y - 1.1} L${st.x + st.r * 2.9} ${st.y} L${st.x + 1.1} ${st.y + 1.1} L${st.x} ${st.y + st.r * 2.9} L${st.x - 1.1} ${st.y + 1.1} L${st.x - st.r * 2.9} ${st.y} L${st.x - 1.1} ${st.y - 1.1} Z`}
              fill={starColor(st.tint)}
              className="animate-twinkle"
              style={{
                transformOrigin: `${st.x}px ${st.y}px`,
                animationDelay: `${idx * 0.7}s`,
              }}
            />
          )}
        </g>
      ))}
    </svg>
  );
};

/**
 * SIGNATURE SPARKLE (4-POINT CELESTIAL STAR WITH SOFT PEARL HALO)
 */
export const SignatureSparkle = ({
  size = 14,
  color = '#FBF8FA',
  haloColor = 'rgba(196, 132, 156, 0.55)',
  strokeColor = '#9E5D77',
  opacity = 0.88,
  delay = '0s',
  duration = '5.2s',
  className = '',
  style = {},
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 28 28"
    fill="none"
    className={`animate-twinkle ${className}`}
    style={{
      opacity,
      animationDelay: delay,
      animationDuration: duration,
      filter: `drop-shadow(0 0 5px ${haloColor})`,
      ...style,
    }}
    aria-hidden="true"
  >
    <path
      d="M14 2L16.4 11.6L26 14L16.4 16.4L14 26L11.6 16.4L2 14L11.6 11.6Z"
      fill={color}
      stroke={strokeColor}
      strokeOpacity="0.42"
      strokeWidth="0.7"
    />
  </svg>
);

/**
 * ROMANTIC HEART — DELICATE DUSTY ROSE / LAVENDER LOVER ORNAMENT
 */
export const RomanticHeart = ({
  size = 16,
  color = '#C4849C',
  filled = false,
  opacity = 0.65,
  className = '',
  style = {},
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={filled ? color : 'none'}
    fillOpacity={filled ? 0.58 : 0}
    stroke={color}
    strokeOpacity={0.95}
    strokeWidth="1.45"
    className={className}
    style={{
      opacity,
      filter: `drop-shadow(0 2px 6px rgba(196, 132, 156, 0.28))`,
      ...style,
    }}
    aria-hidden="true"
  >
    <path
      d="M12 20.4C12 20.4 4.2 15.1 4.2 9.4C4.2 6.7 6.3 4.8 8.7 4.8C10.3 4.8 11.5 5.6 12 6.7C12.5 5.6 13.7 4.8 15.3 4.8C17.7 4.8 19.8 6.7 19.8 9.4C19.8 15.1 12 20.4 12 20.4Z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * CRESCENT MOON — MYSTERIOUS CELESTIAL ACCENT
 */
export const CrescentMoon = ({
  size = 44,
  opacity = 0.62,
  className = '',
  style = {},
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 56 56"
    fill="none"
    className={className}
    style={{
      opacity,
      filter: 'drop-shadow(0 0 10px rgba(228, 220, 244, 0.6))',
      ...style,
    }}
    aria-hidden="true"
  >
    <path
      d="M34 8C21.5 10.4 12.8 21.8 15 34.4C17.2 46.2 28.2 53.5 39.5 50.8C29 48.5 22.8 39 24.4 28.2C25.8 19 30.2 12.2 34 8Z"
      fill="#FBF8FA"
      fillOpacity="0.82"
      stroke="#9E5D77"
      strokeOpacity="0.48"
      strokeWidth="0.95"
    />
    <circle cx="40.5" cy="18" r="1.4" fill="#9E5D77" fillOpacity="0.65" />
    <circle cx="45" cy="26" r="1" fill="#5B4268" fillOpacity="0.55" />
  </svg>
);

/**
 * SIGNATURE RIBBON — DELICATE SILK FLOURISH
 */
export const SignatureRibbon = ({
  width = 48,
  color = '#C4849C',
  opacity = 0.78,
  className = '',
}) => (
  <svg
    width={width}
    height={Math.round(width * 0.45)}
    viewBox="0 0 64 28"
    fill="none"
    className={className}
    style={{ opacity }}
    aria-hidden="true"
  >
    <path
      d="M32 14C25 5 12 3.5 10 9.5C8.5 14 20 16.5 32 14ZM32 14C39 5 52 3.5 54 9.5C55.5 14 44 16.5 32 14Z"
      fill="#F8E8EE"
      fillOpacity="0.85"
      stroke={color}
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M32 14C26 19 20 23.5 15 26M32 14C38 19 44 23.5 49 26"
      stroke={color}
      strokeWidth="1.15"
      strokeLinecap="round"
    />
    <circle cx="32" cy="14" r="2.2" fill="#FFFFFF" stroke={color} strokeWidth="1" />
  </svg>
);
