import { Link } from 'react-router-dom';
import { ArrowRight, Database, BarChart3, Shield, Zap, Globe, Lock } from 'lucide-react';
import SEOHead from '../components/seo/SEOHead';
import { BreadcrumbSchema } from '../components/seo/StructuredData';
import Breadcrumb from '../components/ui/Breadcrumb';

export default function TechnologyPage() {
  return (
    <>
      <SEOHead title="Technology Platform | Acenna Technology Solutions" description="Acenna's technology platform powers data-driven loan recovery with analytics, real-time tracking, compliance monitoring and intelligent campaign management for banks and NBFCs." canonical="/technology" />
      <BreadcrumbSchema items={[{ name: 'Home', url: '/' }, { name: 'Technology' }]} />
      <section className="bg-white py-16 lg:py-20">
        <div className="section-container">
          <Breadcrumb items={[{ label: 'Technology' }]} />
          <div className="max-w-4xl mb-12">
            <p className="text-[#386CFE] text-sm font-semibold uppercase tracking-wider mb-3">Technology</p>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Data-driven recovery, powered by technology.</h1>
            <p className="text-gray-600 text-lg leading-relaxed">Our technology platform underpins every recovery operation — from intelligent account segmentation and automated campaign management to real-time field tracking and compliance monitoring.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Database, title: 'Data Analytics Engine', desc: 'Advanced analytics for borrower segmentation, propensity scoring and prioritized account allocation to maximize recovery outcomes.' },
              { icon: BarChart3, title: 'Real-Time Dashboards', desc: 'Comprehensive dashboards providing real-time visibility into recovery operations, agent performance and portfolio health metrics.' },
              { icon: Shield, title: 'Compliance Framework', desc: 'Built-in compliance controls ensuring every borrower interaction meets regulatory requirements with complete audit trails.' },
              { icon: Zap, title: 'Automated Campaigns', desc: 'Intelligent campaign management with multi-channel outreach, automated workflows and outcome-based optimization.' },
              { icon: Globe, title: 'Field Operations Platform', desc: 'GPS-tracked field visits, digital documentation, real-time agent monitoring and verified borrower interactions across India.' },
              { icon: Lock, title: 'Secure Infrastructure', desc: 'Enterprise-grade security with encrypted data transmission, secure storage and role-based access controls for sensitive financial data.' },
            ].map((item) => (
              <div key={item.title} className="bg-gray-50 rounded-2xl p-7 border border-gray-100 hover:shadow-lg transition-all">
                <div className="w-11 h-11 rounded-xl bg-[#eff4ff] flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 text-[#386CFE]" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 bg-gradient-to-br from-[#0b1f54] via-[#102B78] to-[#1748b8] rounded-3xl p-10 md:p-14 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">See our technology in action.</h2>
            <p className="text-white/80 max-w-xl mx-auto mb-6">Schedule a demo to explore how our platform drives measurable recovery outcomes.</p>
            <Link to="/book-demo" className="inline-flex items-center gap-2 bg-[#386CFE] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#2558e8] transition-colors shadow-lg shadow-[#0b1f54]/25 border border-white/15">
              Book a Demo <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
