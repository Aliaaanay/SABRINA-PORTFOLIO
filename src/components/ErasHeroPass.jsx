import { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Play,
  Pause,
  Disc,
  MapPin,
  GraduationCap,
  Volume2,
  VolumeX,
  SkipBack,
  SkipForward,
  ListMusic
} from 'lucide-react';
import sabrinaPhoto from '../assets/sabrina_art.jpg';

// 5 Curated Original Tracks Requested by Sabrina (Standard Web-Optimized MP3)
const CURATED_PLAYLIST = [
  {
    id: 'daylight',
    title: 'Daylight',
    artist: 'Taylor Swift',
    album: 'Lover (Original)',
    eraBadge: 'DAYLIGHT • TAYLOR SWIFT',
    badgeColor: 'text-[#DB2777] bg-[#FDF2F8] border-[#F472B6]',
    accentColor: '#EC4899',
    audioSrc: '/audio/daylight_taylor_swift.mp3',
    version: 'Original Track • Taylor Swift',
  },
  {
    id: 'stuck-lany',
    title: 'Stuck',
    artist: 'LANY',
    album: 'Soft (Original)',
    eraBadge: 'STUCK • LANY',
    badgeColor: 'text-[#2563EB] bg-[#EFF6FF] border-[#60A5FA]',
    accentColor: '#3B82F6',
    audioSrc: '/audio/stuck_lany.mp3',
    version: 'Original Track • LANY',
  },
  {
    id: 'style-tv',
    title: 'Style (Taylor’s Version)',
    artist: 'Taylor Swift',
    album: "1989 (Taylor's Version)",
    eraBadge: "STYLE • TAYLOR'S VER.",
    badgeColor: 'text-[#0284C7] bg-[#F0F9FF] border-[#38BDF8]',
    accentColor: '#0EA5E9',
    audioSrc: '/audio/style_taylors_version.mp3',
    version: "Taylor's Version • 1989",
  },
  {
    id: 'lover-ori',
    title: 'Lover',
    artist: 'Taylor Swift',
    album: 'Lover (Original)',
    eraBadge: 'LOVER • TAYLOR SWIFT',
    badgeColor: 'text-[#BE185D] bg-[#FCE7F3] border-[#F472B6]',
    accentColor: '#F43F5E',
    audioSrc: '/audio/lover_taylor_swift.mp3',
    version: 'Original Track • Taylor Swift',
  },
  {
    id: 'about-you',
    title: 'About You',
    artist: 'The 1975',
    album: 'Being Funny in a Foreign Language',
    eraBadge: 'ABOUT YOU • THE 1975',
    badgeColor: 'text-[#4F46E5] bg-[#EEF2FF] border-[#818CF8]',
    accentColor: '#6366F1',
    audioSrc: '/audio/about_you_the_1975.mp3',
    version: 'Original Track • The 1975',
  },
];

export const ErasHeroPass = () => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [showPlaylist, setShowPlaylist] = useState(false);

  const currentTrack = CURATED_PLAYLIST[trackIndex];

  // Initialize single persistent Audio object once on mount
  useEffect(() => {
    const audio = new Audio();
    audio.src = CURATED_PLAYLIST[0].audioSrc;
    audio.preload = 'auto';
    audio.volume = 0.85;
    audioRef.current = audio;

    const onPlaying = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onEnded = () => {
      // Auto-advance to next track when finished
      setTrackIndex((prev) => {
        const nextIdx = (prev + 1) % CURATED_PLAYLIST.length;
        audio.src = CURATED_PLAYLIST[nextIdx].audioSrc;
        audio.currentTime = 0;
        audio.play().catch(() => {});
        return nextIdx;
      });
    };

    audio.addEventListener('playing', onPlaying);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.pause();
      audio.removeEventListener('playing', onPlaying);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onEnded);
    };
  }, []);

  // Track change handler
  const selectTrack = (index) => {
    setTrackIndex(index);
    setShowPlaylist(false);
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.src = CURATED_PLAYLIST[index].audioSrc;
      audio.currentTime = 0;
      audio.play().catch((err) => console.warn('Audio play restricted:', err));
    }
  };

  const handleNext = (e) => {
    e.stopPropagation();
    const nextIdx = (trackIndex + 1) % CURATED_PLAYLIST.length;
    selectTrack(nextIdx);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    const prevIdx = (trackIndex - 1 + CURATED_PLAYLIST.length) % CURATED_PLAYLIST.length;
    selectTrack(prevIdx);
  };

  // Real Audio toggle handler
  const togglePlay = (e) => {
    if (e) e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      if (!audio.src || !audio.src.includes(currentTrack.audioSrc)) {
        audio.src = currentTrack.audioSrc;
      }
      audio.play().catch((err) => {
        console.warn('Audio play restricted by browser policy:', err);
      });
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="relative w-full max-w-[420px] mx-auto py-6 flex flex-col items-center select-none">
      
      {/* Ambient Pulsing Aura Behind Badge */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[380px] h-[480px] bg-gradient-to-tr from-[#B58CFF]/25 via-[#E9D5FF]/35 to-[#FFD6E8]/30 rounded-[3rem] blur-2xl -z-10 animate-pulse duration-700"></div>

      {/* FLOATING SATELLITE 1: Original Songs Jukebox Widget */}
      <div className="w-full sm:w-[360px] mb-3 sm:-mb-4 sm:ml-auto z-30 transition-transform duration-300">
        <div className="relative bg-white/95 backdrop-blur-md rounded-2xl p-2.5 sm:p-3 border border-[#E9D5FF] shadow-lg shadow-[#8B5CF6]/10 flex flex-col gap-2 hover:border-[#8B5CF6] transition-all">
          
          {/* Main Player Row */}
          <div className="flex items-center justify-between gap-2">
            
            {/* Spinning Mini Vinyl Disc */}
            <div 
              onClick={togglePlay}
              className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-[#191424] to-[#3B2D54] flex items-center justify-center text-white shrink-0 shadow-xs overflow-hidden cursor-pointer"
              title={isPlaying ? "Klik untuk pause" : "Klik untuk putar lagu"}
            >
              <Disc className={`w-6 h-6 text-[#E9D5FF] ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }} />
              <div 
                className={`absolute w-2 h-2 rounded-full ${isPlaying ? 'animate-ping' : ''}`}
                style={{ backgroundColor: currentTrack.accentColor }}
              ></div>
            </div>

            {/* Song Details */}
            <div className="flex-1 min-w-0 cursor-pointer" onClick={togglePlay} role="button" tabIndex={0}>
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className={`text-[9px] font-mono uppercase px-1.5 py-0.2 rounded font-semibold border ${currentTrack.badgeColor}`}>
                  {currentTrack.eraBadge}
                </span>
                <span className="text-[9px] font-mono text-[#8E8597]">
                  {trackIndex + 1}/{CURATED_PLAYLIST.length}
                </span>
                <button
                  onClick={toggleMute}
                  className="text-[#8E8597] hover:text-[#7E42D6] transition-colors cursor-pointer"
                  title={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted ? <VolumeX className="w-3 h-3 text-[#EF4444]" /> : <Volume2 className="w-3 h-3 text-[#A855F7]" />}
                </button>
              </div>

              <div className="text-xs font-serif italic font-bold text-[#191424] truncate">
                {currentTrack.title}
              </div>
              <div className="text-[10px] text-[#60576B] font-mono truncate">
                {currentTrack.artist} • {currentTrack.album}
              </div>
            </div>

            {/* Playback Controls (Prev, Play/Pause, Next, Playlist toggle) */}
            <div className="flex items-center gap-1 shrink-0">
              {/* Prev Song */}
              <button
                onClick={handlePrev}
                className="w-6 h-6 rounded-full bg-[#FAF5FF] hover:bg-[#E9D5FF] text-[#191424] flex items-center justify-center transition-colors cursor-pointer"
                title="Lagu Sebelumnya"
              >
                <SkipBack className="w-3 h-3" />
              </button>

              {/* Play / Pause Button */}
              <button
                onClick={togglePlay}
                className={`w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-xs ${
                  isPlaying
                    ? 'bg-[#10B981] text-white hover:bg-[#059669] ring-2 ring-[#10B981]/30'
                    : 'bg-[#191424] text-white hover:bg-[#8B5CF6]'
                }`}
                aria-label={isPlaying ? "Pause music" : "Play music"}
                title={isPlaying ? "Pause" : "Putar lagu"}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5 text-white" /> : <Play className="w-3.5 h-3.5 text-white ml-0.5" />}
              </button>

              {/* Next Song */}
              <button
                onClick={handleNext}
                className="w-6 h-6 rounded-full bg-[#FAF5FF] hover:bg-[#E9D5FF] text-[#191424] flex items-center justify-center transition-colors cursor-pointer"
                title="Lagu Berikutnya"
              >
                <SkipForward className="w-3 h-3" />
              </button>

              {/* Playlist Toggle */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowPlaylist(!showPlaylist);
                }}
                className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  showPlaylist ? 'bg-[#7E42D6] text-white' : 'bg-[#FAF5FF] hover:bg-[#E9D5FF] text-[#191424]'
                }`}
                title="Buka Daftar Lagu"
              >
                <ListMusic className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Equalizer Bar when Playing */}
          {isPlaying && (
            <div className="flex items-center justify-between pt-1 border-t border-[#EDE8E0] text-[9px] font-mono text-[#8E8597]">
              <span className="flex items-center gap-1 text-[#10B981]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-ping"></span>
                Sedang Memutar Audio Asli • {currentTrack.artist}
              </span>
              <div className="flex items-end gap-0.5 h-3">
                <span className="w-0.5 h-2 bg-[#8B5CF6] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-0.5 h-3 bg-[#A855F7] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-0.5 h-1.5 bg-[#C084FC] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                <span className="w-0.5 h-2.5 bg-[#8B5CF6] rounded-full animate-bounce" style={{ animationDelay: '200ms' }}></span>
              </div>
            </div>
          )}

          {/* DROPDOWN PLAYLIST: SELECT SONG */}
          {showPlaylist && (
            <div className="mt-1 pt-2 border-t border-[#EDE8E0] space-y-1">
              <div className="text-[9px] font-mono uppercase tracking-wider text-[#7E42D6] font-bold px-1">
                PILIH LAGU ASLI (5 TRACKS):
              </div>
              {CURATED_PLAYLIST.map((track, idx) => {
                const isActive = idx === trackIndex;
                return (
                  <button
                    key={track.id}
                    onClick={() => selectTrack(idx)}
                    className={`w-full text-left px-2 py-1.5 rounded-lg text-[10px] font-mono flex items-center justify-between transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#191424] text-white font-bold'
                        : 'hover:bg-[#FAF5FF] text-[#60576B]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 truncate">
                      <span className="text-[8px] opacity-70">0{idx + 1}.</span>
                      <span className="truncate">{track.title}</span>
                    </div>
                    <span className="text-[8px] uppercase shrink-0 px-1.5 py-0.2 rounded bg-white/20 ml-2">
                      {track.artist}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

        </div>
      </div>

      {/* MAIN CENTERPIECE: The Eras VIP Engineer All-Access Pass */}
      <div className="relative w-full max-w-[340px] sm:max-w-[360px] rounded-[2.5rem] bg-gradient-to-b from-white via-white/95 to-[#FAF7F2] p-4 sm:p-5 border-2 border-white/90 shadow-2xl shadow-[#B58CFF]/20 ring-1 ring-[#E8E2D9] transition-all duration-300 hover:shadow-3xl hover:shadow-[#B58CFF]/30">
        
        {/* Holographic / Shimmer Top Bar & Lanyard Slot */}
        <div className="flex flex-col items-center mb-3">
          {/* Lanyard Hole cutout */}
          <div className="w-14 h-2.5 rounded-full bg-[#EDE8E0] border border-[#D8CEE3] mb-2 shadow-inner"></div>
          
          <div className="flex items-center justify-between w-full text-[10px] font-mono tracking-widest text-[#7E42D6] font-bold border-b border-[#EDE8E0] pb-2">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#A855F7]" />
              THE ERAS OF CODE
            </span>
            <span className="text-[#8E8597] font-semibold">ALL-ACCESS PASS</span>
          </div>
        </div>

        {/* Clean Editorial Portrait Frame (NO Dark Overlay Blocking Sabrina's Face/Chin!) */}
        <div className="relative aspect-[3.2/4] rounded-2xl overflow-hidden bg-gradient-to-b from-[#F3E8FF]/20 to-[#FAF7F2] border border-[#EDE8E0] shadow-sm mb-3 group">
          <img
            src={sabrinaPhoto}
            alt="Sabrina Luna Apsari Faizah"
            className="w-full h-full object-cover object-center filter saturate-[1.04] contrast-[1.02] group-hover:scale-104 transition-transform duration-500 ease-out"
          />

          {/* Top Glass Tag Badge */}
          <div className="absolute top-2.5 left-2.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase bg-white/90 backdrop-blur-md text-[#191424] border border-white/60 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse"></span>
              <span className="font-bold">SABRINA LUNA</span>
            </div>
          </div>

          {/* Top Right Live Tag */}
          <div className="absolute top-2.5 right-2.5">
            <span className="inline-block text-[9px] font-mono uppercase bg-[#191424]/80 backdrop-blur-md text-[#E9D5FF] px-2 py-0.5 rounded-full border border-white/20">
              CLASS OF '26
            </span>
          </div>

          {/* Subtle Delicate Signature Overlay at the very bottom edge */}
          <div className="absolute bottom-2 inset-x-2 flex items-center justify-between px-2 py-1 bg-white/75 backdrop-blur-md rounded-lg border border-white/50 text-[10px] text-[#241E2B] font-mono">
            <span className="font-serif italic font-semibold text-[#7E42D6]">
              Sabrina Luna A. F.
            </span>
            <span className="text-[#10B981] text-[9px] font-semibold">
              ● VERIFIED PROFILE
            </span>
          </div>
        </div>

        {/* Pass Metadata & Credentials Body (Cleanly Below the Photo!) */}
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

        {/* Bottom Decorative Barcode Vector */}
        <div className="pt-2 border-t border-[#EDE8E0] flex items-center justify-between">
          {/* Aesthetic Barcode Lines */}
          <div className="flex items-center gap-0.5 h-5 opacity-70">
            <span className="w-1 h-full bg-[#191424]"></span>
            <span className="w-0.5 h-full bg-[#191424]"></span>
            <span className="w-1.5 h-full bg-[#191424]"></span>
            <span className="w-0.5 h-full bg-[#191424]"></span>
            <span className="w-2 h-full bg-[#191424]"></span>
            <span className="w-0.5 h-full bg-[#191424]"></span>
            <span className="w-1 h-full bg-[#191424]"></span>
            <span className="w-2.5 h-full bg-[#191424]"></span>
            <span className="w-0.5 h-full bg-[#191424]"></span>
            <span className="w-1 h-full bg-[#191424]"></span>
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

      {/* FLOATING SATELLITE 2: Mini Tech Terminal Snippet */}
      <div className="w-full sm:w-[280px] -mt-3 sm:-mt-5 sm:mr-auto z-30 transition-transform duration-300 hover:scale-105">
        <div className="bg-[#191424] text-white rounded-2xl p-2.5 sm:p-3 shadow-xl border border-[#2D2342] font-mono text-[10px]">
          <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-[#2D2342] text-[#8E8597]">
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#EF4444]"></span>
              <span className="w-2 h-2 rounded-full bg-[#F59E0B]"></span>
              <span className="w-2 h-2 rounded-full bg-[#10B981]"></span>
              <span className="ml-1 text-[9px] text-[#A855F7]">sabrina@eras-code:~$</span>
            </div>
            <span className="text-[#10B981]">● ACTIVE</span>
          </div>
          <div className="space-y-0.5 text-[10px]">
            <div><span className="text-[#A855F7]">stack:</span> <span className="text-[#D8B4FE]">["React", "Tailwind", "Python", "ML"]</span></div>
            <div><span className="text-[#A855F7]">motto:</span> <span className="text-[#FDE047]">"Rigorous Code & Digital Grace"</span></div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ErasHeroPass;
