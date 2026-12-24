import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Users, BarChart3, Target, Globe, CheckCircle2 } from 'lucide-react';
import SEOHead from '../components/seo/SEOHead';
import { BreadcrumbSchema } from '../components/seo/StructuredData';
import Breadcrumb from '../components/ui/Breadcrumb';

export default function AboutPage() {
  return (
    <>
      <SEOHead
        title="About Acenna Technology Solutions | Loan Recovery Agency in India"
        description="Learn about Acenna Technology Solutions — a professional loan recovery and debt collection agency serving banks and NBFCs across India with disciplined, transparent recovery operations."
        canonical="/about"
      />
      <BreadcrumbSchema items={[{ name: 'Home', url: '/' }, { name: 'About Us' }]} />

      <section className="bg-white py-16 lg:py-20">
        <div className="section-container">
          <Breadcrumb items={[{ label: 'About Us' }]} />
          
          <div className="max-w-4xl">
            <p className="text-[#386CFE] text-sm font-semibold uppercase tracking-wider mb-3">About us</p>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Disciplined recovery operations for India's institutional lenders.
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Acenna Technology Solutions is a trusted end-to-end loan recovery partner for banks and NBFCs across India. We combine disciplined field operations, structured telecalling, data-led skip tracing and experienced negotiation to deliver measurable recovery outcomes on stressed and written-off portfolios.
            </p>
          </div>

          {/* Values Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {[
              { icon: Shield, title: 'Compliance First', desc: 'Every borrower interaction follows lawful, documented and transparent practices. We operate within the regulatory framework governing debt collection in India.' },
              { icon: Users, title: 'Trained Recovery Teams', desc: 'Our field agents and telecalling teams are trained in respectful borrower engagement, negotiation techniques and compliant communication practices.' },
              { icon: BarChart3, title: 'Data-Led Operations', desc: 'Our recovery engine uses data analytics to prioritize accounts, optimize resource allocation and improve contactability across portfolios.' },
              { icon: Target, title: 'Results-Driven Approach', desc: 'We focus on measurable outcomes — recovery rates, resolution timelines and cash realization — with full accountability to our institutional partners.' },
              { icon: Globe, title: 'Pan-India Capability', desc: 'With field presence and telecalling capabilities across major Indian cities, we service portfolios wherever borrowers are located.' },
              { icon: CheckCircle2, title: 'Complete Transparency', desc: 'Real-time reporting, documented field visits, recorded calls and complete audit trails ensure full visibility for our banking partners.' },
            ].map((item) => (
              <div key={item.title} className="bg-gray-50 rounded-2xl p-7 border border-gray-100">
                <div className="w-11 h-11 rounded-xl bg-[#eff4ff] flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 text-[#386CFE]" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 bg-gradient-to-br from-[#0b1f54] via-[#102B78] to-[#1748b8] rounded-3xl p-10 md:p-14 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Partner with a disciplined recovery team.
            </h2>
            <p className="text-white/80 text-base max-w-xl mx-auto mb-6">
              Share your portfolio with us and we'll outline a structured, compliant recovery approach.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-[#386CFE] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#2558e8] transition-colors shadow-lg shadow-[#0b1f54]/25 border border-white/15">
              Talk to Us <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
