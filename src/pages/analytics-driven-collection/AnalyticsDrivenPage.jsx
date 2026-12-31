import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Database,
  Layers,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Users,
} from 'lucide-react';
import SEOHead from '../../components/seo/SEOHead';
import { BreadcrumbSchema, ServiceSchema, FAQSchema } from '../../components/seo/StructuredData';

const analyticsPages = {
  'data-driven-collection': {
    title: 'Data-Enabled Collection Operations',
    metaTitle: 'Data-Enabled Collection Operations | Acenna Technology Solutions',
    metaDesc:
      'Acenna supports collection operations through structured data management, portfolio preparation and operational reporting for banks, NBFCs and FinTechs.',
    icon: Database,
    iconColor: '#102B78',
    h1: 'Better collection decisions through organised data and operational insights.',
    intro:
      'Acenna supports collection operations through structured data management, portfolio preparation and operational reporting. Our approach helps maintain accurate allocation information, support collection follow-ups and provide visibility into assigned portfolio activities.',
    image: '/images/collection&Recovery/data-enable-collection.jpg',
    imageAlt:
      'Analytics dashboard on a desktop monitor showing structured portfolio data and operational collection insights',
    featuresTitle: 'Key Capabilities & Benefits',
    features: [
      'Portfolio Data Management',
      'Data Cleaning & Mapping',
      'Allocation Data Preparation',
      'Operational MIS & Reporting',
      'Collection Performance Monitoring',
      'Data Accuracy & Process Checks',
    ],
    sections: [
      {
        title: 'Data Management & Operational Visibility',
        content:
          'We organise and maintain collection-related data to support operational teams and client reporting requirements. Through structured data preparation, mapping and reporting, we help ensure that relevant information is available to support assigned collection activities.',
      },
      {
        title: 'From Data to Operations',
        linkedSteps: [
          {
            title: 'Receive & Review',
            desc: 'Receive and review assigned portfolio data.',
          },
          {
            title: 'Clean & Map',
            desc: 'Clean, validate and map relevant information.',
          },
          {
            title: 'Prepare Allocation',
            desc: 'Prepare data for operational allocation.',
          },
          {
            title: 'Monitor Updates',
            desc: 'Monitor collection updates and dispositions.',
          },
          {
            title: 'Generate Reports',
            desc: 'Generate reports as per agreed requirements.',
          },
        ],
      },
    ],
  },
  'digital-legal-services': {
    title: 'Digital Collection Support',
    metaTitle: 'Digital Collection Support | Acenna Technology Solutions',
    metaDesc:
      'Acenna uses digital tools and structured operational workflows to support collection activities, portfolio data preparation, dialler calling and reporting.',
    icon: Layers,
    iconColor: '#102B78',
    h1: 'Supporting collection operations through digital processes.',
    intro:
      'Acenna uses digital tools and structured operational workflows to support collection activities. From portfolio data preparation to communication coordination and operational monitoring, we help lending institutions manage assigned collection processes efficiently.',
    image: '/images/collection&Recovery/Digital Collection Support.jpg',
    imageAlt:
      'Collection specialist wearing a headset working on a digital payments and task status dashboard',
    featuresTitle: 'Key Capabilities & Benefits',
    features: [
      'Digital Collection Workflows',
      'Portfolio Data Preparation',
      'Dialler-Based Calling Support',
      'Communication Process Coordination',
      'Digital Activity Monitoring',
      'Operational Reporting',
    ],
    sections: [
      {
        title: 'Digital Support Across Collection Activities',
        content:
          'Our digital support capabilities help connect collection data, operational teams and communication processes. We coordinate the use of relevant systems and tools in line with client-approved workflows and requirements.',
      },
      {
        title: 'Technology-Supported Operations',
        linkedSteps: [
          {
            title: 'Organised Data Inputs',
            desc: 'Organised portfolio data and allocation inputs.',
          },
          {
            title: 'Dialler Tele-Calling',
            desc: 'Dialler-supported tele-calling operations.',
          },
          {
            title: 'Communication Coordination',
            desc: 'Coordination of digital communication activities.',
          },
          {
            title: 'Activity Monitoring',
            desc: 'Monitoring of operational updates.',
          },
          {
            title: 'MIS & Reporting',
            desc: 'MIS and reporting support.',
          },
        ],
      },
    ],
  },
  'pan-india-field-presence': {
    title: 'Field & Telecalling Operations',
    metaTitle: 'Field & Telecalling Operations | Acenna Technology Solutions',
    metaDesc:
      'Acenna supports lending institutions through structured field recovery and telecalling operations for effective borrower engagement across India.',
    icon: MapPin,
    iconColor: '#102B78',
    h1: 'Coordinated field and telecalling operations for effective borrower engagement.',
    intro:
      'Acenna supports lending institutions through structured field recovery and telecalling operations. Our teams undertake borrower follow-ups, communication and field-level engagement in accordance with assigned mandates, client instructions and applicable conduct requirements.',
    image: '/images/services-image/telecalling.jpg',
    imageAlt:
      'Trained telecalling and collection operations team coordinating borrower engagement from a modern office',
    featuresTitle: 'Key Capabilities & Benefits',
    features: [
      'Field Collection Follow-Ups',
      'Structured Telecalling Operations',
      'Borrower Communication',
      'Visit & Calling Disposition Tracking',
      'Customer Escalation Handling',
      'Quality Monitoring & Team Training',
    ],
    sections: [
      {
        title: 'Integrated Field & Telecalling Approach',
        content:
          'Our field and telecalling teams support collection activities through coordinated follow-ups and defined operating processes. Telecalling helps maintain communication with borrowers, while field operations support in-person engagement where assigned and appropriate.',
      },
      {
        title: 'Operational Execution',
        linkedSteps: [
          {
            title: 'Portfolio Allocation',
            desc: 'Portfolio allocation and team assignment.',
          },
          {
            title: 'Calling & Field Follow-Ups',
            desc: 'Calling and field follow-up activities.',
          },
          {
            title: 'Disposition Tracking',
            desc: 'Recording of customer responses and dispositions.',
          },
          {
            title: 'Escalation Handling',
            desc: 'Escalation handling and follow-up coordination.',
          },
          {
            title: 'Quality & Reporting',
            desc: 'Quality reviews and operational reporting.',
          },
        ],
      },
    ],
  },
  'campaign-management': {
    title: 'Omnichannel Engagement',
    metaTitle: 'Omnichannel Engagement | Acenna Technology Solutions',
    metaDesc:
      'Acenna coordinates borrower communication across SMS, Voice, IVR and WhatsApp through client-approved templates, defined processes and monitoring.',
    icon: MessageSquare,
    iconColor: '#102B78',
    h1: 'Connecting with borrowers through coordinated omnichannel communication.',
    intro:
      'Acenna coordinates borrower communication across SMS, Voice, IVR and WhatsApp to support collection activities. Communication is managed through client-approved templates, defined processes and applicable communication preferences.',
    image: '/images/collection&Recovery/Omnichannel Engagement.jpg',
    imageAlt:
      'Coordinated omnichannel borrower communication across SMS, Voice, IVR and WhatsApp',
    featuresTitle: 'Key Capabilities & Benefits',
    features: [
      'SMS Communication',
      'Voice Communication',
      'Interactive Voice Response (IVR)',
      'WhatsApp Engagement',
      'Client-Approved Communication Templates',
      'Communication Monitoring & Reporting',
    ],
    sections: [
      {
        title: 'Connected Communication Channels',
        content:
          'We coordinate multiple communication channels to support timely and consistent borrower engagement. Each channel is used in accordance with client instructions, applicable consent requirements and approved communication practices.',
      },
      {
        title: 'How Omnichannel Engagement Works',
        linkedSteps: [
          {
            title: 'Understand Requirements',
            desc: 'Understand client communication requirements.',
          },
          {
            title: 'Prepare Templates',
            desc: 'Prepare approved communication content and templates.',
          },
          {
            title: 'Coordinate Channels',
            desc: 'Coordinate channel-wise communication activities.',
          },
          {
            title: 'Monitor Delivery',
            desc: 'Monitor delivery and available response information.',
          },
          {
            title: 'Share Reports',
            desc: 'Share relevant operational reports and updates.',
          },
        ],
      },
    ],
  },
  'skip-trace': {
    title: 'Skip Tracing & Contact Verification',
    metaTitle: 'Skip Tracing & Contact Verification | Acenna Technology Solutions',
    metaDesc:
      'Acenna supports contact verification and traceability activities through permitted reference checks, information review and assigned field-level verification.',
    icon: Users,
    iconColor: '#102B78',
    h1: 'Supporting borrower contactability through structured verification.',
    intro:
      'Acenna supports contact verification and traceability activities to help address gaps in borrower contact information. Through permitted reference checks, available information review and assigned field-level verification, we help support follow-up efforts in accordance with client instructions and applicable privacy requirements.',
    image: '/images/collection&Recovery/Skip Tracing & Contact Verification.jpg',
    imageAlt:
      'Structured skip tracing and borrower contact verification process supporting compliant follow-ups',
    featuresTitle: 'Key Capabilities & Benefits',
    features: [
      'Contact Information Review',
      'Reference-Based Verification',
      'Address Verification Support',
      'Field-Level Verification',
      'Contact Record Updates',
      'Documented Verification Outcomes',
    ],
    sections: [
      {
        title: 'Structured Contact Verification',
        content:
          'When existing contact information is incomplete or outdated, structured verification activities can help support further borrower engagement. Our approach follows authorised processes and uses permitted information sources.',
      },
      {
        title: 'Verification Process',
        linkedSteps: [
          {
            title: 'Review Information',
            desc: 'Review available contact and address information.',
          },
          {
            title: 'Identify Gaps',
            desc: 'Identify gaps requiring verification.',
          },
          {
            title: 'Conduct Checks',
            desc: 'Conduct permitted reference or field-level checks.',
          },
          {
            title: 'Record Outcomes',
            desc: 'Record verification outcomes.',
          },
          {
            title: 'Update Records',
            desc: 'Update relevant information through approved client processes.',
          },
        ],
      },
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
        <Link to="/" className="text-[#386CFE] font-medium">
          Return to Home
        </Link>
      </div>
    );
  }

  const Icon = page.icon;
  const currentPath = `/analytics-driven-collection/${slug}`;

  return (
    <>
      <SEOHead
        title={page.metaTitle}
        description={page.metaDesc}
        canonical={currentPath}
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Collection & Recovery Solutions' },
          { name: page.title },
        ]}
      />
      <ServiceSchema
        name={page.title}
        description={page.metaDesc}
        url={currentPath}
      />
      {page.faqs && <FAQSchema faqs={page.faqs} />}

      <section className="bg-white py-16 lg:py-20">
        <div className="section-container">
          {/* Hero Row — matching Our Services layout */}
          <div className="grid lg:grid-cols-12 gap-10 items-center mb-14">
            <div className={page.image ? 'lg:col-span-7' : 'lg:col-span-9'}>
              <div className="w-14 h-14 rounded-2xl bg-[#eff4ff] flex items-center justify-center mb-6">
                <Icon className="w-7 h-7 text-[#102B78]" strokeWidth={1.75} />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                {page.h1}
              </h1>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                {page.intro}
              </p>
              <Link to="/contact" className="btn-primary">
                Discuss Your Portfolio <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {page.image && (
              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/3] bg-slate-100">
                  <img
                    src={page.image}
                    alt={page.imageAlt || page.title}
                    width="900"
                    height="675"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Key Capabilities & Benefits */}
          <div className="max-w-4xl mb-14">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {page.featuresTitle || 'Key Capabilities & Benefits'}
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {page.features.map((f) => (
                <div
                  key={f}
                  className="flex items-start gap-3 bg-gray-50 rounded-xl p-4 border border-gray-100 hover:border-blue-100 transition-colors"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[#102B78] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                  />
                  <span className="text-gray-700 text-sm font-medium">{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Content Sections */}
          {page.sections && (
            <div className="space-y-12 mb-14">
              {page.sections.map((section) => (
                <div
                  key={section.title}
                  className={section.linkedSteps ? 'w-full' : 'max-w-4xl'}
                >
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                    {section.title}
                  </h2>

                  {section.content && (
                    <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                      {section.content}
                    </p>
                  )}

                  {/* Horizontal Linked Step Cards — matching Our Approach layout */}
                  {section.linkedSteps && (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 mt-6">
                      {section.linkedSteps.map((step, index) => {
                        const num = String(index + 1).padStart(2, '0');
                        const stepTitle = typeof step === 'string' ? null : step.title;
                        const stepDesc = typeof step === 'string' ? step : step.desc;
                        return (
                          <div
                            key={stepDesc}
                            className="relative bg-white rounded-2xl p-6 border border-blue-100/90 shadow-[0_10px_30px_-10px_rgba(56,108,254,0.2)] hover:border-[#386CFE]/45 hover:shadow-[0_16px_38px_-10px_rgba(56,108,254,0.3)] transition-all flex flex-col"
                          >
                            <div className="flex items-center gap-3 mb-4">
                              <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-[#102B78] to-[#386CFE] text-white text-sm font-bold shadow-sm shadow-[#386CFE]/30 shrink-0">
                                {num}
                              </span>
                              <div
                                className="h-px flex-1 bg-gradient-to-r from-[#386CFE]/40 to-transparent"
                                aria-hidden="true"
                              />
                            </div>
                            {stepTitle && (
                              <h3 className="text-[17px] font-bold text-gray-900 mb-2 leading-snug">
                                {num}. {stepTitle}
                              </h3>
                            )}
                            <p className="text-gray-600 text-sm leading-relaxed">
                              {stepDesc}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Compliance Block — matching Our Services layout */}
          <div className="max-w-4xl mb-14 bg-[#eff4ff] border border-[#386CFE]/25 rounded-2xl p-6 flex items-start gap-4">
            <ShieldCheck className="w-6 h-6 text-[#102B78] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                Governance, Security &amp; Lawful Conduct
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                All Acenna recovery operations adhere to lawful borrower contact hours, documented audit trails, encrypted portfolio data handling, and lender-defined compliance mandates.
              </p>
            </div>
          </div>

          {/* FAQs */}
          {page.faqs && page.faqs.length > 0 && (
            <div className="max-w-4xl mb-14">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {page.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="bg-gray-50 rounded-2xl p-6 border border-gray-100"
                  >
                    <h3 className="text-base font-semibold text-gray-900 mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CTA Banner — matching Our Services layout */}
          <div className="bg-gradient-to-br from-[#0b1f54] via-[#102B78] to-[#1748b8] rounded-3xl p-10 md:p-14 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Discuss your recovery requirements.
            </h2>
            <p className="text-white/80 max-w-xl mx-auto mb-6">
              Share your portfolio details and we&apos;ll outline a structured, compliant recovery approach.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#386CFE] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#2558e8] transition-colors shadow-lg shadow-[#0b1f54]/25 border border-white/15"
            >
              Talk to Us <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
