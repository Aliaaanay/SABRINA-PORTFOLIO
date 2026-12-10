import { useState } from 'react';
import { Terminal, Maximize2 } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { EraWatermark } from '../components/EraWatermark';
import { DeveloperConsole, DeveloperConsoleModal } from '../components/DeveloperConsole';

export const DeveloperConsoleSection = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="console" className="relative py-10 sm:py-14 scroll-mt-24 overflow-hidden">
      <EraWatermark era="Red" subtitle="TAYLOR SWIFT • CLI EDITION" align="left" />
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <SectionHeader
          number="CLI CONSOLE"
          label="INTERACTIVE DEVELOPER TERMINAL"
          actionText="TTY1 // bash"
          actionHref="#console"
        />

        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase bg-[#161021] text-[#F472B6] border border-[#3B2A5A] mb-2">
                <Terminal className="w-3.5 h-3.5 text-[#A855F7]" />
                <span>Interactive Explorer Mode</span>
              </div>
              <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#191424]">
                Eksplorasi Portofolio Lewat Developer Console
              </h2>
              <p className="text-xs sm:text-sm text-[#241E2B] font-medium mt-1.5 bg-white/85 backdrop-blur-sm px-4 py-2 rounded-xl border border-[#FBCFE8] shadow-2xs inline-block">
                Klik chip perintah (seperti <code className="font-mono text-[#9D174D] font-semibold">cat socialcare</code>, <code className="font-mono text-[#9D174D] font-semibold">projects</code>, <code className="font-mono text-[#9D174D] font-semibold">certs</code>, <code className="font-mono text-[#9D174D] font-semibold">cv</code>) atau ketik langsung perintah CLI.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#191424] hover:bg-[#FAF5FF] border border-[#EDE8E0] hover:border-[#8B5CF6] text-xs font-mono font-semibold shadow-2xs transition-colors shrink-0 cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5 text-[#7E42D6]" />
              <span>Buka Mode Popup</span>
            </button>
          </div>

          <DeveloperConsole />
        </div>
      </div>

      <DeveloperConsoleModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
};

export default DeveloperConsoleSection;
