import { Cloud, Brain, Database, Server, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { Card } from '../components/Card';
import { credentialsData } from '../data/portfolioData';

export const CertificationsSection = () => {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Cloud':
        return <Cloud className="w-5 h-5 text-[#8B5CF6]" />;
      case 'Brain':
        return <Brain className="w-5 h-5 text-[#8B5CF6]" />;
      case 'Database':
        return <Database className="w-5 h-5 text-[#8B5CF6]" />;
      case 'Server':
        return <Server className="w-5 h-5 text-[#8B5CF6]" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-[#8B5CF6]" />;
    }
  };

  return (
    <section id="credentials" className="py-12 sm:py-16 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          number="04"
          label="CREDENTIALS & ACCOMPLISHMENTS"
          actionText={credentialsData.badgeCount}
          actionHref="#credentials"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {credentialsData.credentials.map((cred) => (
            <Card
              key={cred.id}
              className="p-6 flex flex-col justify-between border-[#EDE8E0] hover:border-[#D8B4FE] transition-all duration-300"
            >
              <div>
                {/* Header: Icon & Certified Pill */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF5FF] border border-[#E9D5FF] flex items-center justify-center">
                    {getIcon(cred.icon)}
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-[#F0FDF4] text-[#16A34A] border border-[#BBF7D0]">
                    <CheckCircle2 className="w-3 h-3" />
                    {cred.status}
                  </span>
                </div>

                <h3 className="font-serif font-bold text-lg text-[#191424] mb-1">
                  {cred.title}
                </h3>

                <p className="text-[11px] font-mono text-[#7E42D6] mb-3">
                  {cred.issuer}
                </p>

                <p className="text-xs text-[#60576B] leading-relaxed mb-4">
                  {cred.description}
                </p>
              </div>

              {/* Bottom Verify Link */}
              <div className="pt-3 border-t border-[#EDE8E0] flex items-center justify-between">
                <a
                  href={cred.verifyUrl}
                  className="inline-flex items-center gap-1 text-xs font-mono font-medium text-[#7E42D6] hover:text-[#9333EA] transition-colors group"
                >
                  <span>Verify Credential</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <span className="text-[10px] font-mono text-[#8E8597]">ID Verified</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
