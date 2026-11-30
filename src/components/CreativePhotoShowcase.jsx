import { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Play,
  Pause,
  Disc,
  Volume2,
  VolumeX,
  GraduationCap,
  MapPin,
  Flame,
  Moon,
  Heart,
  Compass,
  CheckCircle2,
  Layers,
  Music2
} from 'lucide-react';
import sabrinaPortrait from '../assets/sabrina_portrait.jpg';
import sabrinaSquare from '../assets/sabrina_square.jpg';

// Era themes for the Vinyl Edition
const ERA_THEMES = [
  {
    id: 'lover',
    name: 'Lover',
    color: '#FF69B4',
    bgGradient: 'from-[#FFE4E6]/50 via-[#F3E8FF]/40 to-[#FAF5FF]',
    accentBorder: 'border-[#F472B6]',
    textAccent: 'text-[#DB2777]',
    badgeBg: 'bg-[#FDF2F8]',
    ringColor: 'ring-[#F472B6]/30',
    quote: '"I\'d marry you with paper rings, and deploy on Friday without a fear."',
    trackTitle: 'Paper Rings (Taylor\'s Code Acoustic)',
    icon: Heart
  },
  {
    id: '1989',
    name: '1989',
    color: '#38BDF8',
    bgGradient: 'from-[#E0F2FE]/50 via-[#EDE9FE]/30 to-[#F0FDF4]',
    accentBorder: 'border-[#38BDF8]',
    textAccent: 'text-[#0284C7]',
    badgeBg: 'bg-[#F0F9FF]',
    ringColor: 'ring-[#38BDF8]/30',
    quote: '"The code is bright, the bugs are gone, we never go out of style."',
    trackTitle: 'Style (Type-Safe Production Cut)',
    icon: Compass
  },
  {
    id: 'midnights',
    name: 'Midnights',
    color: '#818CF8',
    bgGradient: 'from-[#EEF2FF]/60 via-[#E0E7FF]/40 to-[#FAF5FF]',
    accentBorder: 'border-[#6366F1]',
    textAccent: 'text-[#4F46E5]',
    badgeBg: 'bg-[#EEF2FF]',
    ringColor: 'ring-[#6366F1]/30',
    quote: '"Meet me at midnight — debugging the sweetest algorithmic dreams."',
    trackTitle: 'Midnight Rain (Machine Learning Pipeline)',
    icon: Moon
  },
  {
    id: 'reputation',
    name: 'Reputation',
    color: '#64748B',
    bgGradient: 'from-[#F1F5F9]/60 via-[#E2E8F0]/40 to-[#FAF7F2]',
    accentBorder: 'border-[#334155]',
    textAccent: 'text-[#0F172A]',
    badgeBg: 'bg-[#F8FAFC]',
    ringColor: 'ring-[#334155]/30',
    quote: '"There will be no explanation, there will just be clean commits."',
    trackTitle: '...Ready for It? (High-Performance Backend)',
    icon: Flame
  }
];

export const CreativePhotoShowcase = () => {
  // Mode selection: 'vinyl' | 'pass' | 'magazine'
  const [activeMode, setActiveMode] = useState('vinyl');
  
  // Real Audio state
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [currentEra, setCurrentEra] = useState(ERA_THEMES[0]);

  // Audio Play/Pause Handler with real HTML5 audio
  const togglePlayAudio = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      setAudioError(false);
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.warn('Audio play restricted by browser policy:', err);
          setAudioError(true);
        });
    }
  };

  // Toggle Mute Handler
  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  // Sync state on unmount or mode switch
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.65;
    }
  }, []);

  return (
    <div className="relative w-full max-w-[460px] mx-auto flex flex-col items-center select-none">
      
      {/* HIDDEN HTML5 AUDIO ELEMENT (Permanent static file in public/audio/eras_soundtrack.mp3) */}
      <audio
        ref={audioRef}
        src="/audio/eras_soundtrack.mp3"
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => setAudioError(true)}
      />

      {/* MODE SWITCHER PILL (Interactive Tabs) */}
      <div className="mb-4 w-full flex flex-col items-center">
        <div className="flex items-center gap-1.5 p-1 bg-white/95 backdrop-blur-md rounded-full border border-[#E9D5FF] shadow-sm">
          <button
            onClick={() => setActiveMode('vinyl')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-200 cursor-pointer ${
              activeMode === 'vinyl'
                ? 'bg-[#191424] text-white shadow-xs'
                : 'text-[#60576B] hover:text-[#191424] hover:bg-[#F5F0FF]'
            }`}
          >
            <Disc className="w-3.5 h-3.5 text-[#B58CFF]" />
            <span>Vinyl Edition</span>
          </button>

          <button
            onClick={() => setActiveMode('pass')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-200 cursor-pointer ${
              activeMode === 'pass'
                ? 'bg-[#191424] text-white shadow-xs'
                : 'text-[#60576B] hover:text-[#191424] hover:bg-[#F5F0FF]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#B58CFF]" />
            <span>VIP Pass</span>
          </button>

          <button
            onClick={() => setActiveMode('magazine')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-200 cursor-pointer ${
              activeMode === 'magazine'
                ? 'bg-[#191424] text-white shadow-xs'
                : 'text-[#60576B] hover:text-[#191424] hover:bg-[#F5F0FF]'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-[#B58CFF]" />
            <span>Magazine</span>
          </button>
        </div>

        {/* Global Sound Notification Pill */}
        <div className="mt-2 flex items-center gap-2">
          <button
            onClick={togglePlayAudio}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-semibold transition-all cursor-pointer ${
              isPlaying
                ? 'bg-[#10B981]/15 text-[#059669] border border-[#10B981]/30'
                : 'bg-white/90 text-[#7E42D6] border border-[#E9D5FF] hover:border-[#8B5CF6] shadow-xs'
            }`}
          >
            <Music2 className={`w-3.5 h-3.5 ${isPlaying ? 'animate-bounce text-[#10B981]' : 'text-[#8B5CF6]'}`} />
            <span>{isPlaying ? 'Lagu Sedang Berputar' : 'Klik untuk Putar Musik The Eras'}</span>
            <span className={`w-1.5 h-1.5 rounded-full ${isPlaying ? 'bg-[#10B981] animate-ping' : 'bg-[#8B5CF6]'}`}></span>
          </button>
        </div>
      </div>

      {/* AMBIENT AURAS */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[480px] bg-gradient-to-tr from-[#B58CFF]/20 via-[#E9D5FF]/30 to-[#FFD6E8]/25 rounded-[3rem] blur-2xl -z-10 animate-pulse duration-1000"></div>

      {/* ============================================================== */}
      {/* MODE 1: THE ERAS VINYL COLLECTOR'S EDITION                     */}
      {/* ============================================================== */}
      {activeMode === 'vinyl' && (
        <div className="w-full flex flex-col items-center">
          {/* Main Vinyl Record + Sleeve Composition */}
          <div className="relative w-full max-w-[420px] pb-4 flex items-center justify-center">
            
            {/* 1. REALISTIC SPINNING VINYL DISC (Peeking behind sleeve) */}
            <div
              className={`absolute right-1 sm:right-2 top-4 w-48 sm:w-56 h-48 sm:h-56 rounded-full shadow-2xl z-0 transition-transform duration-700 ease-out ${
                isPlaying ? 'translate-x-12 sm:translate-x-16 rotate-12' : 'translate-x-6 sm:translate-x-8'
              }`}
              style={{
                background: 'radial-gradient(circle, #241D30 0%, #120D1A 60%, #050308 100%)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.4), inset 0 0 20px rgba(255,255,255,0.08)'
              }}
            >
              {/* Spinning Vinyl Texture & Grooves */}
              <div
                className={`w-full h-full rounded-full relative flex items-center justify-center ${
                  isPlaying ? 'animate-spin' : ''
                }`}
                style={{ animationDuration: '6s' }}
              >
                {/* Vinyl Grooves (Concentric Circles) */}
                <div className="absolute inset-2 rounded-full border border-white/5 pointer-events-none"></div>
                <div className="absolute inset-5 rounded-full border border-white/8 pointer-events-none"></div>
                <div className="absolute inset-9 rounded-full border border-white/5 pointer-events-none"></div>
                <div className="absolute inset-14 rounded-full border border-white/8 pointer-events-none"></div>
                <div className="absolute inset-18 rounded-full border border-white/5 pointer-events-none"></div>

                {/* Light reflection sheen across vinyl */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none"></div>

                {/* Center Record Label */}
                <div
                  className="w-20 sm:w-22 h-20 sm:h-22 rounded-full flex flex-col items-center justify-center text-center p-1.5 shadow-inner border-2 border-white/20"
                  style={{
                    backgroundColor: currentEra.color,
                    color: currentEra.id === 'reputation' ? '#FFFFFF' : '#191424'
                  }}
                >
                  <div className="text-[7px] font-mono tracking-widest font-black uppercase">
                    THE ERAS OF CODE
                  </div>
                  <div className="text-[8px] font-serif font-bold italic truncate max-w-[68px]">
                    Sabrina's Ver.
                  </div>
                  <div className="text-[6px] font-mono tracking-tight uppercase opacity-90 mt-0.5">
                    33 ⅓ RPM • STEREO
                  </div>
                  {/* Spindle hole */}
                  <div className="w-2.5 h-2.5 rounded-full bg-[#050308] border border-white/40 mt-0.5"></div>
                </div>
              </div>
            </div>

            {/* 2. THE ALBUM SLEEVE JACKET (Framing Sabrina's Clean Portrait) */}
            <div className="relative z-10 w-64 sm:w-72 aspect-square rounded-2xl overflow-hidden bg-gradient-to-b from-white via-white/95 to-[#FAF7F2] p-2.5 sm:p-3 shadow-2xl border-2 border-white/90 ring-1 ring-[#E8E2D9] group">
              
              {/* Sleeve Inner Photo Frame */}
              <div className="relative w-full h-full rounded-xl overflow-hidden bg-gradient-to-b from-[#F3E8FF] to-[#FAF7F2] border border-[#EDE8E0]">
                <img
                  src={sabrinaSquare}
                  alt="Sabrina Luna Apsari Faizah"
                  className="w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-500 ease-out"
                />

                {/* Top Subtle Album Embossed Ribbon */}
                <div className="absolute top-2 inset-x-2 flex items-center justify-between pointer-events-none">
                  <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-[9px] font-mono font-bold text-[#191424] border border-white/60 shadow-xs">
                    <Sparkles className="w-2.5 h-2.5 text-[#A855F7]" />
                    <span>THE ERAS OF CODE</span>
                  </div>
                  <span className="text-[8px] font-mono tracking-wider uppercase bg-[#191424]/80 backdrop-blur-md text-[#E9D5FF] px-2 py-0.5 rounded-full border border-white/20">
                    SABRINA'S VER.
                  </span>
                </div>

                {/* Bottom Delicate Glass Tag (Leaves her face 100% visible) */}
                <div className="absolute bottom-2 inset-x-2 flex items-center justify-between px-2.5 py-1.5 bg-white/85 backdrop-blur-md rounded-lg border border-white/60 shadow-xs">
                  <div>
                    <div className="text-[10px] font-serif font-bold italic text-[#191424] leading-tight">
                      Sabrina Luna A. F.
                    </div>
                    <div className="text-[8px] font-mono text-[#7E42D6]">
                      Fullstack & ML Engineer
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[8px] font-mono text-[#10B981] font-semibold flex items-center gap-1 justify-end">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
                      VERIFIED
                    </div>
                    <div className="text-[8px] font-mono text-[#8E8597]">
                      CLASS OF '26
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3. VINYL PLAYER CONTROLS & REAL SOUNDTRACK BAR */}
          <div className="w-full max-w-[420px] bg-white/95 backdrop-blur-md rounded-2xl p-3.5 border border-[#E9D5FF] shadow-lg shadow-[#8B5CF6]/5 mt-2">
            <div className="flex items-center justify-between gap-3 mb-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                {/* Real Audio Play / Pause Button */}
                <button
                  onClick={togglePlayAudio}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all shrink-0 shadow-md cursor-pointer ${
                    isPlaying
                      ? 'bg-[#10B981] text-white hover:bg-[#059669] ring-2 ring-[#10B981]/30'
                      : 'bg-[#191424] text-white hover:bg-[#8B5CF6]'
                  }`}
                  aria-label={isPlaying ? "Jeda musik" : "Putar musik"}
                  title={isPlaying ? "Klik untuk pause musik" : "Klik untuk dengarkan lagu The Eras"}
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 text-white" />
                  ) : (
                    <Play className="w-4 h-4 text-white ml-0.5" />
                  )}
                </button>

                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] font-mono uppercase bg-[#FAF5FF] text-[#7E42D6] px-1.5 py-0.2 rounded font-bold border border-[#E9D5FF]">
                      REAL AUDIO
                    </span>
                    <button
                      onClick={toggleMute}
                      className="text-[#8E8597] hover:text-[#191424] transition-colors cursor-pointer"
                      title={isMuted ? "Unmute" : "Mute"}
                    >
                      {isMuted ? <VolumeX className="w-3.5 h-3.5 text-[#EF4444]" /> : <Volume2 className="w-3.5 h-3.5 text-[#A855F7]" />}
                    </button>
                  </div>
                  <div className="text-xs font-serif font-bold text-[#191424] truncate mt-0.5">
                    {currentEra.trackTitle}
                  </div>
                  <div className="text-[10px] text-[#8E8597] font-mono truncate">
                    Taylor's Code Instrumental • {currentEra.name} Era
                  </div>
                </div>
              </div>

              {/* Bouncing Audio Equalizer Bars in Sync with Audio */}
              <div className="flex items-end gap-1 h-5 shrink-0 px-2">
                {isPlaying ? (
                  <>
                    <span className="w-1 h-3.5 bg-[#8B5CF6] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-1 h-5 bg-[#A855F7] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-1 h-2.5 bg-[#C084FC] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    <span className="w-1 h-4 bg-[#8B5CF6] rounded-full animate-bounce" style={{ animationDelay: '200ms' }}></span>
                  </>
                ) : (
                  <span className="text-[10px] font-mono text-[#8E8597]">KLIK PLAY</span>
                )}
              </div>
            </div>

            {/* Error or Fallback Notice */}
            {audioError && (
              <div className="text-[10px] font-mono text-[#EF4444] bg-[#FEF2F2] p-1.5 rounded-lg border border-[#FCA5A5] mb-2">
                Izinkan pemutaran audio di browser Anda untuk mendengarkan.
              </div>
            )}

            {/* Poetic Lyric Quote Box */}
            <div className={`p-2 rounded-xl text-[11px] font-serif italic text-[#191424] border ${currentEra.accentBorder} ${currentEra.badgeBg} transition-all`}>
              {currentEra.quote}
            </div>

            {/* ERA SELECTOR PILLS */}
            <div className="mt-2.5 pt-2 border-t border-[#EDE8E0] flex items-center justify-between gap-1 overflow-x-auto">
              <span className="text-[9px] font-mono uppercase text-[#8E8597] font-bold shrink-0 mr-1">
                SELECT ERA:
              </span>
              <div className="flex items-center gap-1.5">
                {ERA_THEMES.map((era) => {
                  const Icon = era.icon;
                  const isCurrent = era.id === currentEra.id;
                  return (
                    <button
                      key={era.id}
                      onClick={() => setCurrentEra(era)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-[#191424] text-white shadow-xs scale-105'
                          : 'bg-[#FAF7F2] text-[#60576B] hover:text-[#191424] hover:bg-[#F3E8FF] border border-[#EDE8E0]'
                      }`}
                    >
                      <Icon className="w-3 h-3" style={{ color: isCurrent ? '#E9D5FF' : era.color }} />
                      <span>{era.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* MODE 2: VIP ALL-ACCESS ENGINEER PASS                           */}
      {/* ============================================================== */}
      {activeMode === 'pass' && (
        <div className="w-full flex flex-col items-center">
          {/* VIP PASS BADGE CARD */}
          <div className="relative w-full max-w-[350px] rounded-[2.5rem] bg-gradient-to-b from-white via-white/95 to-[#FAF7F2] p-4 sm:p-5 border-2 border-white/90 shadow-2xl shadow-[#B58CFF]/20 ring-1 ring-[#E8E2D9] transition-all hover:shadow-3xl">
            
            {/* Lanyard Hole Cutout & Metallic Ring */}
            <div className="flex flex-col items-center mb-3">
              <div className="w-14 h-2.5 rounded-full bg-[#EDE8E0] border border-[#D8CEE3] mb-2 shadow-inner"></div>
              <div className="flex items-center justify-between w-full text-[10px] font-mono tracking-widest text-[#7E42D6] font-bold border-b border-[#EDE8E0] pb-2">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#A855F7]" />
                  THE ERAS OF CODE
                </span>
                <span className="text-[#8E8597] font-semibold">ALL-ACCESS PASS</span>
              </div>
            </div>

            {/* Sabrina's Clean Portrait (Arched & Framed) */}
            <div className="relative aspect-[3.2/4] rounded-2xl overflow-hidden bg-gradient-to-b from-[#F3E8FF]/20 to-[#FAF7F2] border border-[#EDE8E0] shadow-sm mb-3 group">
              <img
                src={sabrinaPortrait}
                alt="Sabrina Luna Apsari Faizah"
                className="w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-500 ease-out"
              />

              {/* Top Glass Tag Badge */}
              <div className="absolute top-2.5 left-2.5">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase bg-white/90 backdrop-blur-md text-[#191424] border border-white/60 shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse"></span>
                  <span className="font-bold">SABRINA LUNA</span>
                </div>
              </div>

              {/* Top Right Class Tag */}
              <div className="absolute top-2.5 right-2.5">
                <span className="inline-block text-[9px] font-mono uppercase bg-[#191424]/80 backdrop-blur-md text-[#E9D5FF] px-2 py-0.5 rounded-full border border-white/20">
                  CLASS OF '26
                </span>
              </div>

              {/* Bottom Subtle Signature Tag */}
              <div className="absolute bottom-2 inset-x-2 flex items-center justify-between px-2.5 py-1 bg-white/80 backdrop-blur-md rounded-lg border border-white/60 text-[10px] text-[#241E2B] font-mono">
                <span className="font-serif italic font-semibold text-[#7E42D6]">
                  Sabrina Luna A. F.
                </span>
                <span className="text-[#10B981] text-[9px] font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> VERIFIED
                </span>
              </div>
            </div>

            {/* Pass Metadata & Credentials Body (Cleanly BELOW the photo) */}
            <div className="bg-[#FAF7F2] rounded-xl p-3 border border-[#EDE8E0] mb-3">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <div className="text-[10px] font-mono uppercase text-[#7E42D6] font-semibold">
                    ENGINEER IDENTIFIER
                  </div>
                  <h3 className="font-serif font-bold text-sm text-[#191424]">
                    Fullstack Dev & Data Analyst
                  </h3>
                </div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#1B1526] to-[#3B2D54] flex items-center justify-center text-white text-xs font-serif italic shadow-xs">
                  SL
                </div>
              </div>

              <div className="space-y-1 text-[11px] text-[#60576B] font-mono">
                <div className="flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  <span className="text-[#191424] font-medium">Universitas Pamulang (S1 TI)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  <span>Tangerang, Banten, Indonesia</span>
                </div>
              </div>
            </div>

            {/* Bottom Barcode Vector */}
            <div className="pt-2 border-t border-[#EDE8E0] flex items-center justify-between">
              <div className="flex items-center gap-0.5 h-5 opacity-70">
                <span className="w-1 h-full bg-[#191424]"></span>
                <span className="w-0.5 h-full bg-[#191424]"></span>
                <span className="w-1.5 h-full bg-[#191424]"></span>
                <span className="w-0.5 h-full bg-[#191424]"></span>
                <span className="w-2 h-full bg-[#191424]"></span>
                <span className="w-0.5 h-full bg-[#191424]"></span>
                <span className="w-1 h-full bg-[#191424]"></span>
                <span className="w-2.5 h-full bg-[#191424]"></span>
              </div>
              <div className="text-right">
                <div className="text-[9px] font-mono tracking-widest text-[#8E8597]">
                  PASS #SL-2026-ERAS-01
                </div>
                <div className="text-[8px] font-mono text-[#10B981] font-semibold">
                  AUTHENTICATED PASS
                </div>
              </div>
            </div>

          </div>

          {/* FLOATING SATELLITE: Mini Tech Terminal */}
          <div className="w-full max-w-[320px] -mt-4 z-20 transition-transform duration-300 hover:scale-105">
            <div className="bg-[#191424] text-white rounded-2xl p-3 shadow-xl border border-[#2D2342] font-mono text-[10px]">
              <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-[#2D2342] text-[#8E8597]">
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#EF4444]"></span>
                  <span className="w-2 h-2 rounded-full bg-[#F59E0B]"></span>
                  <span className="w-2 h-2 rounded-full bg-[#10B981]"></span>
                  <span className="ml-1 text-[9px] text-[#A855F7]">sabrina@eras-code:~$</span>
                </div>
                <span className="text-[#10B981]">● ONLINE</span>
              </div>
              <div className="space-y-0.5 text-[10px]">
                <div><span className="text-[#A855F7]">stack:</span> <span className="text-[#D8B4FE]">["React", "Tailwind", "Python", "ML"]</span></div>
                <div><span className="text-[#A855F7]">motto:</span> <span className="text-[#FDE047]">"Rigorous Code & Digital Grace"</span></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* MODE 3: HIGH-FASHION EDITORIAL TECH MAGAZINE                   */}
      {/* ============================================================== */}
      {activeMode === 'magazine' && (
        <div className="w-full flex flex-col items-center">
          <div className="relative w-full max-w-[350px] rounded-3xl overflow-hidden bg-[#120D1A] shadow-2xl border-4 border-white ring-1 ring-[#D8CEE3] p-4 text-white group">
            
            {/* Magazine Masthead */}
            <div className="text-center border-b border-white/20 pb-2 mb-3">
              <div className="text-[9px] font-mono tracking-widest text-[#D8B4FE] uppercase">
                VOL. 2026 • ISSUE NO. 01 • THE ARCHITECTURAL ISSUE
              </div>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-white mt-0.5">
                THE ERAS
              </h2>
              <div className="text-[8px] font-mono tracking-wider text-[#A39CAE] uppercase">
                CODE, POETRY & MACHINE LEARNING
              </div>
            </div>

            {/* Central Portrait with Editorial Overlay */}
            <div className="relative aspect-[3/3.8] rounded-2xl overflow-hidden mb-3 border border-white/10 shadow-lg">
              <img
                src={sabrinaPortrait}
                alt="Sabrina Luna - Editorial"
                className="w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-500 ease-out"
              />

              {/* Cover Story Annotation 1 */}
              <div className="absolute top-3 left-3 max-w-[150px] bg-black/60 backdrop-blur-md p-2 rounded-lg border border-white/20 text-left">
                <div className="text-[8px] font-mono text-[#F472B6] font-bold uppercase">
                  COVER STORY
                </div>
                <div className="text-[10px] font-serif font-bold italic text-white leading-tight mt-0.5">
                  "Between Poetry & Algorithmic Rigor"
                </div>
              </div>

              {/* Cover Story Annotation 2 */}
              <div className="absolute bottom-3 right-3 max-w-[140px] bg-black/60 backdrop-blur-md p-2 rounded-lg border border-white/20 text-right">
                <div className="text-[8px] font-mono text-[#38BDF8] font-bold uppercase">
                  UNIVERSITAS PAMULANG
                </div>
                <div className="text-[9px] font-mono text-white/90 leading-tight mt-0.5">
                  Class of 2026 • Fullstack & Data Analysis
                </div>
              </div>
            </div>

            {/* Magazine Footer Callouts */}
            <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[9px] font-mono text-[#A39CAE]">
              <div>
                <span className="text-white font-bold">FEATURING:</span> CNN Defect Model & Zullstore
              </div>
              <div className="text-right text-[#D8B4FE]">
                IDR 2026.00 / FREE
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default CreativePhotoShowcase;
