import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Handshake,
  Layers,
  MessageSquare,
  Shield,
  Users,
} from 'lucide-react';
import SEOHead from '../components/seo/SEOHead';
import { BreadcrumbSchema } from '../components/seo/StructuredData';

const CAPABILITIES = [
  {
    icon: Shield,
    title: 'Compliance & Governance',
    desc: 'We focus on responsible borrower engagement, adherence to client instructions, applicable requirements and established operating procedures.',
  },
  {
    icon: Users,
    title: 'Trained Operations Teams',
    desc: 'Our field and telecalling teams are guided through process training, communication standards and quality monitoring.',
  },
  {
    icon: Layers,
    title: 'Structured Operations',
    desc: 'We coordinate collection activities through defined workflows, client instructions, operational monitoring and reporting.',
  },
  {
    icon: CheckCircle2,
    title: 'Quality-Focused Approach',
    desc: 'Quality checks, customer escalation handling and root cause analysis support continuous process improvement.',
  },
  {
    icon: MessageSquare,
    title: 'Omnichannel Capabilities',
    desc: 'We coordinate borrower communication through SMS, Voice, IVR and WhatsApp using client-approved templates and processes.',
  },
  {
    icon: Handshake,
    title: 'Client-Centric Coordination',
    desc: 'We work with client teams to manage operational requirements, escalations, reporting and service coordination.',
  },
];

const APPROACH_STEPS = [
  {
    number: '01',
    title: 'Understand',
    desc: 'Understand client requirements, portfolio characteristics and assigned collection objectives.',
  },
  {
    number: '02',
    title: 'Engage',
    desc: 'Coordinate borrower engagement through appropriate collection channels and operational teams.',
  },
  {
    number: '03',
    title: 'Monitor',
    desc: 'Monitor operational activities, quality parameters, customer escalations and reporting requirements.',
  },
  {
    number: '04',
    title: 'Improve',
    desc: 'Use feedback, quality reviews and root cause analysis to identify process improvements.',
  },
];

export default function AboutPage() {
  return (
    <>
      <SEOHead
        title="About Acenna Technology Solutions | Collection & Recovery Partner"
        description="Acenna Technology Solutions supports banks, NBFCs and FinTech companies through organised collection and recovery operations across assigned stages of delinquency."
        canonical="/about"
      />
      <BreadcrumbSchema items={[{ name: 'Home', url: '/' }, { name: 'About Us' }]} />

      <section className="relative overflow-hidden bg-white py-16 lg:py-20">
        <img
          src="/images/heroSection/knowUsImages.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-bottom opacity-85"
          loading="eager"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/70 via-white/35 to-white/60"
        />
        <div className="relative z-10 section-container">
          {/* Intro */}
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              A trusted partner for structured collection and recovery operations.
            </h1>
            <p className="text-gray-700 text-lg leading-relaxed">
              Acenna Technology Solutions supports banks, NBFCs and FinTech companies through organised collection and recovery operations. We bring together field recovery, telecalling, omnichannel customer engagement, quality monitoring and operational coordination to support lending institutions across assigned stages of delinquency.
            </p>
          </div>

          {/* Mission & Vision */}
          <div className="mt-12 mb-12">
            <div className="text-center max-w-2xl mx-auto mb-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#eff4ff] border border-[#386CFE]/20 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#102B78] mb-3">
                Purpose &amp; Direction
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
                Mission &amp; Vision
              </h2>
            </div>

            <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden border border-blue-100/90 bg-white shadow-[0_18px_45px_-12px_rgba(16,43,120,0.28)]">
              <img
                src="/images/heroSection/Picture4.png"
                alt="Acenna Mission and Vision: Ethical and efficient recovery processes with data security, integrity, transparency, accountability and customer-first practices"
                width="903"
                height="598"
                className="w-full h-auto block"
                loading="lazy"
              />
            </div>
          </div>

          <div className="max-w-4xl">
            <p className="text-gray-700 text-lg leading-relaxed">
              Our approach focuses on professional borrower engagement, process discipline, client requirements and responsible collection practices.
            </p>
          </div>

          {/* 6 Capabilities Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {CAPABILITIES.map((item) => (
              <div
                key={item.title}
                className="bg-white/85 backdrop-blur-sm rounded-2xl p-7 border border-blue-100/80 shadow-[0_10px_30px_-10px_rgba(56,108,254,0.18)] hover:bg-white/95 hover:border-[#386CFE]/35 hover:shadow-[0_14px_36px_-10px_rgba(56,108,254,0.28)] transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-[#eff4ff] flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 text-[#386CFE]" strokeWidth={1.75} />
                </div>
                <h2 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h2>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Our Approach Section */}
          <div className="mt-20">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#eff4ff] border border-[#386CFE]/20 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#102B78] mb-3">
                Process
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
                Our Approach
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {APPROACH_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="relative bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-blue-100/90 shadow-[0_10px_30px_-10px_rgba(56,108,254,0.2)] hover:border-[#386CFE]/45 hover:shadow-[0_16px_38px_-10px_rgba(56,108,254,0.3)] transition-all flex flex-col"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-[#102B78] to-[#386CFE] text-white text-sm font-bold shadow-sm shadow-[#386CFE]/30 shrink-0">
                      {step.number}
                    </span>
                    <div className="h-px flex-1 bg-gradient-to-r from-[#386CFE]/35 to-transparent" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {step.number}. {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Closing Banner */}
          <div className="mt-16 relative overflow-hidden bg-gradient-to-br from-[#0b1f54] via-[#102B78] to-[#1748b8] rounded-3xl p-10 md:p-14 text-center shadow-[0_18px_45px_-12px_rgba(16,43,120,0.4)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#386CFE]/30 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#04ACFE]/20 blur-3xl"
            />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Partner with a team focused on responsible recovery.
              </h2>
              <p className="text-blue-50/85 text-base sm:text-lg max-w-2xl mx-auto mb-7">
                Let&apos;s discuss how Acenna&apos;s collection and recovery capabilities can support your business requirements.
              </p>
              <Link
                to="/book-demo"
                className="inline-flex items-center gap-2 bg-[#386CFE] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#2558e8] transition-colors shadow-lg shadow-[#0b1f54]/30 border border-white/15"
              >
                Talk to Our Team <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
