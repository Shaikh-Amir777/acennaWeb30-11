import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Database, Layers, MapPin, Target, Users, CheckCircle2 } from 'lucide-react';
import SEOHead from '../../components/seo/SEOHead';
import { BreadcrumbSchema, ServiceSchema, FAQSchema } from '../../components/seo/StructuredData';
import Breadcrumb from '../../components/ui/Breadcrumb';

const analyticsPages = {
  'data-driven-collection': {
    title: 'Data is Core to Overall Collection',
    metaTitle: 'Data-Driven Loan Collection | Acenna Technology Solutions',
    metaDesc: 'Data-driven loan collection strategies for banks and NBFCs. Acenna uses advanced analytics to optimize recovery campaigns and improve collection outcomes.',
    icon: Database, iconColor: '#1760F5',
    h1: 'Data-driven collection for measurable recovery outcomes.',
    intro: 'Data is at the core of effective loan collection. At Acenna Technology Solutions, our recovery operations are powered by comprehensive data analytics — from borrower segmentation and propensity scoring to campaign optimization and performance monitoring.',
    features: ['Advanced borrower segmentation and profiling', 'Predictive analytics for recovery prioritization', 'Real-time performance dashboards and reporting', 'Campaign effectiveness tracking and optimization', 'Portfolio health monitoring and trend analysis', 'Data-led resource allocation across channels'],
    content: 'Our data analytics engine processes portfolio information to identify the most effective recovery strategy for each account segment. By analyzing borrower behavior patterns, payment history and contactability signals, we allocate resources where they are most likely to generate results. This data-led approach ensures that every field visit, every telecall and every skip tracing action is backed by intelligence — not guesswork.',
    faqs: [
      { question: 'How does data analytics improve loan recovery?', answer: 'Data analytics improves recovery by enabling better borrower segmentation, optimized resource allocation and predictive scoring that identifies which accounts are most likely to result in successful resolution.' },
      { question: 'What data does Acenna use for recovery operations?', answer: 'We work with portfolio data provided by our institutional partners, including account details, borrower information and payment history, to build recovery strategies while maintaining strict data security and privacy standards.' },
    ],
  },
  'digital-legal-services': {
    title: 'Digital Legal Services',
    metaTitle: 'Digital Legal Services for Loan Recovery | Acenna Technology Solutions',
    metaDesc: 'Technology-enabled legal services for loan recovery and debt collection. Digital legal processes for banks and NBFCs across India.',
    icon: Layers, iconColor: '#7c3aed',
    h1: 'Technology-enabled legal services for institutional recovery.',
    intro: 'Acenna provides digital legal services that streamline the legal recovery process for banks and NBFCs. Our technology-enabled approach reduces timelines, improves documentation accuracy and ensures compliance throughout the legal recovery workflow.',
    features: ['Digital legal notice generation and tracking', 'Case management and status monitoring', 'Compliance documentation and audit trails', 'Coordination with legal counsel across jurisdictions', 'Technology-enabled process management', 'Real-time case status reporting'],
    content: 'Legal recovery is a critical component of the overall collection strategy, particularly for large overdue accounts and written-off portfolios. Our digital legal services platform manages the entire legal workflow — from initial notice generation through case filing and resolution — with complete digital documentation and real-time status tracking for institutional partners.',
    faqs: [
      { question: 'What digital legal services does Acenna provide?', answer: 'We provide technology-enabled legal recovery services including digital notice generation, case management, documentation handling and coordination with legal counsel across Indian jurisdictions.' },
      { question: 'How does technology improve legal recovery processes?', answer: 'Technology reduces manual processing time, improves documentation accuracy, enables real-time case tracking and ensures consistent compliance standards across all legal recovery actions.' },
    ],
  },
  'pan-india-field-presence': {
    title: 'PAN India Field Presence with Best-in-Class Telecalling',
    metaTitle: 'Pan India Field Recovery & Telecalling | Acenna Technology Solutions',
    metaDesc: 'Pan-India field recovery presence and professional telecalling services for banks and NBFCs. Acenna delivers on-ground recovery operations across major Indian cities.',
    icon: MapPin, iconColor: '#04ACFE',
    h1: 'Pan-India field presence with structured telecalling operations.',
    intro: 'Acenna maintains field recovery presence and telecalling capabilities across India, ensuring that our institutional partners can service portfolios wherever borrowers are located. Our trained recovery teams operate with discipline, compliance and documented accountability.',
    features: ['Field recovery teams across major Indian cities', 'Structured telecalling with compliant practices', 'GPS-tracked and documented field visits', 'Real-time agent monitoring and performance tracking', 'Multi-language capability for regional coverage', 'Scalable operations based on portfolio requirements'],
    content: 'Our pan-India operational footprint combines trained field recovery specialists with structured telecalling operations. Field agents conduct verified borrower visits with GPS tracking and digital documentation, while our telecalling teams follow structured calling cadences designed to maximize borrower contactability. Every interaction is documented, compliant and traceable — giving our institutional partners complete visibility into recovery operations.',
    faqs: [
      { question: 'Which cities does Acenna operate in?', answer: 'Acenna provides field recovery and telecalling services across major Indian cities including Mumbai, Delhi, Pune, Bengaluru, Hyderabad, Chennai, Kolkata, Ahmedabad, Jaipur, Lucknow, Indore and Nagpur.' },
      { question: 'How does Acenna ensure field visit quality?', answer: 'All field visits are GPS-tracked, digitally documented and subject to quality verification processes. Field agents follow standardized protocols for respectful borrower engagement and compliant practices.' },
    ],
  },
  'campaign-management': {
    title: 'Campaign Management',
    metaTitle: 'Collection Campaign Management | Acenna Technology Solutions',
    metaDesc: 'Strategic campaign management for loan recovery and debt collection. Data-driven campaign design, execution and optimization for banks and NBFCs.',
    icon: Target, iconColor: '#1760F5',
    h1: 'Strategic campaign management for optimized recovery.',
    intro: 'Effective loan recovery requires well-designed campaigns that reach the right borrowers through the right channels at the right time. Acenna\'s campaign management team designs, executes and monitors recovery campaigns using data-driven strategies.',
    features: ['Data-driven campaign design and segmentation', 'Multi-channel campaign execution', 'Real-time campaign performance monitoring', 'A/B testing and optimization', 'Automated workflow management', 'Detailed campaign analytics and reporting'],
    content: 'Our campaign management approach combines borrower analytics with multi-channel execution. Each campaign is designed around specific portfolio segments, with tailored messaging, channel selection and timing optimization. Real-time monitoring allows us to adjust strategies mid-campaign for improved outcomes, while detailed analytics provide institutional partners with complete visibility into campaign effectiveness.',
    faqs: [
      { question: 'What is campaign management in loan recovery?', answer: 'Campaign management in loan recovery involves designing, executing and monitoring structured outreach campaigns to contact overdue borrowers through optimized channels and timing for maximum recovery effectiveness.' },
      { question: 'How does Acenna optimize recovery campaigns?', answer: 'We use data analytics to segment portfolios, select optimal channels, time outreach for maximum contactability and continuously monitor campaign performance for real-time optimization.' },
    ],
  },
  'skip-trace': {
    title: 'Enhancing Customer Contactability Through Skip Trace',
    metaTitle: 'Skip Tracing Services for Loan Recovery | Acenna Technology Solutions',
    metaDesc: 'Professional skip tracing services to enhance borrower contactability. Acenna locates untraceable borrowers through lawful digital intelligence and field verification.',
    icon: Users, iconColor: '#7c3aed',
    h1: 'Skip tracing services for enhanced borrower contactability.',
    intro: 'Borrower contactability is the foundation of successful loan recovery. When borrowers become untraceable, skip tracing becomes essential. Acenna\'s skip tracing services use lawful methods to locate borrowers and restore contact — improving recovery rates across portfolios.',
    features: ['Lawful digital intelligence and research', 'Reference-based contact verification', 'Field-level address verification', 'Multi-source data cross-referencing', 'Updated borrower contact information', 'Compliance with privacy regulations'],
    content: 'Our skip tracing methodology combines digital research, reference checks and field-level verification to locate borrowers who have become untraceable. By cross-referencing multiple data sources and conducting field verifications, we update borrower contact information and restore contactability — directly improving the recovery potential of previously unworkable accounts.',
    faqs: [
      { question: 'What is skip tracing in loan recovery?', answer: 'Skip tracing is the process of locating borrowers who have changed their contact information or become untraceable. It involves lawful research, reference checks and verification to find current borrower details.' },
      { question: 'Is skip tracing legal in India?', answer: 'Yes, skip tracing through lawful means such as reference checks, public records research and field verification is legal in India, provided it complies with privacy regulations and does not involve harassment or unauthorized data access.' },
    ],
  },
};

export default function AnalyticsDrivenPage() {
  const { slug } = useParams();
  const page = analyticsPages[slug];

  if (!page) {
    return (
      <div className="section-container py-20 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Page Not Found</h1>
        <Link to="/" className="text-[#386CFE] font-medium">Return to Home</Link>
      </div>
    );
  }

  const Icon = page.icon;

  return (
    <>
      <SEOHead title={page.metaTitle} description={page.metaDesc} canonical={`/analytics-driven-collection/${slug}`} />
      <BreadcrumbSchema items={[{ name: 'Home', url: '/' }, { name: 'Analytics Driven Collection' }, { name: page.title }]} />
      <ServiceSchema name={page.title} description={page.metaDesc} url={`/analytics-driven-collection/${slug}`} />
      {page.faqs && <FAQSchema faqs={page.faqs} />}

      <section className="bg-white py-16 lg:py-20">
        <div className="section-container">
          <Breadcrumb items={[{ label: 'Analytics Driven Collection', path: '/' }, { label: page.title }]} />

          <div className="max-w-4xl">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6" style={{ backgroundColor: `${page.iconColor}10` }}>
              <Icon className="w-7 h-7" style={{ color: page.iconColor }} strokeWidth={1.5} />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">{page.h1}</h1>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">{page.intro}</p>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-2 gap-4 mb-12 max-w-4xl">
            {page.features.map((f) => (
              <div key={f} className="flex items-start gap-3 bg-gray-50 rounded-xl p-4">
                <CheckCircle2 className="w-5 h-5 text-[#386CFE] shrink-0 mt-0.5" strokeWidth={1.5} />
                <span className="text-gray-700 text-sm">{f}</span>
              </div>
            ))}
          </div>

          {/* Content */}
          <div className="max-w-4xl mb-16">
            <p className="text-gray-600 leading-relaxed">{page.content}</p>
          </div>

          {/* FAQs */}
          {page.faqs && (
            <div className="max-w-4xl mb-16">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {page.faqs.map((faq) => (
                  <div key={faq.question} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                    <h3 className="text-base font-semibold text-gray-900 mb-2">{faq.question}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="bg-gradient-to-br from-[#0b1f54] via-[#102B78] to-[#1748b8] rounded-3xl p-10 md:p-14 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Partner with Acenna for structured recovery.</h2>
            <p className="text-white/80 max-w-xl mx-auto mb-6">Share your portfolio requirements and we'll design a tailored recovery approach.</p>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-[#386CFE] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#2558e8] transition-colors shadow-lg shadow-[#0b1f54]/25 border border-white/15">
              Talk to Us <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
