const BUTTERFLY_PALETTES = {
  lover: {
    upperStart: '#F472B6',
    upperEnd: '#C084FC',
    lowerStart: '#FB7185',
    lowerEnd: '#E9D5FF',
    accent: '#FDF2F8',
    body: '#4C1D95',
  },
  sky1989: {
    upperStart: '#38BDF8',
    upperEnd: '#818CF8',
    lowerStart: '#7DD3FC',
    lowerEnd: '#E0F2FE',
    accent: '#F0F9FF',
    body: '#1E3A8A',
  },
  midnights: {
    upperStart: '#8B5CF6',
    upperEnd: '#6366F1',
    lowerStart: '#A78BFA',
    lowerEnd: '#C7D2FE',
    accent: '#EEF2FF',
    body: '#1E1B4B',
  },
  fearless: {
    upperStart: '#FBBF24',
    upperEnd: '#F472B6',
    lowerStart: '#FDE68A',
    lowerEnd: '#FBCFE8',
    accent: '#FFFBEB',
    body: '#78350F',
  },
  speaknow: {
    upperStart: '#A855F7',
    upperEnd: '#EC4899',
    lowerStart: '#D8B4FE',
    lowerEnd: '#F5D0FE',
    accent: '#FAF5FF',
    body: '#3B0764',
  },
  folklore: {
    upperStart: '#34D399',
    upperEnd: '#A78BFA',
    lowerStart: '#A7F3D0',
    lowerEnd: '#E9D5FF',
    accent: '#ECFDF5',
    body: '#064E3B',
  },
};

const ButterflySvg = ({ id, size = 38, palette = 'lover', flapSpeed = '0.46s' }) => {
  const colors = BUTTERFLY_PALETTES[palette] || BUTTERFLY_PALETTES.lover;
  const gradTopId = `bf-top-${id}`;
  const gradBotId = `bf-bot-${id}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="-44 -40 88 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ '--flap-speed': flapSpeed }}
      className="drop-shadow-[0_4px_10px_rgba(139,92,246,0.28)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradTopId} x1="-38" y1="-34" x2="0" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={colors.upperStart} stopOpacity="0.92" />
          <stop offset="100%" stopColor={colors.upperEnd} stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id={gradBotId} x1="-26" y1="2" x2="0" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={colors.lowerStart} stopOpacity="0.88" />
          <stop offset="100%" stopColor={colors.lowerEnd} stopOpacity="0.65" />
        </linearGradient>
      </defs>

      {/* Left Wing Pair */}
      <g className="butterfly-wing-left">
        {/* Upper Left Forewing */}
        <path
          d="M -2 -3 C -14 -32, -41 -30, -39 -9 C -38 4, -18 8, -2 2 Z"
          fill={`url(#${gradTopId})`}
          stroke={colors.accent}
          strokeWidth="0.9"
        />
        {/* Shimmer spot */}
        <circle cx="-23" cy="-13" r="4.2" fill={colors.accent} fillOpacity="0.55" />
        <circle cx="-30" cy="-6" r="2" fill={colors.accent} fillOpacity="0.65" />

        {/* Lower Left Hindwing */}
        <path
          d="M -2 3 C -16 5, -31 15, -24 27 C -18 36, -6 26, -2 10 Z"
          fill={`url(#${gradBotId})`}
          stroke={colors.accent}
          strokeWidth="0.8"
        />
        <circle cx="-15" cy="18" r="2.2" fill={colors.accent} fillOpacity="0.45" />
      </g>

      {/* Right Wing Pair */}
      <g className="butterfly-wing-right">
        {/* Upper Right Forewing */}
        <path
          d="M 2 -3 C 14 -32, 41 -30, 39 -9 C 38 4, 18 8, 2 2 Z"
          fill={`url(#${gradTopId})`}
          stroke={colors.accent}
          strokeWidth="0.9"
        />
        <circle cx="23" cy="-13" r="4.2" fill={colors.accent} fillOpacity="0.55" />
        <circle cx="30" cy="-6" r="2" fill={colors.accent} fillOpacity="0.65" />

        {/* Lower Right Hindwing */}
        <path
          d="M 2 3 C 16 5, 31 15, 24 27 C 18 36, 6 26, 2 10 Z"
          fill={`url(#${gradBotId})`}
          stroke={colors.accent}
          strokeWidth="0.8"
        />
        <circle cx="15" cy="18" r="2.2" fill={colors.accent} fillOpacity="0.45" />
      </g>

      {/* Thorax, Abdomen & Delicate Antennae */}
      <ellipse cx="0" cy="-2" rx="2.1" ry="6" fill={colors.body} />
      <ellipse cx="0" cy="8" rx="1.6" ry="7.5" fill={colors.body} fillOpacity="0.9" />
      <circle cx="0" cy="-9" r="2.2" fill={colors.body} />
      <path
        d="M -1 -10 Q -6 -19 -11 -20 M 1 -10 Q 6 -19 11 -20"
        stroke={colors.body}
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="-11" cy="-20" r="1.1" fill={colors.upperStart} />
      <circle cx="11" cy="-20" r="1.1" fill={colors.upperStart} />
    </svg>
  );
};

// Viewport-wide continuous flying butterflies + ambient sparkles across scroll
export const ErasFixedOverlay = () => {
  const flyingButterflies = [
    { id: 'f1', top: '12%', direction: 'ltr', duration: '24s', delay: '-6s', size: 42, palette: 'lover', flap: '0.42s', opacity: 'opacity-75' },
    { id: 'f2', top: '26%', direction: 'rtl', duration: '29s', delay: '-14s', size: 36, palette: 'sky1989', flap: '0.5s', opacity: 'opacity-70' },
    { id: 'f3', top: '44%', direction: 'ltr', duration: '27s', delay: '-19s', size: 44, palette: 'speaknow', flap: '0.45s', opacity: 'opacity-75' },
    { id: 'f4', top: '60%', direction: 'rtl', duration: '25s', delay: '-9s', size: 34, palette: 'fearless', flap: '0.39s', opacity: 'opacity-75' },
    { id: 'f5', top: '76%', direction: 'ltr', duration: '31s', delay: '-22s', size: 40, palette: 'midnights', flap: '0.48s', opacity: 'opacity-70' },
    { id: 'f6', top: '87%', direction: 'rtl', duration: '26s', delay: '-4s', size: 38, palette: 'folklore', flap: '0.44s', opacity: 'opacity-75' },
  ];

  const marginOrbitButterflies = [
    { id: 'o1', pos: 'top-[18%] left-[3%]', orbit: '9s', delay: '0s', size: 36, palette: 'lover', flap: '0.44s' },
    { id: 'o2', pos: 'top-[32%] right-[3%]', orbit: '11s', delay: '-3s', size: 40, palette: 'sky1989', flap: '0.48s' },
    { id: 'o3', pos: 'top-[56%] left-[2.5%]', orbit: '10s', delay: '-5s', size: 34, palette: 'midnights', flap: '0.41s' },
    { id: 'o4', pos: 'top-[72%] right-[3.5%]', orbit: '12s', delay: '-2s', size: 38, palette: 'fearless', flap: '0.46s' },
    { id: 'o5', pos: 'bottom-[8%] left-[5%]', orbit: '9.5s', delay: '-4s', size: 42, palette: 'speaknow', flap: '0.43s' },
  ];

  const ambientParticles = [
    { top: '8%', left: '14%', char: '✦', color: 'text-[#EC4899]/65', size: 'text-base', delay: '0s' },
    { top: '16%', right: '18%', char: '✧', color: 'text-[#8B5CF6]/70', size: 'text-lg', delay: '1.1s' },
    { top: '24%', left: '6%', char: '♪', color: 'text-[#38BDF8]/65', size: 'text-base', delay: '2.2s' },
    { top: '34%', right: '9%', char: '✦', color: 'text-[#6366F1]/65', size: 'text-sm', delay: '0.7s' },
    { top: '48%', left: '12%', char: '✧', color: 'text-[#A855F7]/70', size: 'text-lg', delay: '1.6s' },
    { top: '54%', right: '14%', char: '♫', color: 'text-[#F472B6]/65', size: 'text-base', delay: '2.7s' },
    { top: '68%', left: '8%', char: '✦', color: 'text-[#10B981]/60', size: 'text-base', delay: '0.9s' },
    { top: '78%', right: '11%', char: '✧', color: 'text-[#F59E0B]/70', size: 'text-lg', delay: '2.0s' },
    { top: '88%', left: '19%', char: '✦', color: 'text-[#EC4899]/65', size: 'text-sm', delay: '1.3s' },
    { top: '92%', right: '22%', char: '♪', color: 'text-[#8B5CF6]/65', size: 'text-base', delay: '0.4s' },
  ];

  return (
    <>
      {/* Layer 1: Background Glow Blobs & Atmospheric Sparkles (Behind sections) */}
      <div className="bg-mesh-aurora">
        <div className="absolute -top-24 -right-24 w-[580px] h-[580px] bg-gradient-to-br from-[#F472B6]/25 via-[#C084FC]/30 to-[#FDE68A]/20 rounded-full blur-[110px] animate-pulse"></div>
        <div className="absolute top-[28%] -left-28 w-[540px] h-[540px] bg-gradient-to-tr from-[#38BDF8]/25 via-[#A78BFA]/25 to-[#FCE7F3]/25 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-8%] right-[-8%] w-[600px] h-[600px] bg-gradient-to-tl from-[#FDE68A]/30 via-[#F472B6]/22 to-[#DDD6FE]/28 rounded-full blur-[120px]"></div>

        {ambientParticles.map((p, idx) => (
          <span
            key={idx}
            className={`absolute ${p.color} ${p.size} animate-twinkle select-none`}
            style={{
              top: p.top,
              left: p.left,
              right: p.right,
              animationDelay: p.delay,
            }}
          >
            {p.char}
          </span>
        ))}
      </div>

      {/* Layer 2: Real Animated Butterflies Fluttering & Flying Across Screen */}
      <div className="fixed inset-0 pointer-events-none z-[15] overflow-hidden">
        {flyingButterflies.map((bf) => (
          <div
            key={bf.id}
            style={{
              top: bf.top,
              '--flight-duration': bf.duration,
              animationDelay: bf.delay,
            }}
            className={`absolute left-0 ${bf.opacity} ${
              bf.direction === 'ltr' ? 'animate-fly-ltr' : 'animate-fly-rtl'
            }`}
          >
            <ButterflySvg
              id={bf.id}
              size={bf.size}
              palette={bf.palette}
              flapSpeed={bf.flap}
            />
          </div>
        ))}

        {/* Graceful Margin Butterflies Orbiting on Desktop Sides */}
        {marginOrbitButterflies.map((bf) => (
          <div
            key={bf.id}
            style={{
              '--orbit-duration': bf.orbit,
              animationDelay: bf.delay,
            }}
            className={`hidden md:block absolute ${bf.pos} opacity-75 animate-butterfly-orbit`}
          >
            <ButterflySvg
              id={bf.id}
              size={bf.size}
              palette={bf.palette}
              flapSpeed={bf.flap}
            />
          </div>
        ))}
      </div>
    </>
  );
};

// Full-document Scroll Backdrop: Rich Watercolor Bands & Decorative Era Ribbons From Top to Bottom
export const ErasScrollBackdrop = () => {
  const eraBands = [
    // Lover (Hero & Top)
    {
      pos: 'top-[2%] left-[-8%]',
      size: 'w-[520px] h-[520px]',
      grad: 'from-[#FBCFE8]/55 via-[#E9D5FF]/45 to-transparent',
    },
    {
      pos: 'top-[8%] right-[-6%]',
      size: 'w-[480px] h-[480px]',
      grad: 'from-[#DDD6FE]/60 via-[#FDE68A]/35 to-transparent',
    },
    // 1989 (About)
    {
      pos: 'top-[19%] right-[-10%]',
      size: 'w-[560px] h-[560px]',
      grad: 'from-[#BAE6FD]/55 via-[#DDD6FE]/45 to-transparent',
    },
    {
      pos: 'top-[24%] left-[-8%]',
      size: 'w-[460px] h-[460px]',
      grad: 'from-[#E0F2FE]/60 via-[#F5D0FE]/40 to-transparent',
    },
    // Midnights (Tech Arsenal & Certifications)
    {
      pos: 'top-[36%] left-[-6%]',
      size: 'w-[580px] h-[580px]',
      grad: 'from-[#C7D2FE]/55 via-[#DDD6FE]/50 to-transparent',
    },
    {
      pos: 'top-[42%] right-[-8%]',
      size: 'w-[540px] h-[540px]',
      grad: 'from-[#DDD6FE]/55 via-[#FBCFE8]/40 to-transparent',
    },
    // Reputation (Projects)
    {
      pos: 'top-[54%] right-[-6%]',
      size: 'w-[600px] h-[600px]',
      grad: 'from-[#E9D5FF]/60 via-[#FDE68A]/30 to-transparent',
    },
    {
      pos: 'top-[62%] left-[-10%]',
      size: 'w-[520px] h-[520px]',
      grad: 'from-[#F3E8FF]/60 via-[#BAE6FD]/40 to-transparent',
    },
    // Folklore (Journey)
    {
      pos: 'top-[72%] left-[-6%]',
      size: 'w-[560px] h-[560px]',
      grad: 'from-[#A7F3D0]/40 via-[#DDD6FE]/45 to-transparent',
    },
    {
      pos: 'top-[79%] right-[-8%]',
      size: 'w-[540px] h-[540px]',
      grad: 'from-[#FDE68A]/45 via-[#E9D5FF]/45 to-transparent',
    },
    // Fearless (Contact & Footer)
    {
      pos: 'top-[88%] left-[-6%]',
      size: 'w-[580px] h-[580px]',
      grad: 'from-[#FDE68A]/55 via-[#FBCFE8]/45 to-transparent',
    },
    {
      pos: 'bottom-0 right-[-6%]',
      size: 'w-[620px] h-[520px]',
      grad: 'from-[#FBCFE8]/55 via-[#DDD6FE]/50 to-transparent',
    },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Continuous Color Watercolor Blobs at Every Scroll Section */}
      {eraBands.map((band, idx) => (
        <div
          key={idx}
          className={`absolute ${band.pos} ${band.size} bg-gradient-to-br ${band.grad} rounded-full blur-[90px]`}
        />
      ))}

      {/* Flowing Decorative Curved Ribbons Down Both Edges */}
      <svg
        className="w-full h-full opacity-45"
        preserveAspectRatio="none"
        viewBox="0 0 1440 4800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="ribbon-left" x1="0" y1="0" x2="0" y2="4800" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F472B6" stopOpacity="0.35" />
            <stop offset="25%" stopColor="#38BDF8" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.35" />
            <stop offset="75%" stopColor="#34D399" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="ribbon-right" x1="1440" y1="0" x2="1440" y2="4800" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.35" />
            <stop offset="30%" stopColor="#6366F1" stopOpacity="0.35" />
            <stop offset="65%" stopColor="#EC4899" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FBBF24" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        <path
          d="M -20 120 C 260 360, -40 720, 180 1080 C 380 1400, -30 1850, 160 2250 C 350 2640, -60 3020, 170 3450 C 370 3840, 20 4280, 180 4760"
          stroke="url(#ribbon-left)"
          strokeWidth="3"
          strokeDasharray="10 12"
        />
        <path
          d="M 1460 220 C 1180 480, 1480 860, 1260 1220 C 1060 1560, 1490 1980, 1280 2420 C 1090 2800, 1460 3260, 1250 3680 C 1070 4040, 1440 4420, 1270 4780"
          stroke="url(#ribbon-right)"
          strokeWidth="3"
          strokeDasharray="10 12"
        />
      </svg>

      {/* Extra Static + Floating Butterflies Nestled in Section Gaps */}
      <div className="absolute top-[14%] right-[8%] opacity-55 animate-float-dream">
        <ButterflySvg id="bg-s1" size={56} palette="lover" flapSpeed="0.58s" />
      </div>
      <div className="absolute top-[31%] left-[6%] opacity-50 animate-float-dream" style={{ animationDelay: '-2.5s' }}>
        <ButterflySvg id="bg-s2" size={50} palette="sky1989" flapSpeed="0.55s" />
      </div>
      <div className="absolute top-[48%] right-[6%] opacity-55 animate-float-dream" style={{ animationDelay: '-4s' }}>
        <ButterflySvg id="bg-s3" size={58} palette="midnights" flapSpeed="0.6s" />
      </div>
      <div className="absolute top-[65%] left-[7%] opacity-50 animate-float-dream" style={{ animationDelay: '-1.5s' }}>
        <ButterflySvg id="bg-s4" size={52} palette="speaknow" flapSpeed="0.52s" />
      </div>
      <div className="absolute top-[82%] right-[7%] opacity-55 animate-float-dream" style={{ animationDelay: '-3.5s' }}>
        <ButterflySvg id="bg-s5" size={54} palette="folklore" flapSpeed="0.56s" />
      </div>
      <div className="absolute bottom-[3%] left-[10%] opacity-60 animate-float-dream" style={{ animationDelay: '-2s' }}>
        <ButterflySvg id="bg-s6" size={52} palette="fearless" flapSpeed="0.5s" />
      </div>
    </div>
  );
};
