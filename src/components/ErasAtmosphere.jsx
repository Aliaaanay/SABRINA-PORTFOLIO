import { useEffect, useRef } from 'react';

const BUTTERFLY_PALETTES = {
  lover: {
    upperStart: '#EC4899',
    upperEnd: '#A855F7',
    lowerStart: '#F43F5E',
    lowerEnd: '#D8B4FE',
    accent: '#FFF1F2',
    body: '#4C1D95',
    glow: 'rgba(236, 72, 153, 0.35)',
  },
  sky1989: {
    upperStart: '#0EA5E9',
    upperEnd: '#6366F1',
    lowerStart: '#38BDF8',
    lowerEnd: '#BAE6FD',
    accent: '#F0F9FF',
    body: '#1E3A8A',
    glow: 'rgba(14, 165, 233, 0.32)',
  },
  midnights: {
    upperStart: '#7C3AED',
    upperEnd: '#4F46E5',
    lowerStart: '#8B5CF6',
    lowerEnd: '#A5B4FC',
    accent: '#EEF2FF',
    body: '#1E1B4B',
    glow: 'rgba(124, 58, 237, 0.35)',
  },
  fearless: {
    upperStart: '#F59E0B',
    upperEnd: '#EC4899',
    lowerStart: '#FBBF24',
    lowerEnd: '#FBCFE8',
    accent: '#FFFBEB',
    body: '#78350F',
    glow: 'rgba(245, 158, 11, 0.32)',
  },
  speaknow: {
    upperStart: '#9333EA',
    upperEnd: '#DB2777',
    lowerStart: '#C084FC',
    lowerEnd: '#F9A8D4',
    accent: '#FAF5FF',
    body: '#3B0764',
    glow: 'rgba(147, 51, 234, 0.35)',
  },
  folklore: {
    upperStart: '#10B981',
    upperEnd: '#8B5CF6',
    lowerStart: '#6EE7B7',
    lowerEnd: '#DDD6FE',
    accent: '#ECFDF5',
    body: '#064E3B',
    glow: 'rgba(16, 185, 129, 0.30)',
  },
};

const ButterflySvg = ({ id, size = 46, palette = 'lover', flapSpeed = '0.44s' }) => {
  const colors = BUTTERFLY_PALETTES[palette] || BUTTERFLY_PALETTES.lover;
  const gradTopId = `bf-top-${id}`;
  const gradBotId = `bf-bot-${id}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="-48 -42 96 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        '--flap-speed': flapSpeed,
        filter: `drop-shadow(0 6px 14px ${colors.glow})`,
      }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradTopId} x1="-40" y1="-36" x2="0" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={colors.upperStart} stopOpacity="0.96" />
          <stop offset="100%" stopColor={colors.upperEnd} stopOpacity="0.80" />
        </linearGradient>
        <linearGradient id={gradBotId} x1="-28" y1="2" x2="0" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={colors.lowerStart} stopOpacity="0.92" />
          <stop offset="100%" stopColor={colors.lowerEnd} stopOpacity="0.72" />
        </linearGradient>
      </defs>

      {/* Left Wing Pair */}
      <g className="butterfly-wing-left">
        <path
          d="M -2 -3 C -15 -34, -44 -31, -41 -9 C -40 5, -19 9, -2 2 Z"
          fill={`url(#${gradTopId})`}
          stroke={colors.accent}
          strokeWidth="1.1"
        />
        <circle cx="-24" cy="-14" r="4.5" fill={colors.accent} fillOpacity="0.65" />
        <circle cx="-32" cy="-7" r="2.3" fill={colors.accent} fillOpacity="0.75" />
        <path
          d="M -2 3 C -17 6, -33 16, -26 29 C -19 38, -7 27, -2 10 Z"
          fill={`url(#${gradBotId})`}
          stroke={colors.accent}
          strokeWidth="1"
        />
        <circle cx="-16" cy="19" r="2.5" fill={colors.accent} fillOpacity="0.55" />
      </g>

      {/* Right Wing Pair */}
      <g className="butterfly-wing-right">
        <path
          d="M 2 -3 C 15 -34, 44 -31, 41 -9 C 40 5, 19 9, 2 2 Z"
          fill={`url(#${gradTopId})`}
          stroke={colors.accent}
          strokeWidth="1.1"
        />
        <circle cx="24" cy="-14" r="4.5" fill={colors.accent} fillOpacity="0.65" />
        <circle cx="32" cy="-7" r="2.3" fill={colors.accent} fillOpacity="0.75" />
        <path
          d="M 2 3 C 17 6, 33 16, 26 29 C 19 38, 7 27, 2 10 Z"
          fill={`url(#${gradBotId})`}
          stroke={colors.accent}
          strokeWidth="1"
        />
        <circle cx="16" cy="19" r="2.5" fill={colors.accent} fillOpacity="0.55" />
      </g>

      {/* Body & Antennae */}
      <ellipse cx="0" cy="-2" rx="2.3" ry="6.2" fill={colors.body} />
      <ellipse cx="0" cy="8.5" rx="1.7" ry="7.8" fill={colors.body} fillOpacity="0.92" />
      <circle cx="0" cy="-9.5" r="2.4" fill={colors.body} />
      <path
        d="M -1 -10.5 Q -6.5 -20 -12 -21 M 1 -10.5 Q 6.5 -20 12 -21"
        stroke={colors.body}
        strokeWidth="1.1"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="-12" cy="-21" r="1.3" fill={colors.upperStart} />
      <circle cx="12" cy="-21" r="1.3" fill={colors.upperStart} />
    </svg>
  );
};

// Lightweight 60fps HTML5 Canvas for falling petals, bokeh glow orbs, & twinkling diamond stars
const ErasParticleCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animationId = null;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const PETAL_COLORS = [
      'rgba(244, 114, 182, 0.55)',
      'rgba(192, 132, 252, 0.52)',
      'rgba(251, 113, 133, 0.48)',
      'rgba(125, 211, 252, 0.52)',
      'rgba(253, 224, 71, 0.50)',
      'rgba(251, 207, 232, 0.65)',
    ];

    const BOKEH_COLORS = [
      'rgba(236, 72, 153, 0.16)',
      'rgba(139, 92, 246, 0.16)',
      'rgba(56, 189, 248, 0.16)',
      'rgba(251, 191, 36, 0.15)',
    ];

    // Falling Lover Petals
    const petals = Array.from({ length: 28 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 4 + Math.random() * 6,
      vx: -0.35 + Math.random() * 0.7,
      vy: 0.45 + Math.random() * 0.85,
      rot: Math.random() * Math.PI * 2,
      vRot: -0.02 + Math.random() * 0.04,
      swayOffset: Math.random() * Math.PI * 2,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    }));

    // Floating Luminous Bokeh Spheres
    const bokeh = Array.from({ length: 24 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 12 + Math.random() * 28,
      vy: -(0.18 + Math.random() * 0.35),
      vx: -0.15 + Math.random() * 0.3,
      color: BOKEH_COLORS[Math.floor(Math.random() * BOKEH_COLORS.length)],
    }));

    // Twinkling 4-point Stars
    const stars = Array.from({ length: 32 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 3 + Math.random() * 5,
      phase: Math.random() * Math.PI * 2,
      speed: 0.025 + Math.random() * 0.03,
      color: Math.random() > 0.5 ? '#A855F7' : '#EC4899',
    }));

    let tick = 0;

    const drawFourPointStar = (cx, cy, size, alpha, color) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.quadraticCurveTo(0, 0, size, 0);
      ctx.quadraticCurveTo(0, 0, 0, size);
      ctx.quadraticCurveTo(0, 0, -size, 0);
      ctx.quadraticCurveTo(0, 0, 0, -size);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      tick += 0.02;
      ctx.clearRect(0, 0, width, height);

      // Draw rising bokeh orbs
      for (let i = 0; i < bokeh.length; i++) {
        const b = bokeh[i];
        b.y += b.vy;
        b.x += b.vx + Math.sin(tick + i) * 0.12;
        if (b.y < -b.r * 2) b.y = height + b.r * 2;
        if (b.x > width + b.r) b.x = -b.r;
        if (b.x < -b.r) b.x = width + b.r;

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = b.color;
        ctx.fill();
      }

      // Draw falling Lover cherry/rose petals
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.x += p.vx + Math.sin(tick * 1.4 + p.swayOffset) * 0.45;
        p.y += p.vy;
        p.rot += p.vRot;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw twinkling Eras diamond stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.phase += s.speed;
        const alpha = 0.25 + ((Math.sin(s.phase) + 1) / 2) * 0.65;
        drawFourPointStar(s.x, s.y, s.size, alpha, s.color);
      }

      animationId = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[2]"
      aria-hidden="true"
    />
  );
};

// Viewport-wide continuous flying butterflies + ambient sparkles across scroll
export const ErasFixedOverlay = () => {
  const flyingButterflies = [
    { id: 'f1', top: '8%', direction: 'ltr', duration: '21s', delay: '-4s', size: 52, palette: 'lover', flap: '0.38s', opacity: 'opacity-90' },
    { id: 'f2', top: '20%', direction: 'rtl', duration: '25s', delay: '-11s', size: 46, palette: 'sky1989', flap: '0.44s', opacity: 'opacity-85' },
    { id: 'f3', top: '34%', direction: 'ltr', duration: '23s', delay: '-16s', size: 56, palette: 'speaknow', flap: '0.40s', opacity: 'opacity-90' },
    { id: 'f4', top: '48%', direction: 'rtl', duration: '22s', delay: '-7s', size: 44, palette: 'fearless', flap: '0.37s', opacity: 'opacity-85' },
    { id: 'f5', top: '62%', direction: 'ltr', duration: '27s', delay: '-19s', size: 50, palette: 'midnights', flap: '0.46s', opacity: 'opacity-85' },
    { id: 'f6', top: '75%', direction: 'rtl', duration: '24s', delay: '-3s', size: 48, palette: 'folklore', flap: '0.42s', opacity: 'opacity-90' },
    { id: 'f7', top: '88%', direction: 'ltr', duration: '26s', delay: '-13s', size: 44, palette: 'lover', flap: '0.40s', opacity: 'opacity-85' },
    { id: 'f8', top: '42%', direction: 'rtl', duration: '29s', delay: '-22s', size: 40, palette: 'sky1989', flap: '0.45s', opacity: 'opacity-80' },
  ];

  const marginOrbitButterflies = [
    { id: 'o1', pos: 'top-[15%] left-[2%]', orbit: '8.5s', delay: '0s', size: 48, palette: 'lover', flap: '0.40s' },
    { id: 'o2', pos: 'top-[28%] right-[2%]', orbit: '10s', delay: '-3s', size: 54, palette: 'sky1989', flap: '0.44s' },
    { id: 'o3', pos: 'top-[52%] left-[1.8%]', orbit: '9.5s', delay: '-5s', size: 46, palette: 'midnights', flap: '0.39s' },
    { id: 'o4', pos: 'top-[68%] right-[2.2%]', orbit: '11s', delay: '-2s', size: 52, palette: 'fearless', flap: '0.43s' },
    { id: 'o5', pos: 'bottom-[6%] left-[3%]', orbit: '9s', delay: '-4s', size: 54, palette: 'speaknow', flap: '0.41s' },
    { id: 'o6', pos: 'bottom-[10%] right-[3.5%]', orbit: '10.5s', delay: '-6s', size: 48, palette: 'folklore', flap: '0.45s' },
  ];

  const ambientParticles = [
    { top: '6%', left: '10%', char: '✦', color: 'text-[#EC4899]/80', size: 'text-xl', delay: '0s' },
    { top: '14%', right: '14%', char: '✧', color: 'text-[#8B5CF6]/80', size: 'text-2xl', delay: '1.1s' },
    { top: '24%', left: '5%', char: '♪', color: 'text-[#0EA5E9]/75', size: 'text-xl', delay: '2.2s' },
    { top: '34%', right: '7%', char: '✿', color: 'text-[#EC4899]/65', size: 'text-lg', delay: '0.7s' },
    { top: '46%', left: '9%', char: '✧', color: 'text-[#9333EA]/80', size: 'text-2xl', delay: '1.6s' },
    { top: '54%', right: '10%', char: '♫', color: 'text-[#F43F5E]/75', size: 'text-xl', delay: '2.7s' },
    { top: '68%', left: '6%', char: '❀', color: 'text-[#10B981]/70', size: 'text-lg', delay: '0.9s' },
    { top: '78%', right: '8%', char: '✦', color: 'text-[#F59E0B]/80', size: 'text-xl', delay: '2.0s' },
    { top: '88%', left: '16%', char: '✧', color: 'text-[#EC4899]/80', size: 'text-lg', delay: '1.3s' },
    { top: '92%', right: '18%', char: '♪', color: 'text-[#8B5CF6]/80', size: 'text-xl', delay: '0.4s' },
  ];

  return (
    <>
      {/* Layer 1: Background Glow Blobs & Atmospheric Sparkles (Refined Silk Blush, Champagne & Soft Lilac) */}
      <div className="bg-mesh-aurora">
        <div className="absolute -top-24 -right-24 w-[620px] h-[620px] bg-gradient-to-br from-[#F472B6]/22 via-[#FDA4AF]/20 to-[#FDE68A]/18 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute top-[25%] -left-24 w-[580px] h-[580px] bg-gradient-to-tr from-[#FBCFE8]/25 via-[#BAE6FD]/22 to-[#E9D5FF]/22 rounded-full blur-[110px]"></div>
        <div className="absolute bottom-[-8%] right-[-8%] w-[640px] h-[640px] bg-gradient-to-tl from-[#FDBA74]/22 via-[#F472B6]/20 to-[#F5D0FE]/22 rounded-full blur-[110px]"></div>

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

      {/* Layer 2: 60fps Falling Petals, Luminous Bokeh & Stars Canvas */}
      <ErasParticleCanvas />

      {/* Layer 3: Real Animated Butterflies Fluttering & Flying Behind Main Content Layer (Never blocking text) */}
      <div className="fixed inset-0 pointer-events-none z-[4] overflow-hidden">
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
            className={`hidden md:block absolute ${bf.pos} opacity-85 animate-butterfly-orbit`}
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

// Full-document Scroll Backdrop: Rich Watercolor Bands, Celestial Rings, & Decorative Butterflies Down Every Section
export const ErasScrollBackdrop = () => {
  const eraBands = [
    { pos: 'top-[2%] left-[-8%]', size: 'w-[560px] h-[560px]', grad: 'from-[#F472B6]/24 via-[#FBCFE8]/26 to-transparent' },
    { pos: 'top-[8%] right-[-6%]', size: 'w-[520px] h-[520px]', grad: 'from-[#D8B4FE]/22 via-[#FDA4AF]/22 to-transparent' },
    { pos: 'top-[19%] right-[-10%]', size: 'w-[580px] h-[580px]', grad: 'from-[#7DD3FC]/22 via-[#FBCFE8]/24 to-transparent' },
    { pos: 'top-[24%] left-[-8%]', size: 'w-[500px] h-[500px]', grad: 'from-[#F472B6]/20 via-[#BAE6FD]/22 to-transparent' },
    { pos: 'top-[36%] left-[-6%]', size: 'w-[600px] h-[600px]', grad: 'from-[#F9A8D4]/24 via-[#E9D5FF]/22 to-transparent' },
    { pos: 'top-[42%] right-[-8%]', size: 'w-[560px] h-[560px]', grad: 'from-[#C084FC]/18 via-[#F472B6]/22 to-transparent' },
    { pos: 'top-[54%] right-[-6%]', size: 'w-[620px] h-[620px]', grad: 'from-[#FBCFE8]/26 via-[#FDE68A]/20 to-transparent' },
    { pos: 'top-[62%] left-[-10%]', size: 'w-[540px] h-[540px]', grad: 'from-[#F5D0FE]/24 via-[#BAE6FD]/20 to-transparent' },
    { pos: 'top-[72%] left-[-6%]', size: 'w-[580px] h-[580px]', grad: 'from-[#FDA4AF]/22 via-[#A7F3D0]/20 to-transparent' },
    { pos: 'top-[79%] right-[-8%]', size: 'w-[560px] h-[560px]', grad: 'from-[#FDBA74]/22 via-[#FBCFE8]/24 to-transparent' },
    { pos: 'top-[88%] left-[-6%]', size: 'w-[600px] h-[600px]', grad: 'from-[#FBBF24]/20 via-[#F472B6]/22 to-transparent' },
    { pos: 'bottom-0 right-[-6%]', size: 'w-[640px] h-[540px]', grad: 'from-[#F472B6]/24 via-[#D8B4FE]/22 to-transparent' },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Continuous Color Watercolor Blobs at Every Scroll Section */}
      {eraBands.map((band, idx) => (
        <div
          key={idx}
          className={`absolute ${band.pos} ${band.size} bg-gradient-to-br ${band.grad} rounded-full blur-[85px]`}
        />
      ))}

      {/* Decorative Orbital Ring Halos */}
      <div className="absolute top-[16%] left-[3%] w-44 h-44 rounded-full border border-dashed border-[#EC4899]/30 animate-spin" style={{ animationDuration: '45s' }} />
      <div className="absolute top-[46%] right-[3%] w-56 h-56 rounded-full border border-dashed border-[#8B5CF6]/30 animate-spin" style={{ animationDuration: '60s' }} />
      <div className="absolute top-[74%] left-[4%] w-48 h-48 rounded-full border border-dashed border-[#10B981]/25 animate-spin" style={{ animationDuration: '50s' }} />

      {/* Flowing Decorative Curved Ribbons Down Both Edges */}
      <svg
        className="w-full h-full opacity-65"
        preserveAspectRatio="none"
        viewBox="0 0 1440 4800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="ribbon-left" x1="0" y1="0" x2="0" y2="4800" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EC4899" stopOpacity="0.45" />
            <stop offset="25%" stopColor="#0EA5E9" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.45" />
            <stop offset="75%" stopColor="#10B981" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="ribbon-right" x1="1440" y1="0" x2="1440" y2="4800" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9333EA" stopOpacity="0.45" />
            <stop offset="30%" stopColor="#4F46E5" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#EC4899" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        <path
          d="M -20 120 C 260 360, -40 720, 180 1080 C 380 1400, -30 1850, 160 2250 C 350 2640, -60 3020, 170 3450 C 370 3840, 20 4280, 180 4760"
          stroke="url(#ribbon-left)"
          strokeWidth="3.5"
          strokeDasharray="12 10"
        />
        <path
          d="M 1460 220 C 1180 480, 1480 860, 1260 1220 C 1060 1560, 1490 1980, 1280 2420 C 1090 2800, 1460 3260, 1250 3680 C 1070 4040, 1440 4420, 1270 4780"
          stroke="url(#ribbon-right)"
          strokeWidth="3.5"
          strokeDasharray="12 10"
        />
      </svg>

      {/* Extra Larger Fluttering Butterflies Nestled in Section Gaps */}
      <div className="absolute top-[11%] right-[7%] opacity-75 animate-float-dream">
        <ButterflySvg id="bg-s1" size={64} palette="lover" flapSpeed="0.52s" />
      </div>
      <div className="absolute top-[27%] left-[5%] opacity-70 animate-float-dream" style={{ animationDelay: '-2.5s' }}>
        <ButterflySvg id="bg-s2" size={58} palette="sky1989" flapSpeed="0.49s" />
      </div>
      <div className="absolute top-[43%] right-[5%] opacity-75 animate-float-dream" style={{ animationDelay: '-4s' }}>
        <ButterflySvg id="bg-s3" size={66} palette="midnights" flapSpeed="0.54s" />
      </div>
      <div className="absolute top-[59%] left-[6%] opacity-70 animate-float-dream" style={{ animationDelay: '-1.5s' }}>
        <ButterflySvg id="bg-s4" size={60} palette="speaknow" flapSpeed="0.48s" />
      </div>
      <div className="absolute top-[75%] right-[6%] opacity-75 animate-float-dream" style={{ animationDelay: '-3.5s' }}>
        <ButterflySvg id="bg-s5" size={62} palette="folklore" flapSpeed="0.51s" />
      </div>
      <div className="absolute bottom-[3%] left-[9%] opacity-80 animate-float-dream" style={{ animationDelay: '-2s' }}>
        <ButterflySvg id="bg-s6" size={60} palette="fearless" flapSpeed="0.47s" />
      </div>
    </div>
  );
};
