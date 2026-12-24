import { Link, useParams } from 'react-router-dom';
import { ArrowRight, MapPin, CheckCircle2, Phone, Building2, ShieldCheck } from 'lucide-react';
import SEOHead from '../../components/seo/SEOHead';
import { BreadcrumbSchema, ServiceSchema, FAQSchema } from '../../components/seo/StructuredData';
import Breadcrumb from '../../components/ui/Breadcrumb';
import { LOCATIONS, SERVICES } from '../../data/siteData';

export default function LocationPage({ citySlug }) {
  const params = useParams();
  const slug = citySlug || params.slug;
  const location = LOCATIONS.find((l) => l.slug === slug);

  if (!location) {
    return (
      <div className="section-container py-20 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Location Not Found</h1>
        <Link to="/" className="text-[#386CFE] font-medium">Return to Home</Link>
      </div>
    );
  }

  const title = `Loan Recovery Agency in ${location.city}`;
  const metaTitle = `Loan Recovery Agency in ${location.city} | Acenna Technology Solutions`;
  const metaDesc = `Professional loan recovery and debt collection services in ${location.city}, ${location.state}. Acenna provides field recovery, telecalling, skip tracing and collection management for banks and NBFCs.`;
  const faqs = [
    {
      question: `What loan recovery services does Acenna provide in ${location.city}?`,
      answer: `Acenna provides field recovery, structured telecalling, lawful skip tracing, settlement negotiation, and full-cycle collection management for banks and NBFCs with portfolios in ${location.city} and ${location.state}.`,
    },
    {
      question: `Which borrower segments are supported in ${location.city}?`,
      answer: `Our teams support institutional lenders across credit card dues, personal loans, retail and auto loans, and written-off accounts in ${location.city}.`,
    },
  ];

  return (
    <>
      <SEOHead title={metaTitle} description={metaDesc} canonical={`/locations/loan-recovery-agency-${slug}`} />
      <BreadcrumbSchema items={[{ name: 'Home', url: '/' }, { name: 'Locations' }, { name: title }]} />
      <ServiceSchema name={title} description={metaDesc} url={`/locations/loan-recovery-agency-${slug}`} />
      <FAQSchema faqs={faqs} />

      <section className="bg-white py-16 lg:py-20">
        <div className="section-container">
          <Breadcrumb items={[{ label: 'Locations' }, { label: title }]} />

          <div className="grid lg:grid-cols-12 gap-10 items-center mb-14">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 bg-[#eff4ff] text-[#102B78] text-xs font-semibold px-3.5 py-1.5 rounded-full uppercase tracking-wider mb-5">
                <MapPin className="w-3.5 h-3.5" />
                {location.hubType} • {location.state}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Loan Recovery Agency in {location.city}
              </h1>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">{location.description}</p>
              <Link to="/contact" className="btn-primary">
                Discuss {location.city} Portfolio <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/3] bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
                  alt={`Institutional loan recovery operations in ${location.city}, ${location.state}`}
                  width="800"
                  height="600"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Services Available */}
          <div className="max-w-4xl mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Recovery Services in {location.city}</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {SERVICES.map((service) => (
                <div key={service.slug} className="flex items-start gap-3 bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <CheckCircle2 className="w-5 h-5 text-[#386CFE] shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <Link to={`/services/${service.slug}`} className="text-gray-900 font-medium text-sm hover:text-[#386CFE] transition-colors">
                      {service.title}
                    </Link>
                    <p className="text-gray-500 text-xs mt-1">{service.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Local Portfolio Landscape */}
          <div className="max-w-4xl mb-12 space-y-5">
            <h2 className="text-2xl font-bold text-gray-900">Institutional Collection Coverage in {location.city}</h2>
            <p className="text-gray-600 leading-relaxed">
              In {location.city} ({location.state}), Acenna supports institutional lenders across {location.localFocus}
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our operational model integrates trained field recovery specialists, multilingual telecalling, and lawful skip tracing so lenders maintain consistent borrower contactability and full auditability across every stage of delinquency.
            </p>
          </div>

          {/* Compliance */}
          <div className="max-w-4xl mb-12 bg-[#eff4ff] border border-[#386CFE]/25 rounded-2xl p-6 flex items-start gap-4">
            <ShieldCheck className="w-6 h-6 text-[#102B78] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Compliant &amp; Documented Operations in {location.city}</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                All field visits and borrower outreach in {location.city} are conducted under institutional governance mandates, with GPS-verified field logs, recorded telecalling, and respectful borrower engagement.
              </p>
            </div>
          </div>

          {/* Who We Serve */}
          <div className="max-w-4xl mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Institutions We Serve in {location.city}</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <Building2 className="w-5 h-5 text-blue-600" />
                  <h3 className="font-semibold text-gray-900">Banks</h3>
                </div>
                <p className="text-gray-600 text-sm">Public and private sector banks with retail loan, credit card and personal loan portfolios in {location.city}.</p>
              </div>
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <Phone className="w-5 h-5 text-[#386CFE]" />
                  <h3 className="font-semibold text-gray-900">NBFCs</h3>
                </div>
                <p className="text-gray-600 text-sm">Non-banking financial companies managing consumer finance and retail portfolios across {location.state}.</p>
              </div>
            </div>
          </div>

          {/* FAQs */}
          <div className="max-w-4xl mb-14">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.question} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                  <h3 className="text-base font-semibold text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Other Locations */}
          <div className="max-w-4xl mb-16">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Other Service Locations Across India</h2>
            <div className="flex flex-wrap gap-2">
              {LOCATIONS.filter((l) => l.slug !== slug).map((l) => (
                <Link key={l.slug} to={`/locations/loan-recovery-agency-${l.slug}`} className="text-sm bg-gray-100 text-gray-700 px-4 py-2 rounded-full hover:bg-[#386CFE] hover:text-white transition-colors">
                  {l.city}
                </Link>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-br from-[#0b1f54] via-[#102B78] to-[#1748b8] rounded-3xl p-10 md:p-14 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Get in touch for recovery in {location.city}.</h2>
            <p className="text-white/80 max-w-xl mx-auto mb-6">Share your portfolio requirements and we'll design a structured, compliant recovery approach for your {location.city} accounts.</p>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-[#386CFE] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#2558e8] transition-colors shadow-lg shadow-[#0b1f54]/25 border border-white/15">
              Talk to Us <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
