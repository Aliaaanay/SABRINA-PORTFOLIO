import { useState } from 'react';
import { Terminal, Maximize2 } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { EraWatermark } from '../components/EraWatermark';
import { DeveloperConsole, DeveloperConsoleModal } from '../components/DeveloperConsole';
import { SabrinaButterfly } from '../components/SabrinaSignatureAssets';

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
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase bg-[#241630] text-[#F2D7E3] border border-[#5B4268]/70 mb-2">
                <Terminal className="w-3.5 h-3.5 text-[#C4849C]" />
                <span>Interactive Explorer Mode</span>
              </div>
              <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#241630]">
                Eksplorasi Portofolio Lewat Developer Console
              </h2>
              <p className="text-xs sm:text-sm text-[#362247] font-medium mt-1.5 bg-[#FBF8FA]/85 backdrop-blur-md px-4 py-2 rounded-xl border border-[#DFC5D4] shadow-2xs inline-block">
                Klik chip perintah (seperti <code className="font-mono text-[#9E5D77] font-semibold">cat socialcare</code>, <code className="font-mono text-[#9E5D77] font-semibold">projects</code>, <code className="font-mono text-[#9E5D77] font-semibold">certs</code>, <code className="font-mono text-[#9E5D77] font-semibold">cv</code>) atau ketik langsung perintah CLI.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="hidden sm:block pointer-events-none select-none" aria-hidden="true">
                <SabrinaButterfly variant="moonlight" size={30} opacity={0.88} wingSpeed="0.92s" />
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FBF8FA]/92 text-[#241630] hover:bg-[#F8E8EE] border border-[#E6D4DF] hover:border-[#C4849C] text-xs font-mono font-semibold shadow-2xs transition-colors shrink-0 cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#9E5D77]" />
                <span>Buka Mode Popup</span>
              </button>
            </div>
          </div>

          <DeveloperConsole />
        </div>
      </div>

      <DeveloperConsoleModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
};

export default DeveloperConsoleSection;
