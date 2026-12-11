import { useState, useRef, useEffect } from 'react';
import { Terminal, X, CornerDownLeft } from 'lucide-react';
import {
  personalInfo,
  academicData,
  techStackData,
  projectsData,
  credentialsData,
  erasTimelineData
} from '../data/portfolioData';

const COMMAND_LIST = [
  { cmd: 'help', label: 'help', desc: 'Tampilkan daftar perintah konsol yang tersedia' },
  { cmd: 'whoami', label: 'whoami', desc: 'Profil ringkas & latar belakang Sabrina Luna' },
  { cmd: 'skills', label: 'skills', desc: 'Matriks keahlian teknis & teknologi inti (22 stack)' },
  { cmd: 'projects', label: 'projects', desc: 'Daftar seluruh 7 proyek & tautan live/demo' },
  { cmd: 'cat socialcare', label: 'cat socialcare', desc: 'Studi kasus & link live https://socialcare.my.id' },
  { cmd: 'cat bps', label: 'cat bps', desc: 'Studi kasus sistem perusahaan PT. Bintang Plastik Sempurna' },
  { cmd: 'edu', label: 'edu', desc: 'Riwayat pendidikan formal (UNPAM & SMKN 8)' },
  { cmd: 'work', label: 'work', desc: 'Pengalaman kerja & magang industri (CV Lengkap)' },
  { cmd: 'certs', label: 'certs', desc: 'Sertifikasi CCNA Cisco, Kredensial Mikro 70 JP & TOEFL' },
  { cmd: 'cv', label: 'cv', desc: 'Lihat & unduh Curriculum Vitae resmi (.PDF)' },
  { cmd: 'contact', label: 'contact', desc: 'Email, LinkedIn, Instagram, GitHub & Lokasi' },
  { cmd: 'lang', label: 'lang', desc: 'Kemampuan bahasa & skor TOEFL Prediction' },
  { cmd: 'music', label: 'music', desc: 'Playlist Taylor Swift & Eras Audio Track' },
  { cmd: 'clear', label: 'clear', desc: 'Bersihkan layar terminal' },
];

const ASCII_BANNER = [
  '███████╗ █████╗ ██████╗ ██████╗ ██╗███╗   ██╗ █████╗     ██╗     ██╗   ██╗███╗   ██╗ █████╗ ',
  '██╔════╝██╔══██╗██╔══██╗██╔══██╗██║████╗  ██║██╔══██╗    ██║     ██║   ██║████╗  ██║██╔══██╗',
  '███████╗███████║██████╔╝██████╔╝██║██╔██╗ ██║███████║    ██║     ██║   ██║██╔██╗ ██║███████║',
  '╚════██║██╔══██║██╔══██╗██╔══██╗██║██║╚██╗██║██╔══██║    ██║     ██║   ██║██║╚██╗██║██╔══██║',
  '███████║██║  ██║██████╔╝██║  ██║██║██║ ╚████║██║  ██║    ███████╗╚██████╔╝██║ ╚████║██║  ██║',
  '╚══════╝╚═╝  ╚═╝╚═════╝ ╚═╝  ╚═╝╚═╝╚═╝  ╚═══╝╚═╝  ╚═╝    ╚══════╝ ╚═════╝ ╚═╝  ╚═══╝╚═╝  ╚═╝',
];

const MINI_ASCII_BANNER = [
  '███████╗ █████╗ ██████╗ ██████╗ ██╗███╗  ██╗ █████╗ ',
  '██╔════╝██╔══██╗██╔══██╗██╔══██╗██║████╗ ██║██╔══██╗',
  '███████╗███████║██████╔╝██████╔╝██║██╔██╗██║███████║',
  '╚════██║██╔══██║██╔══██╗██╔══██╗██║██║╚████║██╔══██║',
  '███████║██║  ██║██████╔╝██║  ██║██║██║ ╚███║██║  ██║',
  '╚══════╝╚═╝  ╚═╝╚═════╝ ╚═╝  ╚═╝╚═╝╚═╝  ╚══╝╚═╝  ╚═╝',
];

const renderCommandOutput = (rawCmd) => {
  const cmd = rawCmd.trim().toLowerCase();

  if (cmd === 'help' || cmd === '?') {
    return (
      <div className="space-y-1.5 text-xs leading-relaxed">
        <div className="text-[#9E94B2] mb-2">
          Ketik perintah di bawah atau klik chip perintah di atas:
        </div>
        <div className="space-y-1">
          {COMMAND_LIST.map((item) => (
            <div key={item.cmd} className="grid grid-cols-[140px_1fr] sm:grid-cols-[165px_1fr] gap-2">
              <span className="text-[#F472B6] font-semibold">{item.cmd}</span>
              <span className="text-[#D4D4D8]">— {item.desc}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (cmd === 'whoami') {
    return (
      <div className="space-y-2 text-xs leading-relaxed">
        <div className="text-[#34D399] font-semibold">
          [IDENTITY VERIFIED] {personalInfo.name}
        </div>
        <p className="text-[#E4E4E7]">
          {academicData.intro}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1 text-[#C4B5FD]">
          <div>• Role     : {personalInfo.role}</div>
          <div>• Campus   : Universitas Pamulang (Sem. 7)</div>
          <div>• SMK Base : SMKN 8 Kab. Tangerang (TKJ • 83,7)</div>
          <div>• Location : {personalInfo.location}</div>
        </div>
        <div className="text-[#FBBF24] italic pt-1">
          {personalInfo.poeticQuote} — {personalInfo.tagline}
        </div>
      </div>
    );
  }

  if (cmd === 'skills') {
    const groups = [
      { label: 'Programming ', list: 'PHP, JavaScript, TypeScript, Java, Kotlin, Dart, C++, Python', bar: '██████████ 95%' },
      { label: 'Frontend    ', list: 'HTML5, CSS3, React.js, Tailwind CSS, Bootstrap', bar: '█████████░ 92%' },
      { label: 'Mobile Apps ', list: 'Kotlin, Flutter, Dart, Android Studio, Java Android', bar: '█████████░ 88%' },
      { label: 'Backend & DB', list: 'Laravel MVC, RESTful API JSON, MySQL (3NF)', bar: '█████████░ 90%' },
      { label: 'AI & Data   ', list: 'Machine Learning, Google Colab, Jupyter Notebook', bar: '████████░░ 84%' },
      { label: 'Networking  ', list: 'Cisco Packet Tracer, CCNA SRWE, OS Admin', bar: '█████████░ 87%' },
      { label: 'Tools       ', list: 'Git, GitHub, Visual Studio Code, Antigravity, Android Studio', bar: '█████████░ 92%' },
    ];
    return (
      <div className="space-y-2 text-xs">
        <div className="text-[#A78BFA] font-semibold">
          TECH ARSENAL MATRIX ({techStackData.techItems.length} TECHNOLOGIES LOADED)
        </div>
        <div className="space-y-1.5">
          {groups.map((g) => (
            <div key={g.label} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
              <span className="text-[#F472B6] shrink-0">{g.label}:</span>
              <span className="text-[#34D399] shrink-0 font-mono">{g.bar}</span>
              <span className="text-[#D4D4D8]">{g.list}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (cmd === 'projects') {
    return (
      <div className="space-y-2.5 text-xs">
        <div className="text-[#38BDF8] font-semibold">
          PORTFOLIO REPOSITORIES ({projectsData.projects.length} PROJECTS):
        </div>
        {projectsData.projects.map((p, idx) => (
          <div key={p.id} className="border-l-2 border-[#8B5CF6] pl-3 py-0.5 space-y-0.5">
            <div className="text-white font-semibold">
              {idx + 1}. {p.title}{' '}
              <span className="text-[10px] text-[#F472B6]">[{p.badge}]</span>
            </div>
            <div className="flex flex-wrap gap-3 text-[11px]">
              {p.demoUrl && (
                <a
                  href={p.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#34D399] hover:underline"
                >
                  Live: {p.demoUrl} ↗
                </a>
              )}
              {p.videoUrl && (
                <a
                  href={p.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F87171] hover:underline"
                >
                  YouTube Demo: {p.videoUrl} ↗
                </a>
              )}
              <a
                href={p.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C4B5FD] hover:underline"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (cmd === 'cat socialcare' || cmd === 'socialcare') {
    const sc = projectsData.projects.find((p) => p.id === 'socialcare');
    return (
      <div className="space-y-2 text-xs leading-relaxed">
        <div className="text-[#FB923C] font-semibold">
          &gt; {sc?.title}
        </div>
        <p className="text-[#E4E4E7]">{sc?.description}</p>
        <div className="text-[#D8B4FE]">
          Architecture: {sc?.architectureHighlight}
        </div>
        <div className="flex flex-wrap gap-4 pt-1">
          <a href="https://socialcare.my.id" target="_blank" rel="noopener noreferrer" className="text-[#34D399] underline">
            https://socialcare.my.id ↗
          </a>
          <a href="https://youtu.be/qSPwXIFu1Fg" target="_blank" rel="noopener noreferrer" className="text-[#F87171] underline">
            YouTube Demo ↗
          </a>
          <a href="https://github.com/Aliaaanay/SocialCare" target="_blank" rel="noopener noreferrer" className="text-[#38BDF8] underline">
            GitHub Repo ↗
          </a>
        </div>
      </div>
    );
  }

  if (cmd === 'cat bps' || cmd === 'cat bps-system' || cmd === 'bps') {
    const bps = projectsData.projects.find((p) => p.id === 'bps-system');
    return (
      <div className="space-y-2 text-xs leading-relaxed">
        <div className="text-[#38BDF8] font-semibold">
          &gt; {bps?.title} (PT. Bintang Plastik Sempurna)
        </div>
        <p className="text-[#E4E4E7]">{bps?.description}</p>
        <div className="text-[#D8B4FE]">
          Architecture: {bps?.architectureHighlight}
        </div>
        <div>
          <a href="https://github.com/Aliaaanay/BPS-System-main" target="_blank" rel="noopener noreferrer" className="text-[#34D399] underline">
            https://github.com/Aliaaanay/BPS-System-main ↗
          </a>
        </div>
      </div>
    );
  }

  if (cmd === 'edu') {
    const { education } = academicData;
    return (
      <div className="space-y-2.5 text-xs">
        <div className="border-l-2 border-[#34D399] pl-3">
          <div className="text-[#34D399] font-semibold">
            {education.period} — {education.statusBadge}
          </div>
          <div className="text-white font-semibold">
            {education.degree} | {education.institution}
          </div>
          <p className="text-[#D4D4D8] mt-1">{education.description}</p>
        </div>
        {education.vocational && (
          <div className="border-l-2 border-[#38BDF8] pl-3">
            <div className="text-[#38BDF8] font-semibold">
              {education.vocational.period} — {education.vocational.gpa}
            </div>
            <div className="text-white font-semibold">
              {education.vocational.school} | {education.vocational.major}
            </div>
            <p className="text-[#D4D4D8] mt-1">{education.vocational.subjects}</p>
          </div>
        )}
      </div>
    );
  }

  if (cmd === 'work') {
    const works = erasTimelineData.eras.filter((e) => e.category === 'experience');
    return (
      <div className="space-y-2.5 text-xs">
        <div className="text-[#F472B6] font-semibold">EXPERIENCE LOG (FROM CV):</div>
        {works.map((w, idx) => (
          <div key={idx} className="border-l-2 border-[#F472B6] pl-3 space-y-0.5">
            <div className="text-[#FBBF24] font-semibold">{w.period}</div>
            <div className="text-white font-semibold">{w.title} — {w.tagline}</div>
            <div className="text-[#D4D4D8]">{w.description}</div>
          </div>
        ))}
      </div>
    );
  }

  if (cmd === 'certs') {
    return (
      <div className="space-y-2 text-xs">
        <div className="text-[#34D399] font-semibold">VERIFIED CERTIFICATES:</div>
        {credentialsData.credentials.map((c) => (
          <div key={c.id} className="border-l-2 border-[#34D399] pl-3 space-y-0.5">
            <div className="text-white font-semibold">{c.title}</div>
            <div className="text-[#C4B5FD]">{c.issuer} • {c.date}</div>
            <div className="text-[#9E94B2] text-[11px]">{c.credentialId}</div>
            <a href={c.pdfUrl} target="_blank" rel="noopener noreferrer" className="text-[#38BDF8] underline text-[11px]">
              Buka Dokumen PDF ↗
            </a>
          </div>
        ))}
      </div>
    );
  }

  if (cmd === 'cv') {
    return (
      <div className="space-y-2 text-xs">
        <div className="text-[#34D399]">✓ Dokumen Curriculum Vitae Resmi Siap Diunduh:</div>
        <a
          href={personalInfo.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-3 py-1.5 rounded-lg bg-[#8B5CF6] text-white font-semibold hover:bg-[#7C3AED] transition-colors"
        >
          Download / Lihat {personalInfo.cvFileName} (.PDF) ↗
        </a>
      </div>
    );
  }

  if (cmd === 'contact' || cmd === 'wa') {
    return (
      <div className="space-y-1.5 text-xs text-[#E4E4E7]">
        <div className="text-[#F472B6] font-semibold">DIRECT TRANSMISSION CHANNELS:</div>
        <div>• Email     : <a href={personalInfo.emailComposeUrl} target="_blank" rel="noreferrer" className="text-[#38BDF8] underline">{personalInfo.email}</a></div>
        <div>• GitHub    : <a href={personalInfo.githubUrl} target="_blank" rel="noreferrer" className="text-[#38BDF8] underline">{personalInfo.githubUrl}</a></div>
        <div>• LinkedIn  : <a href={personalInfo.linkedinUrl} target="_blank" rel="noreferrer" className="text-[#38BDF8] underline">Sabrina Luna Apsari Faizah ↗</a></div>
        <div>• Instagram : <a href={personalInfo.instagramUrl} target="_blank" rel="noreferrer" className="text-[#F472B6] underline">{personalInfo.instagramHandle}</a></div>
        <div>• Location  : {personalInfo.location}</div>
      </div>
    );
  }

  if (cmd === 'lang') {
    return (
      <div className="space-y-1 text-xs text-[#E4E4E7]">
        <div className="text-[#FBBF24] font-semibold">LANGUAGES & ENGLISH PROFICIENCY:</div>
        <div>• Bahasa Indonesia : Aktif (Native)</div>
        <div>• Bahasa Inggris   : Pasif • TOEFL Prediction LBU UNPAM Certified (Score: 313, Valid s.d. Nov 2028)</div>
      </div>
    );
  }

  if (cmd === 'music') {
    return (
      <div className="space-y-1 text-xs text-[#E4E4E7]">
        <div className="text-[#F472B6] font-semibold">♪ THE ERAS AUDIO PASS PLAYLIST:</div>
        <div>1. Daylight — Taylor Swift (Lover Original)</div>
        <div>2. Stuck — LANY (Original)</div>
        <div>3. Style (Taylor&apos;s Version) — Taylor Swift</div>
        <div>4. Lover — Taylor Swift (Original)</div>
        <div>5. About You — The 1975 (Original)</div>
        <div className="text-[#9E94B2] italic pt-1">*Gunakan pemutar musik pada kartu Pass di bagian Hero atas!</div>
      </div>
    );
  }

  return (
    <div className="text-xs text-[#F87171]">
      bash: perintah &apos;{rawCmd}&apos; tidak ditemukan. Ketik <span className="text-[#F472B6] underline">help</span> untuk melihat daftar perintah.
    </div>
  );
};

export const DeveloperConsole = ({ isModal = false, onClose }) => {
  const [inputValue, setInputValue] = useState('');
  const [history, setHistory] = useState([
    {
      id: 'init-welcome',
      cmd: null,
      output: renderCommandOutput('help'),
    },
  ]);
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    if (isModal && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isModal]);

  const executeCommand = (commandText) => {
    const trimmed = commandText.trim();
    if (!trimmed) return;

    if (trimmed.toLowerCase() === 'clear') {
      setHistory([]);
      setInputValue('');
      setCmdHistory((prev) => [trimmed, ...prev]);
      setHistoryIndex(-1);
      return;
    }

    setHistory((prev) => [
      ...prev,
      {
        id: `cmd-${prev.length}-${trimmed}`,
        cmd: trimmed,
        output: renderCommandOutput(trimmed),
      },
    ]);
    setCmdHistory((prev) => [trimmed, ...prev]);
    setHistoryIndex(-1);
    setInputValue('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(inputValue);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const partial = inputValue.trim().toLowerCase();
      if (!partial) return;
      const match = COMMAND_LIST.find((c) => c.cmd.startsWith(partial));
      if (match) {
        setInputValue(match.cmd);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, cmdHistory.length - 1);
      setHistoryIndex(nextIdx);
      setInputValue(cmdHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInputValue('');
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInputValue(cmdHistory[nextIdx]);
      }
    }
  };

  return (
    <div
      className="w-full rounded-2xl overflow-hidden bg-[#180E22] border border-[#472F5B] shadow-2xl shadow-[#241630]/35 text-[#F2ECF8] font-mono flex flex-col"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Top Terminal Title Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#241630] border-b border-[#3D274D] select-none">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#EF4444]"></span>
            <span className="w-3 h-3 rounded-full bg-[#F59E0B]"></span>
            <span className="w-3 h-3 rounded-full bg-[#10B981]"></span>
          </div>
          <span className="text-[11px] sm:text-xs text-[#F2ECF8] flex items-center gap-1.5">
            <span className="text-[#DFB6C6]">&gt;_</span>
            <span>sabrina@luna-dev:~ (bash)</span>
          </span>
        </div>

        <div className="flex items-center gap-3 text-[10px] text-[#B8A5BD]">
          <span className="hidden sm:inline">TTY1 // 80x24</span>
          {onClose && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="p-1 rounded hover:bg-white/10 text-[#D4C6EA] hover:text-white transition-colors cursor-pointer"
              aria-label="Close Console"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* CHIPS Bar */}
      <div className="px-4 py-2 bg-[#1D1228] border-b border-[#342146] flex items-center gap-1.5 overflow-x-auto">
        <span className="text-[10px] text-[#B8A5BD] uppercase mr-1 shrink-0">CHIPS:</span>
        {COMMAND_LIST.map((chip) => (
          <button
            key={chip.cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              executeCommand(chip.cmd);
            }}
            className="px-2.5 py-0.5 rounded bg-[#2B1B3A] hover:bg-[#9E5D77] text-[10px] text-[#E4DCF4] hover:text-white border border-[#4B3161] transition-colors shrink-0 cursor-pointer"
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* Scrollable Terminal Body */}
      <div
        ref={bodyRef}
        className={`p-4 sm:p-6 overflow-y-auto space-y-5 ${
          isModal ? 'h-[58vh] sm:h-[420px]' : 'h-[380px] sm:h-[430px]'
        }`}
      >
        {/* Pixel Block ASCII Banner */}
        <div className="space-y-2 select-none">
          <pre className="hidden md:block text-[9px] lg:text-[10.5px] leading-[1.15] text-[#DFB6C6] font-bold overflow-x-auto">
            {ASCII_BANNER.join('\n')}
          </pre>
          <pre className="md:hidden text-[7px] sm:text-[8.5px] leading-[1.15] text-[#DFB6C6] font-bold overflow-x-auto">
            {MINI_ASCII_BANNER.join('\n')}
          </pre>
          <div className="text-[11px] sm:text-xs space-y-0.5 pt-1">
            <div className="text-[#F2D7E3]">
              Interactive Developer Console v2.6 (sabrina-eras-code)
            </div>
            <div className="text-[#B8A5BD]">
              Sabrina Luna Apsari Faizah — Full-Stack Web Developer &amp; Data Analyst
            </div>
          </div>
        </div>

        {/* Dynamic Command Outputs */}
        <div className="space-y-4">
          {history.map((item) => (
            <div key={item.id} className="space-y-2">
              {item.cmd && (
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-[#34D399]">sabrina@luna-dev</span>
                  <span className="text-[#71717A]">:~$</span>
                  <span className="text-white font-semibold">{item.cmd}</span>
                </div>
              )}
              <div>{item.output}</div>
            </div>
          ))}
        </div>

        {/* Live Prompt Input */}
        <div className="flex items-center gap-2 text-xs pt-1">
          <span className="text-[#34D399] shrink-0">sabrina@luna-dev</span>
          <span className="text-[#71717A] shrink-0">:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="ketik perintah (misal: cat socialcare, projects, cv)..."
            className="flex-1 bg-transparent text-white placeholder-[#52525B] focus:outline-hidden text-xs font-mono"
            spellCheck={false}
            autoComplete="off"
          />
          <button
            type="button"
            onClick={() => executeCommand(inputValue)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#321F44] hover:bg-[#9E5D77] text-[10px] text-[#F2ECF8] hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <CornerDownLeft className="w-3 h-3" />
            <span>Run</span>
          </button>
        </div>
      </div>

      {/* Bottom Terminal Status Bar */}
      <div className="px-4 py-2 bg-[#1D1228] border-t border-[#342146] flex items-center justify-between text-[10px] text-[#B8A5BD] select-none">
        <div className="flex items-center gap-3">
          <span>
            <kbd className="px-1.5 py-0.5 rounded bg-[#2B1B3A] text-[#E4DCF4] border border-[#4B3161]">TAB</kbd> Auto-complete
          </span>
          <span className="hidden sm:inline">
            <kbd className="px-1.5 py-0.5 rounded bg-[#2B1B3A] text-[#E4DCF4] border border-[#4B3161]">↑↓</kbd> History
          </span>
          <span>
            <kbd className="px-1.5 py-0.5 rounded bg-[#2B1B3A] text-[#E4DCF4] border border-[#4B3161]">↵</kbd> Run
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[#10B981]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse"></span>
          <span>SESSION: ACTIVE</span>
        </div>
      </div>
    </div>
  );
};

// Centered Modal Overlay triggered from Navbar / Button (matching Screenshot 2)
export const DeveloperConsoleModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#241630]/75 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        <DeveloperConsole isModal onClose={onClose} />
      </div>
    </div>
  );
};

// Inline Section Wrapper for Page Visibility
export const ConsoleTriggerButton = ({ onClick, className = '' }) => (
  <button
    type="button"
    onClick={onClick}
    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#241630] text-[#F2D7E3] hover:bg-[#362247] border border-[#5B4268]/70 text-xs font-mono font-medium shadow-xs transition-all cursor-pointer ${className}`}
  >
    <Terminal className="w-3.5 h-3.5 text-[#C4849C]" />
    <span>Console &gt;_</span>
  </button>
);

export default DeveloperConsole;
