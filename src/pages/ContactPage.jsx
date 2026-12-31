import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Building2,
  Handshake,
  Info,
  Mail,
  MapPin,
  MessageSquare,
  MoreHorizontal,
  Send,
} from 'lucide-react';
import SEOHead from '../components/seo/SEOHead';
import { BreadcrumbSchema } from '../components/seo/StructuredData';
import OfficesSection from '../components/contact/OfficesSection';
import CustomSelect from '../components/ui/CustomSelect';
import { trackFormSubmission } from '../utils/analytics';

const ENQUIRY_TYPES = [
  { value: 'General Enquiry', label: 'General Enquiry', icon: MessageSquare },
  { value: 'Business Partnership', label: 'Business Partnership', icon: Handshake },
  { value: 'Service Information', label: 'Service Information', icon: Info },
  { value: 'Vendor Enquiry', label: 'Vendor Enquiry', icon: Building2 },
  { value: 'Careers', label: 'Careers', icon: Briefcase },
  { value: 'Other', label: 'Other', icon: MoreHorizontal },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    enquiryType: '',
    message: '',
    acceptedPolicy: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    trackFormSubmission('contact_form', {
      company: formData.company || 'unspecified',
      enquiry_type: formData.enquiryType || 'unspecified',
    });
  };

  return (
    <>
      <SEOHead
        title="Contact Acenna Technology Solutions | Loan Recovery Partner"
        description="Contact Acenna Technology Solutions to discuss your loan recovery and debt collection requirements. Partner with India's trusted recovery agency for banks and NBFCs."
        canonical="/contact"
      />
      <BreadcrumbSchema items={[{ name: 'Home', url: '/' }, { name: 'Contact Us' }]} />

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
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left - Info */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Let's connect.
              </h1>
              <p className="text-gray-700 text-lg leading-relaxed mb-10">
                Whether you have a business enquiry, a general question or would like to know more about Acenna's services, our team is here to assist. Get in touch with us and we'll be happy to help.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#eff4ff] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#386CFE]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Email</p>
                    <a href="mailto:info@acenna.in" className="text-[#386CFE] text-sm hover:underline">
                      info@acenna.in
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#eff4ff] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#386CFE]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Service Operations</p>
                    <p className="text-gray-700 text-sm">
                      Field recovery and telecalling operations across service locations in India.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Form */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-blue-100/80 shadow-md">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-7 h-7 text-[#386CFE]" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Thank you!</h3>
                  <p className="text-gray-600">We've received your enquiry and will respond shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                    Send us an enquiry
                  </h2>

                  <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label htmlFor="contact-name" className="text-sm font-medium text-gray-700 mb-1.5 block">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-full border border-gray-200 focus:ring-2 focus:ring-[#386CFE]/20 focus:border-[#386CFE] outline-none transition-all text-sm bg-white"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="text-sm font-medium text-gray-700 mb-1.5 block">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-full border border-gray-200 focus:ring-2 focus:ring-[#386CFE]/20 focus:border-[#386CFE] outline-none transition-all text-sm bg-white"
                        placeholder="name@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label htmlFor="contact-phone" className="text-sm font-medium text-gray-700 mb-1.5 block">
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-full border border-gray-200 focus:ring-2 focus:ring-[#386CFE]/20 focus:border-[#386CFE] outline-none transition-all text-sm bg-white"
                        placeholder="+91"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-company" className="text-sm font-medium text-gray-700 mb-1.5 block">
                        Company / Organization
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-3 rounded-full border border-gray-200 focus:ring-2 focus:ring-[#386CFE]/20 focus:border-[#386CFE] outline-none transition-all text-sm bg-white"
                        placeholder="Company name"
                      />
                    </div>
                  </div>

                  <CustomSelect
                    id="contact-enquiry-type"
                    label="Enquiry Type"
                    required
                    placeholder="Select enquiry type"
                    options={ENQUIRY_TYPES}
                    value={formData.enquiryType}
                    onChange={(value) => setFormData({ ...formData, enquiryType: value })}
                  />

                  <div>
                    <label htmlFor="contact-message" className="text-sm font-medium text-gray-700 mb-1.5 block">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-[#386CFE]/20 focus:border-[#386CFE] outline-none transition-all text-sm resize-none bg-white"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-sm text-gray-700 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      required
                      checked={formData.acceptedPolicy}
                      onChange={(e) => setFormData({ ...formData, acceptedPolicy: e.target.checked })}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 text-[#386CFE] focus:ring-[#386CFE] accent-[#386CFE] cursor-pointer"
                    />
                    <span className="leading-snug">
                      I accept the{' '}
                      <Link
                        to="/terms"
                        className="text-[#386CFE] underline hover:text-[#2558e8] transition-colors"
                      >
                        terms of service
                      </Link>{' '}
                      and the{' '}
                      <Link
                        to="/privacy-policy"
                        className="text-[#386CFE] underline hover:text-[#2558e8] transition-colors"
                      >
                        privacy policy
                      </Link>
                      .
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="btn-primary w-full justify-center rounded-full py-3.5 cursor-pointer"
                  >
                    Send Enquiry <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <OfficesSection />
    </>
  );
}
