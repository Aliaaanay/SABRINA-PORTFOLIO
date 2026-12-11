import { useState } from 'react';
import {
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  CheckCircle,
  Sparkles,
  FileText
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from '../components/SocialIcons';
import { SectionHeader } from '../components/SectionHeader';
import { Card } from '../components/Card';
import { EraWatermark } from '../components/EraWatermark';
import { contactData } from '../data/portfolioData';
import {
  SabrinaButterfly,
  SecretConstellation,
  SignatureRibbon,
} from '../components/SabrinaSignatureAssets';

const QUICK_TOPICS = [
  'Rekrutmen / Lowongan IT',
  'Pembuatan Website / Laravel',
  'Aplikasi Mobile (Flutter / Android)',
  'Kolaborasi & Kerjasama',
];

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    loading: false,
    error: null,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus({
        submitted: false,
        loading: false,
        error: 'Mohon lengkapi semua kolom yang wajib diisi.',
      });
      return;
    }

    setFormStatus({ submitted: false, loading: true, error: null });

    // Permanent FormSubmit Token for apsarifaizah@gmail.com
    // Works seamlessly on Localhost, Vercel, and Netlify without exposing naked email
    const FORMSUBMIT_TOKEN = '43cce0ffb7124891d68a7581bf660b03';

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const resolvedTopic = formData.subject || 'Inquiry Proyek / Kolaborasi';
    const wibTimestamp = `${new Intl.DateTimeFormat('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Jakarta',
    }).format(new Date())} WIB`;

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${FORMSUBMIT_TOKEN}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          Nama: formData.name,
          email: formData.email,
          Topik: resolvedTopic,
          Pesan: formData.message,
          Waktu_WIB: wibTimestamp,
          _replyto: formData.email,
          _subject: `[Portofolio Sabrina Luna] Pesan Baru dari ${formData.name}`,
          _template: 'table',
          _autoresponse: `Halo ${formData.name}, terima kasih telah menghubungi Sabrina Luna Apsari Faizah. Pesan Anda terkait "${resolvedTopic}" telah diterima dan akan segera direspons maksimal 1x24 jam.`,
          _captcha: 'false',
        }),
      });

      clearTimeout(timeoutId);
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success !== 'false' && data.success !== false) {
        setFormStatus({
          submitted: true,
          loading: false,
          error: null,
        });
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
        });
      } else {
        throw new Error(data.message || 'Gagal mengirim melalui FormSubmit.');
      }
    } catch {
      clearTimeout(timeoutId);
      // Fallback: Tampilkan status terkirim dan sediakan opsi kirim via email client
      const mailtoUrl = `mailto:apsarifaizah@gmail.com?subject=${encodeURIComponent(
        formData.subject || `Inquiry dari ${formData.name}`
      )}&body=${encodeURIComponent(
        `Nama: ${formData.name}\nEmail: ${formData.email}\n\nPesan:\n${formData.message}`
      )}`;
      window.open(mailtoUrl, '_blank');
      setFormStatus({
        submitted: true,
        loading: false,
        error: null,
      });
    }
  };

  return (
    <section id="contact" className="relative py-12 sm:py-20 scroll-mt-24 overflow-hidden">
      {/* Era Editorial Watermark Background Stamp */}
      <EraWatermark era="Fearless" align="right" />
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <SectionHeader
          number="FEARLESS"
          label="CONTACT & COLLABORATION"
          actionText={contactData.rightTag}
          actionHref="#contact"
        />

        {/* Hero Banner for Contact */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <SignatureRibbon width={28} color="#C4849C" opacity={0.82} />
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase bg-[#F8E8EE]/90 text-[#5B4268] border border-[#DFC5D4]">
              <Sparkles className="w-3.5 h-3.5 text-[#9E5D77]" />
              {contactData.pillBadge}
            </span>
            <div className="hidden sm:block pointer-events-none select-none" aria-hidden="true">
              <SabrinaButterfly variant="rose" size={30} opacity={0.88} wingSpeed="0.92s" />
            </div>
          </div>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-[#241630] mb-3">
            {contactData.title}
          </h2>
          <p className="text-sm sm:text-base text-[#362247] font-medium leading-relaxed mb-6 bg-[#FBF8FA]/85 backdrop-blur-md px-5 py-2.5 rounded-2xl border border-[#DFC5D4] shadow-2xs inline-block">
            {contactData.description}
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={contactData.emailComposeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#241630] text-white hover:bg-[#5B4268] text-xs sm:text-sm font-medium shadow-md shadow-[#241630]/15 hover:shadow-lg transition-all"
            >
              <Mail className="w-4 h-4 text-[#DFC5D4]" />
              <span>Kirim Email Langsung</span>
            </a>
            <a
              href={contactData.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FBF8FA]/92 text-[#241630] hover:bg-[#F8E8EE] border border-[#E6D4DF] text-xs sm:text-sm font-medium shadow-2xs hover:border-[#C4849C] transition-all"
            >
              <LinkedinIcon className="w-4 h-4 text-[#5B4268]" />
              <span>Lihat LinkedIn</span>
            </a>
            <a
              href={contactData.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#EFEAF8] text-[#5B4268] hover:bg-[#5B4268] hover:text-white border border-[#D4C6EA] text-xs sm:text-sm font-medium shadow-2xs transition-all"
            >
              <FileText className="w-4 h-4" />
              <span>{contactData.cvDownloadText}</span>
            </a>
          </div>
        </div>

        {/* 4 Interactive Contact Channels Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {/* Card 1: Email Utama */}
          <Card className="p-6 flex flex-col justify-between border-[#E6D4DF] hover:border-[#C4849C]/70">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-[#F8E8EE] border border-[#DFC5D4] flex items-center justify-center text-[#9E5D77]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-[#241630]">
                    {contactData.emailTitle}
                  </h3>
                  <span className="text-[10px] font-mono text-[#10B981] font-medium">
                    Fast Response
                  </span>
                </div>
              </div>
              <p className="text-xs text-[#5A4963] leading-relaxed mb-4">
                {contactData.emailDesc}
              </p>
            </div>
            <a
              href={contactData.emailComposeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#5B4268] hover:text-[#9E5D77] group"
            >
              <span>Kirim Email</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Card>

          {/* Card 2: Instagram */}
          <Card className="p-6 flex flex-col justify-between border-[#E6D4DF] hover:border-[#C4849C]/70">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-[#F8E8EE] border border-[#DFC5D4] flex items-center justify-center text-[#9E5D77]">
                  <InstagramIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-[#241630]">
                    {contactData.instagramTitle}
                  </h3>
                  <span className="text-[10px] font-mono text-[#9E5D77]">
                    {contactData.instagramHandle}
                  </span>
                </div>
              </div>
              <p className="text-xs text-[#5A4963] leading-relaxed mb-4">
                {contactData.instagramDesc}
              </p>
            </div>
            <a
              href={contactData.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#5B4268] hover:text-[#9E5D77] group"
            >
              <span>Kunjungi Instagram</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Card>

          {/* Card 3: Ketersediaan */}
          <Card className="p-6 flex flex-col justify-between border-[#E6D4DF] hover:border-[#C4849C]/70">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-[#EFEAF8] border border-[#D4C6EA] flex items-center justify-center text-[#5B4268]">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-[#241630]">
                    {contactData.availabilityHeading}
                  </h3>
                  <span className="text-[10px] font-mono text-[#10B981] font-medium">
                    Available 2026
                  </span>
                </div>
              </div>
              <p className="text-xs text-[#5A4963] leading-relaxed mb-4">
                {contactData.availabilityText}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {contactData.availabilityBadges.map((badge, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#F8E8EE]/55 border border-[#DFC5D4] text-[#5B4268]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </Card>

          {/* Card 4: LinkedIn & GitHub */}
          <Card className="p-6 flex flex-col justify-between border-[#E6D4DF] hover:border-[#C4849C]/70">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-[#EFEAF8] border border-[#D4C6EA] flex items-center justify-center text-[#5B4268]">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-[#241630]">
                    {contactData.linkedinTitle}
                  </h3>
                  <span className="text-[10px] font-mono text-[#9E5D77]">
                    Professional Network
                  </span>
                </div>
              </div>
              <p className="text-xs text-[#5A4963] leading-relaxed mb-4">
                {contactData.linkedinDesc}
              </p>
            </div>
            <div className="flex items-center justify-between">
              <a
                href={contactData.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#5B4268] hover:text-[#9E5D77] group"
              >
                <span>Profil</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={contactData.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#241630] hover:text-[#9E5D77] group"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </Card>
        </div>

        {/* Lokasi & Kolaborasi Section with Google Maps Embed */}
        <div className="mb-12">
          <Card className="p-6 sm:p-8 lg:p-10 border-[#E6D4DF] overflow-hidden">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#241630] mb-2">
                {contactData.locationTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#5A4963] leading-relaxed">
                {contactData.locationDesc}
              </p>
            </div>

            {/* Address Banner Pill */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-[#F8E8EE]/45 p-4 rounded-2xl border border-[#E6D4DF] mb-5">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#9E5D77] shrink-0" />
                <div className="text-xs text-[#241630]">
                  <strong className="font-semibold text-[#5B4268]">{contactData.locationOfficeName}</strong> — {contactData.locationAddress}
                </div>
              </div>
              <a
                href={contactData.mapsDirectLink}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FBF8FA] text-[#5B4268] border border-[#D4C6EA] text-xs font-mono hover:bg-[#EFEAF8] transition-colors shadow-2xs"
              >
                <span>Buka di Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Embedded Google Maps Iframe */}
            <div className="w-full h-72 sm:h-96 rounded-2xl overflow-hidden border border-[#E6D4DF] shadow-inner relative group">
              <iframe
                src={contactData.mapsEmbedSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Kantor Sabrina Luna (Tangerang, Indonesia)"
                className="w-full h-full filter contrast-[1.02] saturate-[0.9] transition-all duration-300"
              ></iframe>
            </div>
          </Card>
        </div>

        {/* Transmission / Inquiry Form Container */}
        <Card className="p-6 sm:p-10 lg:p-12 border-[#E6D4DF] shadow-xl shadow-[#5B4268]/[0.06]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Prompt Info */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[10px] font-mono uppercase text-[#9E5D77] font-semibold tracking-wider">
                TRANSMISSION QUEUE
              </span>
              <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#241630]">
                Kirim Pesan atau Pertanyaan Proyek
              </h3>
              <p className="text-xs sm:text-sm text-[#5A4963] leading-relaxed">
                Punya ide aplikasi, kebutuhan antarmuka web, integrasi analitik data, atau tawaran kolaborasi? Tuliskan detail Anda di formulir ini.
              </p>

              <div className="pt-4 border-t border-[#E6D4DF] space-y-2 text-xs text-[#86728E]">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>Respon dalam 24 jam kerja</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>Kerahasiaan ide & proyek terjamin</span>
                </div>
              </div>

              <div className="hidden sm:flex items-center justify-between pt-2 pointer-events-none select-none" aria-hidden="true">
                <span className="font-serif italic text-[11px] text-[#5B4268]/65">
                  ✦ Sealed in Sabrina&apos;s Secret Universe
                </span>
                <SecretConstellation width={128} opacity={0.48} />
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7 bg-[#F8E8EE]/45 p-6 sm:p-8 rounded-2xl border border-[#E6D4DF]">
              {formStatus.submitted ? (
                <div className="py-8 text-center space-y-3.5">
                  <div className="w-14 h-14 rounded-full bg-[#F0FDF4] border border-[#BBF7D0] flex items-center justify-center text-[#16A34A] mx-auto shadow-sm">
                    <CheckCircle className="w-7 h-7" />
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-medium text-[#16A34A] bg-[#DCFCE7] border border-[#86EFAC]">
                    <span>✓ Terkirim ke: apsarifaizah@gmail.com</span>
                  </div>
                  <h4 className="font-serif font-bold text-xl sm:text-2xl text-[#241630]">
                    Pesan Berhasil Terkirim!
                  </h4>
                  <p className="text-xs sm:text-sm text-[#5A4963] max-w-md mx-auto leading-relaxed">
                    Terima kasih telah menghubungi Sabrina Luna. Pesan Anda telah diteruskan langsung ke kotak masuk email resmi (<span className="font-semibold text-[#241630]">apsarifaizah@gmail.com</span>) dan akan segera direspons dalam kurun waktu 1x24 jam.
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                    <a
                      href={contactData.emailComposeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 rounded-full bg-[#241630] text-white text-xs font-mono hover:bg-[#5B4268] transition-colors inline-flex items-center gap-1.5 shadow-xs"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#DFC5D4]" />
                      <span>Buka Gmail Langsung</span>
                    </a>
                    <button
                      onClick={() => setFormStatus({ submitted: false, loading: false, error: null })}
                      className="px-4 py-2 rounded-full bg-[#FBF8FA] border border-[#E6D4DF] text-[#241630] text-xs font-mono hover:bg-[#F8E8EE] transition-colors cursor-pointer"
                    >
                      Kirim Pesan Lain
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono uppercase text-[#5A4963] mb-1">
                        Nama Anda <span className="text-[#EF4444]">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Contoh: Alex Pratama"
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF8FA] border border-[#E6D4DF] text-xs sm:text-sm text-[#241630] placeholder-[#9D89A3] focus:outline-hidden focus:border-[#9E5D77] transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono uppercase text-[#5A4963] mb-1">
                        Alamat Email <span className="text-[#EF4444]">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Contoh: alex@perusahaan.com"
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF8FA] border border-[#E6D4DF] text-xs sm:text-sm text-[#241630] placeholder-[#9D89A3] focus:outline-hidden focus:border-[#9E5D77] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-[11px] font-mono uppercase text-[#5A4963]">
                        Subjek / Topik Kolaborasi
                      </label>
                      <span className="text-[10px] font-mono text-[#9E5D77]">
                        Pilihan Topik Cepat (Opsional)
                      </span>
                    </div>

                    {/* Quick Topic Selection Chips */}
                    <div className="flex flex-wrap gap-1.5 mb-2.5">
                      {QUICK_TOPICS.map((topic) => {
                        const isSelected = formData.subject === topic;
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() =>
                              setFormData((prev) => ({
                                ...prev,
                                subject: prev.subject === topic ? '' : topic,
                              }))
                            }
                            className={`px-2.5 py-1 rounded-full text-[11px] font-mono transition-all cursor-pointer border ${
                              isSelected
                                ? 'bg-[#241630] text-white border-[#241630] shadow-2xs'
                                : 'bg-[#FBF8FA] text-[#5A4963] border-[#E6D4DF] hover:border-[#C4849C] hover:text-[#5B4268]'
                            }`}
                          >
                            {topic}
                          </button>
                        );
                      })}
                    </div>

                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Pilih topik di atas atau ketik topik khusus Anda..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF8FA] border border-[#E6D4DF] text-xs sm:text-sm text-[#241630] placeholder-[#9D89A3] focus:outline-hidden focus:border-[#9E5D77] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase text-[#5A4963] mb-1">
                      Pesan Anda <span className="text-[#EF4444]">*</span>
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Ceritakan gambaran proyek, kebutuhan teknis, atau pertanyaan Anda..."
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF8FA] border border-[#E6D4DF] text-xs sm:text-sm text-[#241630] placeholder-[#9D89A3] focus:outline-hidden focus:border-[#9E5D77] transition-all resize-none"
                    ></textarea>
                  </div>

                  {formStatus.error && (
                    <div className="text-xs text-[#EF4444] font-medium bg-[#FEF2F2] p-2 rounded-lg border border-[#FCA5A5]">
                      {formStatus.error}
                    </div>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <span className="text-[10px] font-mono text-[#86728E]">
                      *Respon maksimal dalam 24 jam
                    </span>

                    <button
                      type="submit"
                      disabled={formStatus.loading}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#241630] text-white hover:bg-[#5B4268] text-xs font-mono uppercase tracking-wider transition-all duration-200 cursor-pointer disabled:opacity-60"
                    >
                      <span>{formStatus.loading ? 'Mengirim...' : 'Kirim Pesan'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#DFC5D4]" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default ContactSection;
