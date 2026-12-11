import { useEffect, useRef } from 'react';
import {
  SabrinaButterfly,
  SecretConstellation,
  SignatureSparkle,
  RomanticHeart,
  CrescentMoon,
  SignatureRibbon,
} from './SabrinaSignatureAssets';

/* ─── SIGNATURE CROSS-CANVAS BUTTERFLIES (CLEAR, VARIED SIZES & DIRECTIONS) ─── */
const UNIVERSE_DRIFT_BUTTERFLIES = [
  {
    id: 'sb-drift-1',
    direction: 'ltr',
    variant: 'rose',
    size: 38,
    opacity: 0.88,
    startTop: '11%',
    duration: '36s',
    delay: '0s',
    wingSpeed: '0.88s',
  },
  {
    id: 'sb-drift-2',
    direction: 'rtl',
    variant: 'lavender',
    size: 34,
    opacity: 0.84,
    startTop: '34%',
    duration: '44s',
    delay: '10s',
    wingSpeed: '0.96s',
  },
  {
    id: 'sb-drift-3',
    direction: 'ltr',
    variant: 'moonlight',
    size: 32,
    opacity: 0.86,
    startTop: '62%',
    duration: '40s',
    delay: '19s',
    wingSpeed: '0.92s',
  },
  {
    id: 'sb-drift-4',
    direction: 'rtl',
    variant: 'plum',
    size: 36,
    opacity: 0.8,
    startTop: '82%',
    duration: '48s',
    delay: '6s',
    wingSpeed: '1.02s',
  },
];

/* ─── PERIPHERAL GUTTER BUTTERFLIES (FRAME CONTENT WITHOUT OVERLAPPING CARDS) ─── */
const PERIPHERAL_BUTTERFLIES = [
  { id: 'sb-edge-1', top: '18%', left: '2.5%', variant: 'rose', size: 42, opacity: 0.88, duration: '14s', delay: '0s', wing: '0.86s', tilt: 'rotate(12deg)' },
  { id: 'sb-edge-2', top: '44%', right: '2.5%', variant: 'lavender', size: 36, opacity: 0.84, duration: '17s', delay: '3s', wing: '0.94s', tilt: 'rotate(-14deg)' },
  { id: 'sb-edge-3', top: '69%', left: '3%', variant: 'moonlight', size: 38, opacity: 0.86, duration: '16s', delay: '1.5s', wing: '0.90s', tilt: 'rotate(8deg)' },
  { id: 'sb-edge-4', top: '85%', right: '3%', variant: 'plum', size: 34, opacity: 0.8, duration: '18s', delay: '4.5s', wing: '0.98s', tilt: 'rotate(-10deg)' },
];

/* ─── VISIBLE SPARKLING STARS (MIX OF ✦ ✧ AND CELESTIAL DIAMOND SPARKLES) ─── */
const VISIBLE_SPARKLE_STARS = [
  { type: 'svg', top: '7%', left: '7%', size: 17, color: '#FFFFFF', halo: 'rgba(196, 132, 156, 0.72)', stroke: '#9E5D77', opacity: 0.94, delay: '0.2s', duration: '4.8s' },
  { type: 'glyph', glyph: '✦', top: '13%', left: '92%', sizeClass: 'text-base', color: '#9E5D77', opacity: 0.78, delay: '1.1s', duration: '5.4s' },
  { type: 'svg', top: '24%', left: '4.5%', size: 13, color: '#E4DCF4', halo: 'rgba(91, 66, 104, 0.55)', stroke: '#5B4268', opacity: 0.86, delay: '2.4s', duration: '5.8s' },
  { type: 'glyph', glyph: '✧', top: '31%', left: '94%', sizeClass: 'text-sm', color: '#7E679F', opacity: 0.8, delay: '0.7s', duration: '6.0s' },
  { type: 'svg', top: '47%', left: '3.5%', size: 16, color: '#F8E8EE', halo: 'rgba(196, 132, 156, 0.65)', stroke: '#9E5D77', opacity: 0.9, delay: '1.8s', duration: '5.0s' },
  { type: 'svg', top: '54%', left: '95%', size: 18, color: '#FFFFFF', halo: 'rgba(154, 134, 186, 0.72)', stroke: '#5B4268', opacity: 0.92, delay: '2.9s', duration: '4.6s' },
  { type: 'glyph', glyph: '✦', top: '67%', left: '6.5%', sizeClass: 'text-sm', color: '#C4849C', opacity: 0.82, delay: '0.9s', duration: '5.5s' },
  { type: 'svg', top: '75%', left: '92.5%', size: 14, color: '#F2D7E3', halo: 'rgba(158, 93, 119, 0.6)', stroke: '#9E5D77', opacity: 0.88, delay: '2.0s', duration: '5.2s' },
  { type: 'glyph', glyph: '✧', top: '87%', left: '8%', sizeClass: 'text-base', color: '#5B4268', opacity: 0.74, delay: '1.4s', duration: '6.1s' },
  { type: 'svg', top: '91%', left: '90%', size: 16, color: '#FFFFFF', halo: 'rgba(196, 132, 156, 0.68)', stroke: '#9E5D77', opacity: 0.9, delay: '0.4s', duration: '4.9s' },
];

/* ─── ROMANTIC FLOATING HEARTS (♡ DUSTY PINK & SOFT LAVENDER LOVER ORNAMENTS) ─── */
const FLOATING_LOVER_HEARTS = [
  { id: 'lh-1', left: '5%', size: 17, color: '#C4849C', filled: false, opacity: 0.68, duration: '24s', delay: '0s', drift: '16px' },
  { id: 'lh-2', left: '15%', size: 14, color: '#9A86BA', filled: true, opacity: 0.56, duration: '29s', delay: '6s', drift: '-14px' },
  { id: 'lh-3', left: '29%', size: 15, color: '#D397AF', filled: false, opacity: 0.58, duration: '27s', delay: '13s', drift: '12px' },
  { id: 'lh-4', left: '70%', size: 14, color: '#8A73A8', filled: false, opacity: 0.62, duration: '25s', delay: '4s', drift: '-15px' },
  { id: 'lh-5', left: '85%', size: 18, color: '#C4849C', filled: true, opacity: 0.6, duration: '28s', delay: '10s', drift: '18px' },
  { id: 'lh-6', left: '94%', size: 15, color: '#9E5D77', filled: false, opacity: 0.66, duration: '23s', delay: '16s', drift: '-12px' },
  { id: 'lh-7', left: '51%', size: 13, color: '#B493C9', filled: true, opacity: 0.52, duration: '31s', delay: '8s', drift: '14px' },
];

/* ─── REPEATING SECRET CONSTELLATION CHAPTERS ACROSS FULL PAGE HEIGHT ─── */
const SECRET_CONSTELLATION_CHAPTERS = [
  {
    id: 'sc-hero',
    top: '4%',
    align: 'left',
    width: 215,
    moon: true,
    ribbon: false,
    note: 'secret note I — somewhere between imagination & innovation',
    parallaxRate: 0.025,
  },
  {
    id: 'sc-about',
    top: '21%',
    align: 'right',
    width: 195,
    moon: false,
    ribbon: true,
    note: 'secret note II — written in lavender logic & stardust',
    parallaxRate: -0.035,
  },
  {
    id: 'sc-skills',
    top: '42%',
    align: 'left',
    width: 205,
    moon: false,
    ribbon: false,
    note: 'secret note III — every algorithm carries quiet grace',
    parallaxRate: 0.03,
  },
  {
    id: 'sc-projects',
    top: '64%',
    align: 'right',
    width: 210,
    moon: true,
    ribbon: false,
    note: 'secret note IV — crafted under luna constellation',
    parallaxRate: -0.03,
  },
  {
    id: 'sc-contact',
    top: '85%',
    align: 'left',
    width: 200,
    moon: false,
    ribbon: true,
    note: "secret note V — sabrina's secret universe • 2026",
    parallaxRate: 0.025,
  },
];

/* ═════════════════════════════════════════════════════════════════════════════
 * 1. FIXED AMBIENT UNIVERSE OVERLAY
 *    Pearl Dust Particles + Cursor Proximity Sparkle + Visible Butterflies & ♡
 * ═════════════════════════════════════════════════════════════════════════════ */
export const ErasFixedOverlay = () => {
  const canvasRef = useRef(null);
  const cursorGlowRef = useRef(null);
  const pointerPosRef = useRef({ x: -999, y: -999, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const hasFinePointer =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(pointer: fine)').matches;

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
      const colors = [
        '255, 255, 255',  // Pearl White luster
        '248, 232, 238',  // Powder Pink shimmer
        '228, 220, 244',  // Soft Lavender dust
        '196, 132, 156',  // Dusty Rose mote
        '142, 115, 181',  // Muted Amethyst spark
      ];
      const count = width < 768 ? 24 : 46;
      particles = Array.from({ length: count }, (_, idx) => {
        const isPearlOrb = idx % 5 === 0;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: isPearlOrb ? 2.6 + Math.random() * 2.0 : 0.9 + Math.random() * 1.5,
          vy: -(0.1 + Math.random() * 0.24),
          vx: (Math.random() - 0.5) * 0.16,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.012 + Math.random() * 0.018,
          baseAlpha: isPearlOrb ? 0.34 + Math.random() * 0.24 : 0.32 + Math.random() * 0.4,
          color: colors[idx % colors.length],
          isPearlOrb,
        };
      });
    };

    const handlePointerMove = (e) => {
      pointerPosRef.current = { x: e.clientX, y: e.clientY, active: true };
      if (cursorGlowRef.current) {
        cursorGlowRef.current.style.transform = `translate3d(${e.clientX - 130}px, ${e.clientY - 130}px, 0)`;
        cursorGlowRef.current.style.opacity = '1';
      }
    };

    const handlePointerLeave = () => {
      pointerPosRef.current.active = false;
      if (cursorGlowRef.current) {
        cursorGlowRef.current.style.opacity = '0';
      }
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const pointer = pointerPosRef.current;

      for (let i = 0; i < particles.length; i += 1) {
        const pt = particles[i];
        if (!prefersReducedMotion) {
          pt.phase += pt.twinkleSpeed;
          pt.y += pt.vy;
          pt.x += pt.vx + Math.sin(pt.phase) * 0.1;

          if (pt.y < -14) {
            pt.y = height + 14;
            pt.x = Math.random() * width;
          }
          if (pt.x > width + 14) pt.x = -14;
          if (pt.x < -14) pt.x = width + 14;
        }

        // Subtle cursor-proximity sparkle awakening
        let proximityBoost = 0;
        if (pointer.active) {
          const dx = pt.x - pointer.x;
          const dy = pt.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 19600) {
            // Within 140px
            proximityBoost = (1 - Math.sqrt(distSq) / 140) * 0.42;
          }
        }

        const pulse = 0.58 + 0.42 * Math.sin(pt.phase * 1.9);
        const alpha = Math.min(0.95, pt.baseAlpha * pulse + proximityBoost);

        if (pt.isPearlOrb) {
          // Pearl droplet sheen
          const grad = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, pt.r * 3.8);
          grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
          grad.addColorStop(0.45, `rgba(${pt.color}, ${alpha * 0.55})`);
          grad.addColorStop(1, `rgba(${pt.color}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r * 3.8, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.96, alpha + 0.15)})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r * 0.52, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(${pt.color}, ${alpha})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
          ctx.fill();

          if (pt.r > 1.45 || proximityBoost > 0.12) {
            const arm = pt.r * (proximityBoost > 0.12 ? 3.2 : 2.3);
            ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.92, alpha * 0.72)})`;
            ctx.fillRect(pt.x - arm, pt.y - 0.4, arm * 2, 0.8);
            ctx.fillRect(pt.x - 0.4, pt.y - arm, 0.8, arm * 2);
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
    if (hasFinePointer) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      document.addEventListener('mouseleave', handlePointerLeave);
    }

    return () => {
      if (animId) window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (hasFinePointer) {
        window.removeEventListener('pointermove', handlePointerMove);
        document.removeEventListener('mouseleave', handlePointerLeave);
      }
    };
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden select-none z-[2]"
      aria-hidden="true"
    >
      {/* Subtle Cursor Moonlight Aura (Desktop Pointer Micro-Interaction) */}
      <div
        ref={cursorGlowRef}
        className="hidden md:block fixed top-0 left-0 w-[260px] h-[260px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(255,255,255,0.42) 0%, rgba(242,215,227,0.22) 38%, rgba(228,220,244,0.10) 62%, transparent 76%)',
        }}
      />

      {/* Luminous Pearl Dust & Interactive Starlight Particles */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Visible Sparkling Stars (✦, ✧ & Signature Diamond Sparkles) */}
      {VISIBLE_SPARKLE_STARS.map((star, idx) =>
        star.type === 'glyph' ? (
          <span
            key={`glyph-star-${idx}`}
            className={`absolute animate-twinkle font-serif ${star.sizeClass}`}
            style={{
              top: star.top,
              left: star.left,
              color: star.color,
              opacity: star.opacity,
              animationDelay: star.delay,
              animationDuration: star.duration,
              textShadow: `0 0 8px rgba(255,255,255,0.85), 0 0 12px ${star.color}`,
            }}
          >
            {star.glyph}
          </span>
        ) : (
          <SignatureSparkle
            key={`svg-star-${idx}`}
            size={star.size}
            color={star.color}
            haloColor={star.halo}
            strokeColor={star.stroke}
            opacity={star.opacity}
            delay={star.delay}
            duration={star.duration}
            className="absolute"
            style={{ top: star.top, left: star.left }}
          />
        )
      )}

      {/* Visible Romantic Minimalist Lover Hearts */}
      {FLOATING_LOVER_HEARTS.map((heart) => (
        <div
          key={heart.id}
          className="fixed bottom-0 animate-float-heart"
          style={{
            left: heart.left,
            animationDuration: heart.duration,
            animationDelay: heart.delay,
            '--heart-duration': heart.duration,
            '--heart-drift': heart.drift,
            '--heart-opacity': heart.opacity,
          }}
        >
          <RomanticHeart
            size={heart.size}
            color={heart.color}
            filled={heart.filled}
            opacity={1}
          />
        </div>
      ))}

      {/* Peripheral Orbiting Sabrina Signature Butterflies (Clear Yet Unobtrusive) */}
      {PERIPHERAL_BUTTERFLIES.map((b) => (
        <div
          key={b.id}
          className="hidden sm:block fixed animate-butterfly-orbit"
          style={{
            top: b.top,
            left: b.left,
            right: b.right,
            animationDuration: b.duration,
            animationDelay: b.delay,
            '--orbit-duration': b.duration,
          }}
        >
          <div style={{ transform: b.tilt }}>
            <SabrinaButterfly
              variant={b.variant}
              size={b.size}
              opacity={b.opacity}
              wingSpeed={b.wing}
            />
          </div>
        </div>
      ))}

      {/* Graceful Slow Flying Sabrina Butterflies Across Universe Horizon */}
      {UNIVERSE_DRIFT_BUTTERFLIES.map((b) => (
        <div
          key={b.id}
          className={`fixed ${b.direction === 'ltr' ? 'animate-fly-ltr' : 'animate-fly-rtl'}`}
          style={{
            top: b.startTop,
            animationDuration: b.duration,
            animationDelay: b.delay,
            '--flight-duration': b.duration,
            '--bf-opacity': b.opacity,
          }}
        >
          <SabrinaButterfly
            variant={b.variant}
            size={b.size}
            opacity={1}
            wingSpeed={b.wingSpeed}
          />
        </div>
      ))}
    </div>
  );
};

/* ═════════════════════════════════════════════════════════════════════════════
 * 2. FULL-PAGE SCROLLING SECRET CONSTELLATION & CELESTIAL DEPTH BACKDROP
 *    Repeating LUNA-VII Secret Constellation Motif + Parallax + Love Notes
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
            'radial-gradient(circle 660px at 88% 7%, rgba(228, 220, 244, 0.58), transparent 65%)',
            'radial-gradient(circle 600px at 10% 15%, rgba(242, 215, 227, 0.54), transparent 65%)',
            'radial-gradient(circle 520px at 86% 32%, rgba(91, 66, 104, 0.075), transparent 68%)',
            'radial-gradient(circle 640px at 14% 46%, rgba(228, 220, 244, 0.52), transparent 68%)',
            'radial-gradient(circle 580px at 84% 62%, rgba(242, 215, 227, 0.50), transparent 68%)',
            'radial-gradient(circle 560px at 16% 78%, rgba(46, 28, 61, 0.065), transparent 66%)',
            'radial-gradient(circle 700px at 66% 94%, rgba(228, 220, 244, 0.56), transparent 68%)',
          ].join(', '),
        }}
      />

      {/* Continuous Whisper-Thin Silk Path Uniting Top To Footer */}
      <svg
        className="hidden md:block absolute top-0 left-0 w-full h-full opacity-[0.42]"
        viewBox="0 0 1440 4200"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="universeSilkArc" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#C4849C" stopOpacity="0.34" />
            <stop offset="35%" stopColor="#9A86BA" stopOpacity="0.30" />
            <stop offset="68%" stopColor="#5B4268" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#C4849C" stopOpacity="0.34" />
          </linearGradient>
        </defs>
        <path
          d="M 105 180 C 420 540, 1280 680, 1340 1240 C 1390 1760, 120 1980, 140 2560 C 160 3140, 1290 3320, 1250 4020"
          stroke="url(#universeSilkArc)"
          strokeWidth="1.2"
          strokeDasharray="4 10"
        />
        <path
          d="M 1310 300 C 1020 760, 180 960, 120 1560 C 70 2120, 1310 2420, 1260 3080 C 1220 3560, 320 3780, 220 4120"
          stroke="url(#universeSilkArc)"
          strokeWidth="0.85"
          strokeOpacity="0.6"
        />
      </svg>

      {/* Consistent Repeating Secret Constellation Chapters + Crescent Moon + Love Notes */}
      {SECRET_CONSTELLATION_CHAPTERS.map((chapter, idx) => (
        <div
          key={chapter.id}
          ref={(el) => {
            parallaxRefs.current[idx] = el;
          }}
          data-parallax={chapter.parallaxRate}
          className={`hidden md:flex flex-col gap-2 absolute will-change-transform ${
            chapter.align === 'right' ? 'right-5 lg:right-12 items-end' : 'left-5 lg:left-12 items-start'
          }`}
          style={{ top: chapter.top }}
        >
          <div className="relative flex items-center gap-2">
            {chapter.moon && (
              <CrescentMoon size={42} opacity={0.68} className="animate-pearl-breathe" />
            )}
            <SecretConstellation width={chapter.width} opacity={0.66} />
          </div>

          <div className="flex items-center gap-2">
            {chapter.ribbon && (
              <SignatureRibbon width={36} color="#C4849C" opacity={0.72} />
            )}
            <span className="font-serif italic text-[11px] tracking-[0.2em] text-[#5B4268]/50">
              ✦ {chapter.note}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};
