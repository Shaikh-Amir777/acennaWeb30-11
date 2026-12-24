import { Link } from 'react-router-dom';
import { Building2, Briefcase, ShieldCheck, ArrowRight } from 'lucide-react';
import SEOHead from '../components/seo/SEOHead';
import Breadcrumb from '../components/ui/Breadcrumb';

const PARTNER_CATEGORIES = [
  {
    icon: Building2,
    title: 'Public & Private Sector Banks',
    description:
      'Supporting retail banking portfolios across credit cards, personal loans, consumer durables and written-off accounts with disciplined compliance.',
  },
  {
    icon: Briefcase,
    title: 'NBFCs & Digital Lenders',
    description:
      'Delivering analytics-led segmentation, telecalling cadence and pan-India field coverage tailored for high-velocity retail lending books.',
  },
  {
    icon: ShieldCheck,
    title: 'Asset Reconstruction & Institutional Mandates',
    description:
      'Structured negotiation, skip tracing and documented resolution workflows built for stressed and late-bucket recovery portfolios.',
  },
];

export default function PartnersPage() {
  return (
    <>
      <SEOHead
        title="Partners | Acenna Technology Solutions"
        description="Institutional lending partnerships with Acenna Technology Solutions across banks, NBFCs, fintech lenders and asset reconstruction companies in India."
        canonical="/partners"
      />
      <section className="bg-white py-16 lg:py-20">
        <div className="section-container">
          <Breadcrumb items={[{ label: 'Partners' }]} />
          <div className="max-w-3xl mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">Our Partners</h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              Acenna Technology Solutions Pvt. Ltd. partners with leading banks, NBFCs, digital lenders and financial institutions across India to deliver transparent, technology-driven loan recovery and collection management.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {PARTNER_CATEGORIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-gray-50 rounded-2xl p-6 border border-gray-100"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#eff4ff] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#386CFE]" strokeWidth={1.75} />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h2>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>

          <div className="bg-[#102B78] text-white rounded-2xl p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-semibold text-white mb-2">
                Interested in partnering with Acenna?
              </h2>
              <p className="text-white/80 text-sm max-w-xl">
                Connect with our institutional partnerships team to discuss portfolio onboarding, coverage across India and performance benchmarks.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-[#1760F5] hover:bg-blue-500 text-white px-6 py-3 rounded-full text-sm font-semibold whitespace-nowrap transition-colors shrink-0"
            >
              Partner with Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
