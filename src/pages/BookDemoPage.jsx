import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  CreditCard,
  FileSpreadsheet,
  Landmark,
  Layers,
  MapPin,
  MoreHorizontal,
  PhoneCall,
  Send,
  ShoppingBag,
  Wallet,
} from 'lucide-react';
import SEOHead from '../components/seo/SEOHead';
import { BreadcrumbSchema } from '../components/seo/StructuredData';
import CustomSelect from '../components/ui/CustomSelect';
import { trackFormSubmission } from '../utils/analytics';

const SERVICES_INTERESTED_IN = [
  {
    value: 'Telecalling Collection',
    label: 'Telecalling Collection',
    description: 'Structured calling, follow-ups & borrower engagement',
    icon: PhoneCall,
  },
  {
    value: 'Field Recovery',
    label: 'Field Recovery',
    description: 'Verified on-ground visits & documented resolutions',
    icon: MapPin,
  },
  {
    value: 'Multiple Services',
    label: 'Multiple Services',
    description: 'Combined telecalling, field & skip tracing operations',
    icon: Layers,
  },
  {
    value: 'Others',
    label: 'Others',
    description: 'Custom collection or recovery requirements',
    icon: MoreHorizontal,
  },
];

const PORTFOLIO_TYPES = [
  { value: 'Credit Card', label: 'Credit Card', icon: CreditCard },
  { value: 'Personal Loan', label: 'Personal Loan', icon: Wallet },
  { value: 'Retail Loan', label: 'Retail Loan', icon: Landmark },
  { value: 'Consumer Finance', label: 'Consumer Finance', icon: ShoppingBag },
  { value: 'Written-off Portfolios', label: 'Written-off Portfolios', icon: FileSpreadsheet },
  { value: 'Multiple', label: 'Multiple', icon: Layers },
  { value: 'Other', label: 'Other', icon: MoreHorizontal },
];

export default function BookDemoPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    designation: '',
    service: '',
    portfolioType: '',
    message: '',
    acceptedPolicy: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    trackFormSubmission('book_demo_form', {
      service: form.service || 'unspecified',
      portfolio_type: form.portfolioType || 'unspecified',
    });
  };

  return (
    <>
      <SEOHead
        title="Book a Demo / Consultation | Acenna Technology Solutions"
        description="Explore how Acenna's collection and recovery solutions can support your business requirements through structured operations, professional borrower engagement and coordinated communication."
        canonical="/book-demo"
      />
      <BreadcrumbSchema items={[{ name: 'Home', url: '/' }, { name: 'Book Demo' }]} />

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
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <div className="w-14 h-14 bg-[#eff4ff] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xs">
                <Calendar className="w-7 h-7 text-[#386CFE]" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                Book a Demo / Consultation
              </h1>
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
                Explore how Acenna&apos;s collection and recovery solutions can support your business requirements through structured operations, professional borrower engagement and coordinated communication.
              </p>
            </div>

            {submitted ? (
              <div className="text-center py-12 px-6 bg-white/90 backdrop-blur-sm rounded-2xl border border-blue-100/80 shadow-[0_12px_36px_-10px_rgba(56,108,254,0.22)]">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-7 h-7 text-[#386CFE]" />
                </div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  Consultation Request Received
                </h2>
                <p className="text-gray-600">
                  Our team will contact you shortly to schedule your demo or consultation.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 sm:p-8 space-y-5 border border-blue-100/80 shadow-[0_12px_36px_-10px_rgba(56,108,254,0.22)]"
              >
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                    Request a Consultation
                  </h2>
                  <p className="text-gray-600 text-sm mt-1">
                    Share your business requirements and our team will get in touch with you.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label htmlFor="demo-name" className="text-sm font-medium text-gray-700 mb-1.5 block">
                      Full Name *
                    </label>
                    <input
                      id="demo-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-full border border-gray-200 focus:ring-2 focus:ring-[#386CFE]/20 focus:border-[#386CFE] outline-none transition-all text-sm bg-white"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="demo-email" className="text-sm font-medium text-gray-700 mb-1.5 block">
                      Official Email *
                    </label>
                    <input
                      id="demo-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-full border border-gray-200 focus:ring-2 focus:ring-[#386CFE]/20 focus:border-[#386CFE] outline-none transition-all text-sm bg-white"
                      placeholder="name@company.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label htmlFor="demo-phone" className="text-sm font-medium text-gray-700 mb-1.5 block">
                      Contact Number *
                    </label>
                    <input
                      id="demo-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-full border border-gray-200 focus:ring-2 focus:ring-[#386CFE]/20 focus:border-[#386CFE] outline-none transition-all text-sm bg-white"
                      placeholder="+91"
                    />
                  </div>
                  <div>
                    <label htmlFor="demo-company" className="text-sm font-medium text-gray-700 mb-1.5 block">
                      Company / Organization *
                    </label>
                    <input
                      id="demo-company"
                      type="text"
                      required
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full px-4 py-3 rounded-full border border-gray-200 focus:ring-2 focus:ring-[#386CFE]/20 focus:border-[#386CFE] outline-none transition-all text-sm bg-white"
                      placeholder="Company name"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="demo-designation" className="text-sm font-medium text-gray-700 mb-1.5 block">
                    Designation
                  </label>
                  <input
                    id="demo-designation"
                    type="text"
                    value={form.designation}
                    onChange={(e) => setForm({ ...form, designation: e.target.value })}
                    className="w-full px-4 py-3 rounded-full border border-gray-200 focus:ring-2 focus:ring-[#386CFE]/20 focus:border-[#386CFE] outline-none transition-all text-sm bg-white"
                    placeholder="Your designation"
                  />
                </div>

                <CustomSelect
                  id="demo-service"
                  label="Service Interested In"
                  required
                  placeholder="Select a service"
                  options={SERVICES_INTERESTED_IN}
                  value={form.service}
                  onChange={(value) => setForm({ ...form, service: value })}
                />

                <CustomSelect
                  id="demo-portfolio"
                  label="Portfolio Type"
                  placeholder="Select portfolio type"
                  options={PORTFOLIO_TYPES}
                  value={form.portfolioType}
                  onChange={(value) => setForm({ ...form, portfolioType: value })}
                />

                <div>
                  <label htmlFor="demo-message" className="text-sm font-medium text-gray-700 mb-1.5 block">
                    Additional Requirements
                  </label>
                  <textarea
                    id="demo-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-[#386CFE]/20 focus:border-[#386CFE] outline-none transition-all text-sm resize-none bg-white"
                    placeholder="Briefly describe your collection or recovery requirements..."
                  />
                </div>

                <label className="flex items-start gap-2.5 text-sm text-gray-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    required
                    checked={form.acceptedPolicy}
                    onChange={(e) => setForm({ ...form, acceptedPolicy: e.target.checked })}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 text-[#386CFE] focus:ring-[#386CFE] accent-[#386CFE] cursor-pointer"
                  />
                  <span className="leading-snug">
                    I have read the{' '}
                    <Link
                      to="/privacy-policy"
                      className="text-[#386CFE] underline hover:text-[#2558e8] transition-colors"
                    >
                      Privacy Policy
                    </Link>{' '}
                    and acknowledge how my information will be handled.
                  </span>
                </label>

                <button
                  type="submit"
                  className="btn-primary w-full justify-center rounded-full py-3.5 cursor-pointer"
                >
                  Request a Consultation <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
