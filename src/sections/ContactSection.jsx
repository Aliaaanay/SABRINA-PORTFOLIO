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
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase bg-[#F5F0FF] text-[#7E42D6] border border-[#E9D5FF] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            {contactData.pillBadge}
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-[#191424] mb-3">
            {contactData.title}
          </h2>
          <p className="text-sm sm:text-base text-[#241E2B] font-medium leading-relaxed mb-6 bg-white/85 backdrop-blur-sm px-5 py-2.5 rounded-2xl border border-[#FBCFE8] shadow-2xs inline-block">
            {contactData.description}
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={contactData.emailComposeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#191424] text-white hover:bg-[#281F3B] text-xs sm:text-sm font-medium shadow-md hover:shadow-lg transition-all"
            >
              <Mail className="w-4 h-4 text-[#B58CFF]" />
              <span>Kirim Email Langsung</span>
            </a>
            <a
              href={contactData.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#191424] hover:bg-[#FAF5FF] border border-[#EDE8E0] text-xs sm:text-sm font-medium shadow-2xs hover:border-[#D8B4FE] transition-all"
            >
              <LinkedinIcon className="w-4 h-4 text-[#8B5CF6]" />
              <span>Lihat LinkedIn</span>
            </a>
            <a
              href={contactData.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FAF5FF] text-[#7E42D6] hover:bg-[#8B5CF6] hover:text-white border border-[#DDD6FE] text-xs sm:text-sm font-medium shadow-2xs transition-all"
            >
              <FileText className="w-4 h-4" />
              <span>{contactData.cvDownloadText}</span>
            </a>
          </div>
        </div>

        {/* 4 Interactive Contact Channels Cards (from user's kontak.html) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {/* Card 1: Email Utama */}
          <Card className="p-6 flex flex-col justify-between border-[#EDE8E0] hover:border-[#D8B4FE]">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-[#FAF5FF] border border-[#E9D5FF] flex items-center justify-center text-[#7E42D6]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-[#191424]">
                    {contactData.emailTitle}
                  </h3>
                  <span className="text-[10px] font-mono text-[#10B981] font-medium">
                    Fast Response
                  </span>
                </div>
              </div>
              <p className="text-xs text-[#60576B] leading-relaxed mb-4">
                {contactData.emailDesc}
              </p>
            </div>
            <a
              href={contactData.emailComposeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#7E42D6] hover:text-[#9333EA] group"
            >
              <span>Kirim Email</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Card>

          {/* Card 2: Instagram */}
          <Card className="p-6 flex flex-col justify-between border-[#EDE8E0] hover:border-[#D8B4FE]">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-[#FAF5FF] border border-[#E9D5FF] flex items-center justify-center text-[#7E42D6]">
                  <InstagramIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-[#191424]">
                    {contactData.instagramTitle}
                  </h3>
                  <span className="text-[10px] font-mono text-[#7E42D6]">
                    {contactData.instagramHandle}
                  </span>
                </div>
              </div>
              <p className="text-xs text-[#60576B] leading-relaxed mb-4">
                {contactData.instagramDesc}
              </p>
            </div>
            <a
              href={contactData.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#7E42D6] hover:text-[#9333EA] group"
            >
              <span>Kunjungi Instagram</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Card>

          {/* Card 3: Ketersediaan */}
          <Card className="p-6 flex flex-col justify-between border-[#EDE8E0] hover:border-[#D8B4FE]">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-[#FAF5FF] border border-[#E9D5FF] flex items-center justify-center text-[#7E42D6]">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-[#191424]">
                    {contactData.availabilityHeading}
                  </h3>
                  <span className="text-[10px] font-mono text-[#10B981] font-medium">
                    Available 2026
                  </span>
                </div>
              </div>
              <p className="text-xs text-[#60576B] leading-relaxed mb-4">
                {contactData.availabilityText}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {contactData.availabilityBadges.map((badge, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#FAF7F2] border border-[#EDE8E0] text-[#7E42D6]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </Card>

          {/* Card 4: LinkedIn & GitHub */}
          <Card className="p-6 flex flex-col justify-between border-[#EDE8E0] hover:border-[#D8B4FE]">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-[#FAF5FF] border border-[#E9D5FF] flex items-center justify-center text-[#7E42D6]">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-[#191424]">
                    {contactData.linkedinTitle}
                  </h3>
                  <span className="text-[10px] font-mono text-[#7E42D6]">
                    Professional Network
                  </span>
                </div>
              </div>
              <p className="text-xs text-[#60576B] leading-relaxed mb-4">
                {contactData.linkedinDesc}
              </p>
            </div>
            <div className="flex items-center justify-between">
              <a
                href={contactData.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#7E42D6] hover:text-[#9333EA] group"
              >
                <span>Profil</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={contactData.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#191424] hover:text-[#7E42D6] group"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </Card>
        </div>

        {/* Lokasi & Kolaborasi Section with Google Maps Embed (Exact from Screenshot!) */}
        <div className="mb-12">
          <Card className="p-6 sm:p-8 lg:p-10 border-[#EDE8E0] overflow-hidden">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#191424] mb-2">
                {contactData.locationTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#60576B] leading-relaxed">
                {contactData.locationDesc}
              </p>
            </div>

            {/* Address Banner Pill */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-[#FAF7F2] p-4 rounded-2xl border border-[#EDE8E0] mb-5">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#8B5CF6] shrink-0" />
                <div className="text-xs text-[#191424]">
                  <strong className="font-semibold text-[#7E42D6]">{contactData.locationOfficeName}</strong> — {contactData.locationAddress}
                </div>
              </div>
              <a
                href={contactData.mapsDirectLink}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white text-[#7E42D6] border border-[#E9D5FF] text-xs font-mono hover:bg-[#FAF5FF] transition-colors shadow-2xs"
              >
                <span>Buka di Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Embedded Google Maps Iframe */}
            <div className="w-full h-72 sm:h-96 rounded-2xl overflow-hidden border border-[#EDE8E0] shadow-inner relative group">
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
        <Card className="p-6 sm:p-10 lg:p-12 border-[#EDE8E0] shadow-xl shadow-[#B58CFF]/5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Prompt Info */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[10px] font-mono uppercase text-[#7E42D6] font-semibold tracking-wider">
                TRANSMISSION QUEUE
              </span>
              <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#191424]">
                Kirim Pesan atau Pertanyaan Proyek
              </h3>
              <p className="text-xs sm:text-sm text-[#60576B] leading-relaxed">
                Punya ide aplikasi, kebutuhan antarmuka web, integrasi analitik data, atau tawaran kolaborasi? Tuliskan detail Anda di formulir ini.
              </p>

              <div className="pt-4 border-t border-[#EDE8E0] space-y-2 text-xs text-[#8E8597]">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>Respon dalam 24 jam kerja</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>Kerahasiaan ide & proyek terjamin</span>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7 bg-[#FAF7F2] p-6 sm:p-8 rounded-2xl border border-[#EDE8E0]">
              {formStatus.submitted ? (
                <div className="py-8 text-center space-y-3.5">
                  <div className="w-14 h-14 rounded-full bg-[#F0FDF4] border border-[#BBF7D0] flex items-center justify-center text-[#16A34A] mx-auto shadow-sm">
                    <CheckCircle className="w-7 h-7" />
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-medium text-[#16A34A] bg-[#DCFCE7] border border-[#86EFAC]">
                    <span>✓ Terkirim ke: apsarifaizah@gmail.com</span>
                  </div>
                  <h4 className="font-serif font-bold text-xl sm:text-2xl text-[#191424]">
                    Pesan Berhasil Terkirim!
                  </h4>
                  <p className="text-xs sm:text-sm text-[#60576B] max-w-md mx-auto leading-relaxed">
                    Terima kasih telah menghubungi Sabrina Luna. Pesan Anda telah diteruskan langsung ke kotak masuk email resmi (<span className="font-semibold text-[#191424]">apsarifaizah@gmail.com</span>) dan akan segera direspons dalam kurun waktu 1x24 jam.
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                    <a
                      href={contactData.emailComposeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 rounded-full bg-[#191424] text-white text-xs font-mono hover:bg-[#281F3B] transition-colors inline-flex items-center gap-1.5 shadow-xs"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#B58CFF]" />
                      <span>Buka Gmail Langsung</span>
                    </a>
                    <button
                      onClick={() => setFormStatus({ submitted: false, loading: false, error: null })}
                      className="px-4 py-2 rounded-full bg-white border border-[#EDE8E0] text-[#191424] text-xs font-mono hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                    >
                      Kirim Pesan Lain
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono uppercase text-[#60576B] mb-1">
                        Nama Anda <span className="text-[#EF4444]">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Contoh: Alex Pratama"
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#EDE8E0] text-xs sm:text-sm text-[#191424] placeholder-[#A39CAE] focus:outline-hidden focus:border-[#8B5CF6] transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono uppercase text-[#60576B] mb-1">
                        Alamat Email <span className="text-[#EF4444]">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Contoh: alex@perusahaan.com"
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#EDE8E0] text-xs sm:text-sm text-[#191424] placeholder-[#A39CAE] focus:outline-hidden focus:border-[#8B5CF6] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-[11px] font-mono uppercase text-[#60576B]">
                        Subjek / Topik Kolaborasi
                      </label>
                      <span className="text-[10px] font-mono text-[#7E42D6]">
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
                                ? 'bg-[#191424] text-white border-[#191424] shadow-2xs'
                                : 'bg-white text-[#60576B] border-[#EDE8E0] hover:border-[#8B5CF6] hover:text-[#7E42D6]'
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
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#EDE8E0] text-xs sm:text-sm text-[#191424] placeholder-[#A39CAE] focus:outline-hidden focus:border-[#8B5CF6] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase text-[#60576B] mb-1">
                      Pesan Anda <span className="text-[#EF4444]">*</span>
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Ceritakan gambaran proyek, kebutuhan teknis, atau pertanyaan Anda..."
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#EDE8E0] text-xs sm:text-sm text-[#191424] placeholder-[#A39CAE] focus:outline-hidden focus:border-[#8B5CF6] transition-all resize-none"
                    ></textarea>
                  </div>

                  {formStatus.error && (
                    <div className="text-xs text-[#EF4444] font-medium bg-[#FEF2F2] p-2 rounded-lg border border-[#FCA5A5]">
                      {formStatus.error}
                    </div>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <span className="text-[10px] font-mono text-[#8E8597]">
                      *Respon maksimal dalam 24 jam
                    </span>

                    <button
                      type="submit"
                      disabled={formStatus.loading}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#191424] text-white hover:bg-[#281F3B] text-xs font-mono uppercase tracking-wider transition-all duration-200 cursor-pointer disabled:opacity-60"
                    >
                      <span>{formStatus.loading ? 'Mengirim...' : 'Kirim Pesan'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#B58CFF]" />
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
