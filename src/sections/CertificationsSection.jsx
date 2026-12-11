import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  ArrowUpRight,
  Network,
  GraduationCap,
  FileText,
  ExternalLink,
  X,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { Card } from '../components/Card';
import { EraWatermark } from '../components/EraWatermark';
import { credentialsData } from '../data/portfolioData';
import { SabrinaMonogram, SignatureRibbon } from '../components/SabrinaSignatureAssets';

export const CertificationsSection = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Network':
        return <Network className="w-5 h-5 text-[#5B4268]" />;
      case 'Award':
        return <Award className="w-5 h-5 text-[#9E5D77]" />;
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5 text-[#5B4268]" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-[#9E5D77]" />;
    }
  };

  return (
    <section id="credentials" className="relative py-12 sm:py-16 scroll-mt-24 overflow-hidden">
      <EraWatermark era="Speak Now" subtitle="TAYLOR SWIFT • VERIFIED EDITION" align="left" />
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <SectionHeader
          number="CERTIFIED"
          label="LICENSES & CREDENTIALS"
          actionText={credentialsData.badgeCount}
          actionHref="#credentials"
        />

        {/* Intro Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <SabrinaMonogram size="xs" variant="light" />
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase bg-[#F8E8EE]/90 text-[#5B4268] border border-[#DFC5D4]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#9E5D77]" />
              VERIFIED ACADEMIC & INDUSTRY CREDENTIALS
            </span>
            <SignatureRibbon width={28} color="#C4849C" opacity={0.8} />
          </div>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-[#241630] mb-3">
            {credentialsData.title}
          </h2>
          <p className="text-sm sm:text-base text-[#362247] font-medium leading-relaxed bg-[#FBF8FA]/85 backdrop-blur-md px-5 py-2.5 rounded-2xl border border-[#DFC5D4] shadow-2xs inline-block">
            {credentialsData.subtitle}
          </p>
        </div>

        {/* 3 Real Certificates Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {credentialsData.credentials.map((cred) => (
            <Card
              key={cred.id}
              className="p-6 flex flex-col justify-between border-[#E6D4DF] hover:border-[#C4849C]/70 hover:shadow-xl transition-all duration-300 group"
            >
              <div>
                {/* Header: Icon / Cisco Badge & Verified Status */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  {cred.badgeImage ? (
                    <div className="flex items-center gap-3">
                      <img
                        src={cred.badgeImage}
                        alt={cred.title}
                        className="w-16 h-16 rounded-2xl object-contain border border-[#DFC5D4] bg-white p-1 shadow-sm group-hover:scale-105 transition-transform"
                      />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-2xl bg-[#EFEAF8] border border-[#D4C6EA] flex items-center justify-center shadow-xs">
                      {getIcon(cred.icon)}
                    </div>
                  )}

                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase bg-[#F0FDF4] text-[#16A34A] border border-[#BBF7D0] font-semibold shrink-0">
                    <CheckCircle2 className="w-3 h-3" />
                    {cred.status}
                  </span>
                </div>

                {/* Title & Issuer */}
                <h3 className="font-serif font-bold text-xl text-[#241630] mb-1.5 leading-snug group-hover:text-[#9E5D77] transition-colors">
                  {cred.title}
                </h3>

                <p className="text-xs font-mono text-[#9E5D77] font-medium mb-2">
                  {cred.issuer}
                </p>

                <div className="text-[11px] font-mono text-[#86728E] mb-3">
                  {cred.date}
                </div>

                <p className="text-xs sm:text-sm text-[#5A4963] leading-relaxed mb-4">
                  {cred.description}
                </p>

                {/* Specific Detail Box per Certificate */}
                {cred.scoreHighlight && (
                  <div className="bg-[#EFEAF8]/80 px-3.5 py-2.5 rounded-xl border border-[#D4C6EA] mb-4">
                    <div className="text-xs font-mono font-bold text-[#5B4268] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#9E5D77]" />
                      <span>{cred.scoreHighlight}</span>
                    </div>
                  </div>
                )}

                {cred.highlights && (
                  <div className="space-y-1.5 mb-4">
                    {cred.highlights.map((hl, idx) => (
                      <div
                        key={idx}
                        className="text-[11px] text-[#241630] bg-[#F8E8EE]/45 px-3 py-1.5 rounded-lg border border-[#E6D4DF] flex items-center gap-1.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C4849C] shrink-0"></span>
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                )}

                {cred.scoreBreakdown && (
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {cred.scoreBreakdown.map((item, idx) => (
                      <div
                        key={idx}
                        className="bg-[#F8E8EE]/45 p-2 rounded-xl border border-[#E6D4DF] text-center"
                      >
                        <div className="text-[10px] font-mono text-[#5A4963] truncate">
                          {item.label}
                        </div>
                        <div className="font-serif font-bold text-base text-[#241630]">
                          {item.value}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {cred.transcriptModules && (
                  <div className="bg-[#F8E8EE]/45 p-3 rounded-xl border border-[#E6D4DF] mb-4">
                    <div className="text-[10px] font-mono uppercase text-[#9E5D77] font-semibold mb-1.5">
                      Transkrip 16 Modul Cisco SRWE
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {cred.transcriptModules.slice(0, 6).map((mod, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-mono bg-[#FBF8FA] px-2 py-0.5 rounded border border-[#E6D4DF] text-[#241630]"
                        >
                          {mod.name}
                        </span>
                      ))}
                      <span className="text-[10px] font-mono text-[#5B4268] px-1.5 py-0.5 font-semibold">
                        +{cred.transcriptModules.length - 6} modul lainnya (Nilai 87 / A)
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Verification ID & Action */}
              <div className="pt-4 border-t border-[#E6D4DF] space-y-3">
                <div className="text-[10px] font-mono text-[#86728E] truncate" title={cred.credentialId}>
                  {cred.credentialId}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <button
                    onClick={() => setSelectedCert(cred)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#241630] text-white hover:bg-[#5B4268] text-[11px] font-mono font-medium transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#DFC5D4]" />
                    <span>Detail & Pratinjau</span>
                  </button>

                  <a
                    href={cred.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#5B4268] hover:text-[#9E5D77] transition-colors group"
                  >
                    <span>PDF Asli</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Certificate Detail & Transcript / PDF Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#241630]/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#FBF8FA] rounded-3xl shadow-2xl border border-[#DFC5D4] max-h-[90vh] overflow-y-auto p-6 sm:p-8 text-[#241630]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-[#5A4963] hover:text-[#241630] hover:bg-[#F8E8EE] transition-colors cursor-pointer"
              aria-label="Close Certificate Modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6 pr-8">
              {selectedCert.badgeImage && (
                <img
                  src={selectedCert.badgeImage}
                  alt={selectedCert.title}
                  className="w-20 h-20 rounded-2xl object-contain border border-[#DFC5D4] bg-white p-1.5 shadow-sm shrink-0"
                />
              )}
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase bg-[#F0FDF4] text-[#16A34A] border border-[#BBF7D0] mb-2">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {selectedCert.status}
                </div>
                <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#241630] mb-1">
                  {selectedCert.title}
                </h3>
                <p className="text-xs sm:text-sm font-mono text-[#9E5D77]">
                  {selectedCert.issuer} • {selectedCert.date}
                </p>
              </div>
            </div>

            {/* Metadata Box */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#F8E8EE]/55 p-4 rounded-2xl border border-[#E6D4DF] mb-6 text-xs">
              <div>
                <span className="font-mono text-[10px] uppercase text-[#86728E] block">
                  ID Sertifikat / Nomor
                </span>
                <span className="font-mono font-semibold text-[#241630]">
                  {selectedCert.credentialId}
                </span>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase text-[#86728E] block">
                  Instruktur / Penandatangan
                </span>
                <span className="font-medium text-[#241630]">
                  {selectedCert.instructor}
                </span>
              </div>
            </div>

            {/* Optional Full 16-Module Transcript Table */}
            {selectedCert.transcriptModules && (
              <div className="mb-6">
                <h4 className="text-xs font-mono uppercase text-[#9E5D77] font-semibold mb-3">
                  Transkrip Nilai Resmi Pelatihan Kredensial Mikro (Total 70 JP • Nilai 87 • Grade A)
                </h4>
                <div className="overflow-x-auto rounded-2xl border border-[#E6D4DF]">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#EFEAF8] text-[#5B4268] font-mono text-[11px]">
                      <tr>
                        <th className="px-3 py-2.5">Unit</th>
                        <th className="px-3 py-2.5">Nama Modul Pelatihan</th>
                        <th className="px-3 py-2.5 text-center">JP</th>
                        <th className="px-3 py-2.5 text-center">Nilai</th>
                        <th className="px-3 py-2.5 text-center">Grade</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E6D4DF]">
                      {selectedCert.transcriptModules.map((mod, idx) => (
                        <tr key={idx} className="hover:bg-[#F8E8EE]/60">
                          <td className="px-3 py-2 font-mono text-[#9E5D77] whitespace-nowrap">
                            {mod.code}
                          </td>
                          <td className="px-3 py-2 font-medium text-[#241630]">
                            {mod.name}
                          </td>
                          <td className="px-3 py-2 font-mono text-center text-[#5A4963]">
                            {mod.jp}
                          </td>
                          <td className="px-3 py-2 font-mono text-center font-semibold text-[#241630]">
                            {mod.score}
                          </td>
                          <td className="px-3 py-2 font-mono text-center">
                            <span className="px-2 py-0.5 rounded-full bg-[#F0FDF4] text-[#16A34A] border border-[#BBF7D0] text-[10px] font-bold">
                              {mod.grade}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Embedded PDF Preview */}
            {selectedCert.pdfUrl && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono uppercase text-[#86728E]">
                    Dokumen Sertifikat Resmi (PDF)
                  </span>
                  <a
                    href={selectedCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono text-[#5B4268] hover:text-[#9E5D77] hover:underline"
                  >
                    <span>Buka PDF di Tab Baru</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <div className="w-full h-[380px] sm:h-[460px] rounded-2xl overflow-hidden border border-[#E6D4DF] bg-[#F8E8EE]/40">
                  <iframe
                    src={selectedCert.pdfUrl}
                    title={selectedCert.title}
                    className="w-full h-full"
                  />
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-[#E6D4DF]">
              <a
                href={selectedCert.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#5B4268] text-white hover:bg-[#9E5D77] text-xs font-mono transition-colors"
              >
                <span>Buka / Unduh PDF</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={() => setSelectedCert(null)}
                className="px-5 py-2 rounded-full bg-[#241630] text-white hover:bg-[#362247] text-xs font-medium transition-colors cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CertificationsSection;
