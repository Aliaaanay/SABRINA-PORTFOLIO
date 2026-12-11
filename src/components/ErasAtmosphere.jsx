import { useEffect, useRef } from 'react';

/* ─── ETHEREAL PALETTE DEFINITIONS FOR DELICATE TRANSLUCENT BUTTERFLIES ─── */
const BUTTERFLY_PALETTES = {
  blush: {
    upperTop: '#F8E8EE',
    upperBot: '#DFB6C6',
    lowerTop: '#F2D7E3',
    lowerBot: '#C4849C',
    vein: '#9E5D77',
    body: '#4A3152',
    glow: 'rgba(196, 132, 156, 0.25)',
  },
  lavender: {
    upperTop: '#F2ECFB',
    upperBot: '#CFC0EA',
    lowerTop: '#E4DCF4',
    lowerBot: '#A894CE',
    vein: '#77609E',
    body: '#3C284C',
    glow: 'rgba(168, 148, 206, 0.25)',
  },
  pearl: {
    upperTop: '#FFFFFF',
    upperBot: '#EAE1F2',
    lowerTop: '#FBF8FA',
    lowerBot: '#D6BECA',
    vein: '#8E6F88',
    body: '#4B3657',
    glow: 'rgba(255, 255, 255, 0.45)',
  },
  plum: {
    upperTop: '#E8DFF2',
    upperBot: '#A584AE',
    lowerTop: '#DFC5D4',
    lowerBot: '#6E4B7E',
    vein: '#5B4268',
    body: '#241630',
    glow: 'rgba(91, 66, 104, 0.22)',
  },
  moonlight: {
    upperTop: '#FDFBF7',
    upperBot: '#EADBE3',
    lowerTop: '#EFEAF8',
    lowerBot: '#C7B6D9',
    vein: '#947AA4',
    body: '#3A2847',
    glow: 'rgba(232, 223, 245, 0.38)',
  },
};

/* ─── ETHEREAL TRANSLUCENT BUTTERFLY SVG WITH SERENE WING FLAPS ─── */
const EtherealButterflySVG = ({
  variant = 'blush',
  size = 28,
  wingSpeed = '0.88s',
  opacity = 0.42,
  idSuffix = '1',
}) => {
  const p = BUTTERFLY_PALETTES[variant] || BUTTERFLY_PALETTES.blush;
  const gUp = `eth-up-${variant}-${idSuffix}`;
  const gLow = `eth-low-${variant}-${idSuffix}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 54"
      fill="none"
      style={{
        opacity,
        filter: `drop-shadow(0 3px 8px ${p.glow})`,
      }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gUp} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={p.upperTop} stopOpacity="0.88" />
          <stop offset="100%" stopColor={p.upperBot} stopOpacity="0.62" />
        </linearGradient>
        <linearGradient id={gLow} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={p.lowerTop} stopOpacity="0.82" />
          <stop offset="100%" stopColor={p.lowerBot} stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {/* Left Wing Pair */}
      <g
        style={{
          transformOrigin: '30px 26px',
          animation: `butterflyWingLeft ${wingSpeed} ease-in-out infinite`,
        }}
      >
        <path
          d="M29 24C21 10 8 4 4 11C1 17 7 26 26 27Z"
          fill={`url(#${gUp})`}
          stroke={p.vein}
          strokeOpacity="0.35"
          strokeWidth="0.6"
        />
        <path
          d="M28 28C16 28 8 36 12 43C16 49 25 41 29 31Z"
          fill={`url(#${gLow})`}
          stroke={p.vein}
          strokeOpacity="0.3"
          strokeWidth="0.55"
        />
        <path
          d="M26 24C19 18 13 13 9 12"
          stroke={p.vein}
          strokeOpacity="0.28"
          strokeWidth="0.5"
          strokeLinecap="round"
        />
        <circle cx="13" cy="14" r="1.4" fill="#FFFFFF" fillOpacity="0.65" />
      </g>

      {/* Right Wing Pair */}
      <g
        style={{
          transformOrigin: '30px 26px',
          animation: `butterflyWingRight ${wingSpeed} ease-in-out infinite`,
        }}
      >
        <path
          d="M31 24C39 10 52 4 56 11C59 17 53 26 34 27Z"
          fill={`url(#${gUp})`}
          stroke={p.vein}
          strokeOpacity="0.35"
          strokeWidth="0.6"
        />
        <path
          d="M32 28C44 28 52 36 48 43C44 49 35 41 31 31Z"
          fill={`url(#${gLow})`}
          stroke={p.vein}
          strokeOpacity="0.3"
          strokeWidth="0.55"
        />
        <path
          d="M34 24C41 18 47 13 51 12"
          stroke={p.vein}
          strokeOpacity="0.28"
          strokeWidth="0.5"
          strokeLinecap="round"
        />
        <circle cx="47" cy="14" r="1.4" fill="#FFFFFF" fillOpacity="0.65" />
      </g>

      {/* Graceful Slender Body & Delicate Antennae */}
      <ellipse cx="30" cy="27.5" rx="1.4" ry="8.5" fill={p.body} fillOpacity="0.7" />
      <circle cx="30" cy="18" r="1.7" fill={p.body} fillOpacity="0.72" />
      <path
        d="M29.4 16.5C27.8 13 25.5 11.4 24 11.5"
        stroke={p.body}
        strokeOpacity="0.52"
        strokeWidth="0.7"
        strokeLinecap="round"
      />
      <path
        d="M30.6 16.5C32.2 13 34.5 11.4 36 11.5"
        stroke={p.body}
        strokeOpacity="0.52"
        strokeWidth="0.7"
        strokeLinecap="round"
      />
    </svg>
  );
};

/* ─── MINIMALIST TRANSLUCENT HEART ORNAMENT ─── */
const MinimalHeartSVG = ({
  size = 14,
  color = '#C4849C',
  filled = false,
  opacity = 0.24,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={filled ? color : 'none'}
    fillOpacity={filled ? opacity : 0}
    stroke={color}
    strokeOpacity={filled ? opacity * 1.15 : opacity * 1.35}
    strokeWidth="1.25"
    aria-hidden="true"
  >
    <path
      d="M12 20.4C12 20.4 4.2 15.1 4.2 9.4C4.2 6.7 6.3 4.8 8.7 4.8C10.3 4.8 11.5 5.6 12 6.7C12.5 5.6 13.7 4.8 15.3 4.8C17.7 4.8 19.8 6.7 19.8 9.4C19.8 15.1 12 20.4 12 20.4Z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* ─── TINY CELESTIAL FOUR-POINT STAR WITH SUBTLE GLOW ─── */
const TinyCelestialStar = ({
  top,
  left,
  size = 10,
  color = '#C4849C',
  delay = '0s',
  duration = '6.5s',
  opacity = 0.36,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={color}
    style={{
      top,
      left,
      opacity,
      animationDelay: delay,
      animationDuration: duration,
      filter: `drop-shadow(0 0 4px ${color})`,
    }}
    className="absolute animate-twinkle"
    aria-hidden="true"
  >
    <path d="M12 1L14.1 9.9L23 12L14.1 14.1L12 23L9.9 14.1L1 12L9.9 9.9Z" />
  </svg>
);

/* ─── GLIDING ETHEREAL BUTTERFLY PATHS (SLOW, NATURAL, NON-INTRUSIVE) ─── */
const ETHEREAL_GLIDE_BUTTERFLIES = [
  {
    id: 'g1',
    direction: 'ltr',
    variant: 'blush',
    size: 28,
    opacity: 0.4,
    startTop: '14%',
    duration: '44s',
    delay: '0s',
    wingSpeed: '0.88s',
    flyY1: '-32px',
    flyY2: '28px',
    flyY3: '-18px',
    flyTilt: '-6deg',
  },
  {
    id: 'g2',
    direction: 'rtl',
    variant: 'lavender',
    size: 25,
    opacity: 0.36,
    startTop: '38%',
    duration: '50s',
    delay: '12s',
    wingSpeed: '0.96s',
    flyY1: '24px',
    flyY2: '-28px',
    flyY3: '14px',
    flyTilt: '7deg',
  },
  {
    id: 'g3',
    direction: 'ltr',
    variant: 'pearl',
    size: 24,
    opacity: 0.42,
    startTop: '68%',
    duration: '46s',
    delay: '22s',
    wingSpeed: '0.92s',
    flyY1: '-24px',
    flyY2: '34px',
    flyY3: '-20px',
    flyTilt: '-5deg',
  },
  {
    id: 'g4',
    direction: 'rtl',
    variant: 'moonlight',
    size: 30,
    opacity: 0.34,
    startTop: '84%',
    duration: '54s',
    delay: '6s',
    wingSpeed: '1.05s',
    flyY1: '-26px',
    flyY2: '20px',
    flyY3: '-28px',
    flyTilt: '6deg',
  },
];

/* ─── MARGIN-HOVERING BUTTERFLIES (STAY IN EDGES SO CONTENT STAYS PRISTINE) ─── */
const MARGIN_ORBIT_BUTTERFLIES = [
  { id: 'm1', top: '20%', left: '3%', variant: 'pearl', size: 25, opacity: 0.38, duration: '15s', delay: '0s', wing: '0.85s' },
  { id: 'm2', top: '52%', right: '3%', variant: 'plum', size: 24, opacity: 0.32, duration: '18s', delay: '3.5s', wing: '0.95s' },
  { id: 'm3', top: '76%', left: '4%', variant: 'blush', size: 26, opacity: 0.36, duration: '16s', delay: '2s', wing: '0.9s' },
  { id: 'm4', top: '28%', right: '4%', variant: 'lavender', size: 24, opacity: 0.34, duration: '17s', delay: '5s', wing: '1.0s' },
];

/* ─── SUBTLE FLOATING MINIMALIST HEARTS (NATURAL & TRANSPARENT) ─── */
const FLOATING_MINIMAL_HEARTS = [
  { id: 'h1', left: '6%', size: 13, color: '#C4849C', filled: false, opacity: 0.24, duration: '28s', delay: '0s', drift: '18px' },
  { id: 'h2', left: '16%', size: 11, color: '#9A86BA', filled: true, opacity: 0.16, duration: '34s', delay: '7s', drift: '-14px' },
  { id: 'h3', left: '32%', size: 12, color: '#C4849C', filled: false, opacity: 0.18, duration: '31s', delay: '14s', drift: '12px' },
  { id: 'h4', left: '68%', size: 11, color: '#8A73A8', filled: false, opacity: 0.2, duration: '29s', delay: '4s', drift: '-16px' },
  { id: 'h5', left: '84%', size: 14, color: '#C4849C', filled: true, opacity: 0.17, duration: '33s', delay: '11s', drift: '20px' },
  { id: 'h6', left: '93%', size: 12, color: '#9E5D77', filled: false, opacity: 0.22, duration: '27s', delay: '18s', drift: '-12px' },
  { id: 'h7', left: '48%', size: 10, color: '#B493C9', filled: true, opacity: 0.15, duration: '36s', delay: '9s', drift: '14px' },
];

/* ─── TINY CELESTIAL TWINKLING STARS ─── */
const CELESTIAL_STARS = [
  { top: '8%', left: '9%', size: 10, color: '#C4849C', delay: '0.2s', duration: '6.2s', opacity: 0.38 },
  { top: '14%', left: '91%', size: 11, color: '#9A86BA', delay: '1.6s', duration: '7.4s', opacity: 0.4 },
  { top: '27%', left: '5%', size: 8, color: '#9E5D77', delay: '2.8s', duration: '6.8s', opacity: 0.3 },
  { top: '42%', left: '95%', size: 9, color: '#C4849C', delay: '0.9s', duration: '7.8s', opacity: 0.35 },
  { top: '58%', left: '7%', size: 10, color: '#9A86BA', delay: '3.2s', duration: '6.5s', opacity: 0.34 },
  { top: '71%', left: '92%', size: 8, color: '#C4849C', delay: '1.8s', duration: '8.2s', opacity: 0.32 },
  { top: '86%', left: '11%', size: 11, color: '#8A73A8', delay: '2.5s', duration: '7.0s', opacity: 0.36 },
  { top: '92%', left: '88%', size: 9, color: '#9E5D77', delay: '0.6s', duration: '6.6s', opacity: 0.34 },
];

/* ─── WHISPERED CELESTIAL & ROMANTIC DETAILS ACROSS FULL PAGE HEIGHT ─── */
const PAGE_DEPTH_CHAPTERS = [
  { top: '6%', align: 'left', whisper: 'between dusk & daydream', glyph: 'crescent', parallaxRate: 0.03 },
  { top: '19%', align: 'right', whisper: 'subtle moonlight syntax', glyph: 'constellation', parallaxRate: -0.04 },
  { top: '33%', align: 'left', whisper: 'delicate architectures', glyph: 'rings', parallaxRate: 0.035 },
  { top: '48%', align: 'right', whisper: 'starlit algorithms', glyph: 'compass', parallaxRate: -0.03 },
  { top: '63%', align: 'left', whisper: 'crafted in quiet wonder', glyph: 'crescent', parallaxRate: 0.04 },
  { top: '78%', align: 'right', whisper: 'timeless craft • 2026', glyph: 'constellation', parallaxRate: -0.035 },
  { top: '91%', align: 'left', whisper: 'ethereal lover horizon', glyph: 'rings', parallaxRate: 0.025 },
];

/* ─── HIDDEN SUBTLE CELESTIAL SVG GLYPHS (DISCOVERED ON CLOSE LOOK) ─── */
const HiddenCelestialOrnament = ({ glyph = 'crescent' }) => {
  if (glyph === 'crescent') {
    return (
      <svg width="88" height="88" viewBox="0 0 88 88" fill="none" aria-hidden="true">
        <path
          d="M52 14C34.5 17 22 33 25 50.5C28 66.5 42 77 58 75C43 72.5 34 59 36.5 43.5C38.5 30.5 45.5 20.5 52 14Z"
          stroke="#9E5D77"
          strokeOpacity="0.22"
          strokeWidth="0.9"
          fill="#E4DCF4"
          fillOpacity="0.14"
        />
        <circle cx="62" cy="28" r="1.4" fill="#9E5D77" fillOpacity="0.32" />
        <circle cx="69" cy="40" r="1" fill="#5B4268" fillOpacity="0.26" />
      </svg>
    );
  }
  if (glyph === 'constellation') {
    return (
      <svg width="110" height="80" viewBox="0 0 110 80" fill="none" aria-hidden="true">
        <polyline
          points="12,56 38,34 64,46 92,18"
          stroke="#7E679F"
          strokeOpacity="0.2"
          strokeWidth="0.8"
          strokeDasharray="2 3"
        />
        <circle cx="12" cy="56" r="1.8" fill="#C4849C" fillOpacity="0.35" />
        <circle cx="38" cy="34" r="2.1" fill="#7E679F" fillOpacity="0.35" />
        <circle cx="64" cy="46" r="1.6" fill="#C4849C" fillOpacity="0.32" />
        <circle cx="92" cy="18" r="2.2" fill="#5B4268" fillOpacity="0.3" />
      </svg>
    );
  }
  if (glyph === 'compass') {
    return (
      <svg width="84" height="84" viewBox="0 0 84 84" fill="none" aria-hidden="true">
        <circle cx="42" cy="42" r="28" stroke="#9E5D77" strokeOpacity="0.16" strokeWidth="0.7" strokeDasharray="3 4" />
        <circle cx="42" cy="42" r="16" stroke="#7E679F" strokeOpacity="0.18" strokeWidth="0.6" />
        <path d="M42 8V76M8 42H76" stroke="#5B4268" strokeOpacity="0.14" strokeWidth="0.6" />
      </svg>
    );
  }
  return (
    <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-hidden="true">
      <ellipse
        cx="48"
        cy="48"
        rx="38"
        ry="18"
        transform="rotate(-24 48 48)"
        stroke="#9A86BA"
        strokeOpacity="0.2"
        strokeWidth="0.8"
      />
      <ellipse
        cx="48"
        cy="48"
        rx="28"
        ry="12"
        transform="rotate(18 48 48)"
        stroke="#C4849C"
        strokeOpacity="0.18"
        strokeWidth="0.7"
      />
      <circle cx="48" cy="48" r="2" fill="#9E5D77" fillOpacity="0.28" />
    </svg>
  );
};

/* ═════════════════════════════════════════════════════════════════════════════
 * 1. FIXED AMBIENT OVERLAY — SOFT MAGICAL DUST, MICRO STARS, HEARTS & BUTTERFLIES
 *    Guaranteed pointer-events-none & low z-index so text/UI stays sharp & clickable
 * ═════════════════════════════════════════════════════════════════════════════ */
export const ErasFixedOverlay = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seedParticles = () => {
      const dustColors = [
        '255, 255, 255',   // Pearl moonlight speck
        '242, 215, 227',   // Blush pink dust
        '228, 220, 244',   // Soft lavender mote
        '196, 132, 156',   // Dusty rose shimmer
        '154, 134, 186',   // Whisper violet
      ];
      const count = width < 768 ? 28 : 52;
      particles = Array.from({ length: count }, (_, idx) => {
        const isSoftOrb = idx % 7 === 0;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: isSoftOrb ? 2.4 + Math.random() * 2.2 : 0.7 + Math.random() * 1.4,
          vy: -(0.08 + Math.random() * 0.22),
          vx: (Math.random() - 0.5) * 0.14,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.008 + Math.random() * 0.015,
          baseAlpha: isSoftOrb ? 0.16 + Math.random() * 0.16 : 0.22 + Math.random() * 0.34,
          color: dustColors[idx % dustColors.length],
          isSoftOrb,
        };
      });
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const pt = particles[i];
        if (!prefersReducedMotion) {
          pt.phase += pt.twinkleSpeed;
          pt.y += pt.vy;
          pt.x += pt.vx + Math.sin(pt.phase) * 0.08;

          if (pt.y < -12) {
            pt.y = height + 12;
            pt.x = Math.random() * width;
          }
          if (pt.x > width + 12) pt.x = -12;
          if (pt.x < -12) pt.x = width + 12;
        }

        const pulse = 0.55 + 0.45 * Math.sin(pt.phase * 1.8);
        const alpha = pt.baseAlpha * pulse;

        if (pt.isSoftOrb) {
          const grad = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, pt.r * 5);
          grad.addColorStop(0, `rgba(${pt.color}, ${alpha})`);
          grad.addColorStop(0.45, `rgba(${pt.color}, ${alpha * 0.35})`);
          grad.addColorStop(1, `rgba(${pt.color}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r * 5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(${pt.color}, ${alpha})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
          ctx.fill();

          if (pt.r > 1.55) {
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.45})`;
            ctx.fillRect(pt.x - pt.r * 2, pt.y - 0.3, pt.r * 4, 0.6);
            ctx.fillRect(pt.x - 0.3, pt.y - pt.r * 2, 0.6, pt.r * 4);
          }
        }
      }

      if (!prefersReducedMotion && document.visibilityState === 'visible') {
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible' && !prefersReducedMotion && !animId) {
        animId = window.requestAnimationFrame(drawFrame);
      } else if (document.visibilityState !== 'visible' && animId) {
        window.cancelAnimationFrame(animId);
        animId = null;
      }
    };

    resize();
    seedParticles();
    drawFrame();

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (animId) window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden select-none z-[1]"
      aria-hidden="true"
    >
      {/* Ultra-Fine Ambient Moonlight Dust & Sparkle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Subtle Ethereal Edge Vignettes & Moonlight Wash */}
      <div
        className="absolute inset-x-0 top-0 h-44"
        style={{
          background:
            'radial-gradient(ellipse 70% 100% at 50% -20%, rgba(228, 220, 244, 0.55) 0%, rgba(248, 232, 238, 0.2) 55%, transparent 100%)',
        }}
      />

      {/* Tiny Twinkling Stars */}
      {CELESTIAL_STARS.map((star, idx) => (
        <TinyCelestialStar key={idx} {...star} />
      ))}

      {/* Subtle Minimalist Rising Hearts */}
      {FLOATING_MINIMAL_HEARTS.map((heart) => (
        <div
          key={heart.id}
          className="fixed bottom-0 animate-float-heart"
          style={{
            left: heart.left,
            animationDuration: heart.duration,
            animationDelay: heart.delay,
            '--heart-drift': heart.drift,
            '--heart-opacity': heart.opacity,
          }}
        >
          <MinimalHeartSVG
            size={heart.size}
            color={heart.color}
            filled={heart.filled}
            opacity={1}
          />
        </div>
      ))}

      {/* Quiet Margin-Hovering Ethereal Butterflies */}
      {MARGIN_ORBIT_BUTTERFLIES.map((b) => (
        <div
          key={b.id}
          className="hidden sm:block fixed animate-butterfly-orbit"
          style={{
            top: b.top,
            left: b.left,
            right: b.right,
            animationDuration: b.duration,
            animationDelay: b.delay,
          }}
        >
          <EtherealButterflySVG
            variant={b.variant}
            size={b.size}
            opacity={b.opacity}
            wingSpeed={b.wing}
            idSuffix={b.id}
          />
        </div>
      ))}

      {/* Slow Organic Cross-Canvas Ethereal Butterflies */}
      {ETHEREAL_GLIDE_BUTTERFLIES.map((b) => (
        <div
          key={b.id}
          className={`fixed ${b.direction === 'ltr' ? 'animate-fly-ltr' : 'animate-fly-rtl'}`}
          style={{
            top: b.startTop,
            animationDuration: b.duration,
            animationDelay: b.delay,
            '--fly-y1': b.flyY1,
            '--fly-y2': b.flyY2,
            '--fly-y3': b.flyY3,
            '--fly-tilt': b.flyTilt,
          }}
        >
          <EtherealButterflySVG
            variant={b.variant}
            size={b.size}
            opacity={b.opacity}
            wingSpeed={b.wingSpeed}
            idSuffix={b.id}
          />
        </div>
      ))}
    </div>
  );
};

/* ═════════════════════════════════════════════════════════════════════════════
 * 2. FULL-PAGE SCROLLING ETHEREAL BACKDROP — CONTINUOUS DREAMY MIST,
 *    SUBTLE PARALLAX CONSTELLATIONS & MYSTERIOUS MOONLIGHT WASH
 * ═════════════════════════════════════════════════════════════════════════════ */
export const ErasScrollBackdrop = () => {
  const parallaxRefs = useRef([]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    let ticking = false;

    const updateParallax = () => {
      const scrollY = window.scrollY || 0;
      parallaxRefs.current.forEach((el) => {
        if (!el) return;
        const rate = Number(el.dataset.parallax || 0);
        const offset = Math.round(scrollY * rate * 10) / 10;
        el.style.transform = `translate3d(0, ${offset}px, 0)`;
      });
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="fixed-scroll-canvas absolute inset-0 pointer-events-none overflow-hidden select-none z-0"
      aria-hidden="true"
    >
      {/* Continuous Dreamy Mist Gradient Bands Across Vertical Scroll */}
      <div
        className="w-full h-full"
        style={{
          backgroundImage: [
            'radial-gradient(circle 680px at 88% 8%, rgba(228, 220, 244, 0.56), transparent 65%)',
            'radial-gradient(circle 620px at 10% 16%, rgba(242, 215, 227, 0.50), transparent 65%)',
            'radial-gradient(circle 540px at 86% 32%, rgba(91, 66, 104, 0.065), transparent 68%)',
            'radial-gradient(circle 660px at 14% 46%, rgba(228, 220, 244, 0.48), transparent 68%)',
            'radial-gradient(circle 600px at 84% 62%, rgba(242, 215, 227, 0.46), transparent 68%)',
            'radial-gradient(circle 580px at 16% 78%, rgba(46, 28, 61, 0.055), transparent 66%)',
            'radial-gradient(circle 720px at 65% 94%, rgba(228, 220, 244, 0.52), transparent 68%)',
          ].join(', '),
        }}
      />

      {/* Faint Continuous Moonlight Arc Spanning Hero to Footer */}
      <svg
        className="hidden md:block absolute top-0 left-0 w-full h-full opacity-[0.34]"
        viewBox="0 0 1440 4200"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="etherealRibbonGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#C4849C" stopOpacity="0.22" />
            <stop offset="35%" stopColor="#9A86BA" stopOpacity="0.20" />
            <stop offset="68%" stopColor="#5B4268" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#C4849C" stopOpacity="0.22" />
          </linearGradient>
        </defs>
        <path
          d="M 110 180 C 420 540, 1280 680, 1340 1240 C 1390 1760, 120 1980, 140 2560 C 160 3140, 1290 3320, 1250 4020"
          stroke="url(#etherealRibbonGrad)"
          strokeWidth="1.2"
          strokeDasharray="4 10"
        />
        <path
          d="M 1310 300 C 1020 760, 180 960, 120 1560 C 70 2120, 1310 2420, 1260 3080 C 1220 3560, 320 3780, 220 4120"
          stroke="url(#etherealRibbonGrad)"
          strokeWidth="0.8"
          strokeOpacity="0.55"
        />
      </svg>

      {/* Hidden Subtle Celestial Glyphs & Whispered Coordinates with Parallax */}
      {PAGE_DEPTH_CHAPTERS.map((item, idx) => (
        <div
          key={item.whisper}
          ref={(el) => {
            parallaxRefs.current[idx] = el;
          }}
          data-parallax={item.parallaxRate}
          className={`hidden md:flex flex-col items-center gap-1.5 absolute will-change-transform ${
            item.align === 'right' ? 'right-6 lg:right-12 items-end' : 'left-6 lg:left-12 items-start'
          }`}
          style={{ top: item.top }}
        >
          <HiddenCelestialOrnament glyph={item.glyph} />
          <span className="font-serif italic text-[11px] tracking-[0.22em] text-[#5B4268]/30">
            ✦ {item.whisper}
          </span>
        </div>
      ))}
    </div>
  );
};
