import { useState } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';
import SEOHead from '../components/seo/SEOHead';
import { BreadcrumbSchema } from '../components/seo/StructuredData';
import Breadcrumb from '../components/ui/Breadcrumb';
import { trackFormSubmission } from '../utils/analytics';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    trackFormSubmission('contact_form', { company: formData.company || 'unspecified' });
  };

  return (
    <>
      <SEOHead
        title="Contact Acenna Technology Solutions | Loan Recovery Partner"
        description="Contact Acenna Technology Solutions to discuss your loan recovery and debt collection requirements. Partner with India's trusted recovery agency for banks and NBFCs."
        canonical="/contact"
      />
      <BreadcrumbSchema items={[{ name: 'Home', url: '/' }, { name: 'Contact Us' }]} />

      <section className="bg-white py-16 lg:py-20">
        <div className="section-container">
          <Breadcrumb items={[{ label: 'Contact Us' }]} />

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left - Info */}
            <div>
              <p className="text-[#386CFE] text-sm font-semibold uppercase tracking-wider mb-3">Contact us</p>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Let's discuss your portfolio.
              </h1>
              <p className="text-gray-600 text-lg leading-relaxed mb-10">
                Whether you're exploring a partnership or have an immediate recovery requirement, we're ready to listen. Share your portfolio details and we'll outline a compliant, structured approach.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#eff4ff] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#386CFE]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Email</p>
                    <a href="mailto:info@acenna.in" className="text-[#386CFE] text-sm">info@acenna.in</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#eff4ff] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#386CFE]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Operations</p>
                    <p className="text-gray-600 text-sm">Pan-India field recovery &amp; telecalling operations</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Form */}
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-7 h-7 text-[#386CFE]" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Thank you!</h3>
                  <p className="text-gray-600">We've received your message and will respond shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="text-sm font-medium text-gray-700 mb-1.5 block">Full Name *</label>
                      <input id="contact-name" type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#386CFE]/20 focus:border-[#386CFE] outline-none transition-all text-sm bg-white" placeholder="Your name" />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="text-sm font-medium text-gray-700 mb-1.5 block">Email *</label>
                      <input id="contact-email" type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#386CFE]/20 focus:border-[#386CFE] outline-none transition-all text-sm bg-white" placeholder="email@company.com" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-phone" className="text-sm font-medium text-gray-700 mb-1.5 block">Phone</label>
                      <input id="contact-phone" type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#386CFE]/20 focus:border-[#386CFE] outline-none transition-all text-sm bg-white" placeholder="+91" />
                    </div>
                    <div>
                      <label htmlFor="contact-company" className="text-sm font-medium text-gray-700 mb-1.5 block">Organization</label>
                      <input id="contact-company" type="text" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#386CFE]/20 focus:border-[#386CFE] outline-none transition-all text-sm bg-white" placeholder="Bank / NBFC name" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="text-sm font-medium text-gray-700 mb-1.5 block">Message *</label>
                    <textarea id="contact-message" required rows={4} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#386CFE]/20 focus:border-[#386CFE] outline-none transition-all text-sm resize-none bg-white" placeholder="Tell us about your recovery requirements..." />
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center cursor-pointer">
                    Send Message <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
