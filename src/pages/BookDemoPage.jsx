import { useState } from 'react';
import { Calendar, Send } from 'lucide-react';
import SEOHead from '../components/seo/SEOHead';
import { BreadcrumbSchema } from '../components/seo/StructuredData';
import Breadcrumb from '../components/ui/Breadcrumb';
import { trackFormSubmission } from '../utils/analytics';

export default function BookDemoPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', portfolioType: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    trackFormSubmission('book_demo_form', { portfolio_type: form.portfolioType || 'unspecified' });
  };

  return (
    <>
      <SEOHead title="Book a Demo | Acenna Technology Solutions" description="Schedule a demo to see how Acenna Technology Solutions can help your bank or NBFC recover stressed and written-off loan portfolios across India." canonical="/book-demo" />
      <BreadcrumbSchema items={[{ name: 'Home', url: '/' }, { name: 'Book Demo' }]} />
      <section className="bg-white py-16 lg:py-20">
        <div className="section-container">
          <Breadcrumb items={[{ label: 'Book Demo' }]} />
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <div className="w-14 h-14 bg-[#eff4ff] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-7 h-7 text-[#386CFE]" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">Book a Demo</h1>
              <p className="text-gray-600 text-lg">See how our structured recovery operations can deliver measurable outcomes for your portfolio.</p>
            </div>
            {submitted ? (
              <div className="text-center py-12 bg-gray-50 rounded-2xl">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4"><Send className="w-7 h-7 text-[#386CFE]" /></div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Demo Request Received</h3>
                <p className="text-gray-600">Our team will contact you shortly to schedule your demo.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-gray-50 rounded-2xl p-8 space-y-5 border border-gray-100">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div><label htmlFor="demo-name" className="text-sm font-medium text-gray-700 mb-1.5 block">Full Name *</label><input id="demo-name" type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#386CFE]/20 focus:border-[#386CFE] outline-none text-sm bg-white" placeholder="Your name" /></div>
                  <div><label htmlFor="demo-email" className="text-sm font-medium text-gray-700 mb-1.5 block">Email *</label><input id="demo-email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#386CFE]/20 focus:border-[#386CFE] outline-none text-sm bg-white" placeholder="email@company.com" /></div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div><label htmlFor="demo-phone" className="text-sm font-medium text-gray-700 mb-1.5 block">Phone *</label><input id="demo-phone" type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#386CFE]/20 focus:border-[#386CFE] outline-none text-sm bg-white" placeholder="+91" /></div>
                  <div><label htmlFor="demo-company" className="text-sm font-medium text-gray-700 mb-1.5 block">Organization *</label><input id="demo-company" type="text" required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#386CFE]/20 focus:border-[#386CFE] outline-none text-sm bg-white" placeholder="Bank / NBFC name" /></div>
                </div>
                <div><label htmlFor="demo-portfolio" className="text-sm font-medium text-gray-700 mb-1.5 block">Portfolio Type</label>
                  <select id="demo-portfolio" value={form.portfolioType} onChange={(e) => setForm({ ...form, portfolioType: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#386CFE]/20 focus:border-[#386CFE] outline-none text-sm bg-white">
                    <option value="">Select portfolio type</option>
                    <option value="credit-cards">Credit Cards</option>
                    <option value="personal-loans">Personal Loans</option>
                    <option value="retail-loans">Retail &amp; Auto Loans</option>
                    <option value="written-off">Written-Off Accounts</option>
                    <option value="mixed">Mixed Portfolio</option>
                  </select>
                </div>
                <div><label htmlFor="demo-message" className="text-sm font-medium text-gray-700 mb-1.5 block">Additional Details</label><textarea id="demo-message" rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#386CFE]/20 focus:border-[#386CFE] outline-none text-sm resize-none bg-white" placeholder="Tell us about your recovery requirements..." /></div>
                <button type="submit" className="btn-primary w-full justify-center cursor-pointer">Book Demo <Calendar className="w-4 h-4" /></button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
