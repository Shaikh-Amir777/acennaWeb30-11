import { Link } from 'react-router-dom';
import { ArrowRight, Users } from 'lucide-react';
import SEOHead from '../components/seo/SEOHead';
import { BreadcrumbSchema } from '../components/seo/StructuredData';
import Breadcrumb from '../components/ui/Breadcrumb';

export default function TeamPage() {
  return (
    <>
      <SEOHead title="Our Team | Acenna Technology Solutions" description="Meet the leadership and operations team at Acenna Technology Solutions — professionals with deep expertise in loan recovery, debt collection and financial services." canonical="/team" />
      <BreadcrumbSchema items={[{ name: 'Home', url: '/' }, { name: 'Team' }]} />
      <section className="bg-white py-16 lg:py-20">
        <div className="section-container">
          <Breadcrumb items={[{ label: 'Team' }]} />
          <div className="max-w-4xl mb-12">
            <p className="text-[#386CFE] text-sm font-semibold uppercase tracking-wider mb-3">Our team</p>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Experienced professionals driving recovery outcomes.</h1>
            <p className="text-gray-600 text-lg leading-relaxed">Our team brings together deep expertise in financial services, loan recovery operations, technology and data analytics. Every team member is committed to delivering disciplined, compliant and measurable recovery outcomes for our institutional partners.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {[
              { dept: 'Leadership', desc: 'Strategic direction, institutional partnerships and operational governance.' },
              { dept: 'Recovery Operations', desc: 'Field recovery specialists, telecalling teams and skip tracing experts delivering on-ground results.' },
              { dept: 'Technology', desc: 'Data engineers, analysts and platform developers powering our recovery technology stack.' },
              { dept: 'Legal & Compliance', desc: 'Ensuring every recovery operation meets regulatory standards and institutional compliance requirements.' },
              { dept: 'Campaign Management', desc: 'Strategists designing and optimizing multi-channel recovery campaigns for maximum effectiveness.' },
              { dept: 'Client Services', desc: 'Dedicated relationship managers ensuring seamless coordination with banking partners.' },
            ].map((item) => (
              <div key={item.dept} className="bg-gray-50 rounded-2xl p-7 border border-gray-100">
                <div className="w-11 h-11 rounded-xl bg-[#eff4ff] flex items-center justify-center mb-4">
                  <Users className="w-5 h-5 text-[#386CFE]" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.dept}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-[#0b1f54] via-[#102B78] to-[#1748b8] rounded-3xl p-10 md:p-14 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Join our recovery operations team.</h2>
            <p className="text-white/80 max-w-xl mx-auto mb-6">We're always looking for disciplined professionals passionate about financial services and recovery operations.</p>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-[#386CFE] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#2558e8] transition-colors shadow-lg shadow-[#0b1f54]/25 border border-white/15">
              Get in Touch <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
