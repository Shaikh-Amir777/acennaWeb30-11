import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function PartnershipCTA() {
  return (
    <section className="py-16 lg:py-20">
      <div className="section-container">
        <div className="bg-[#1a3a2a] rounded-3xl p-10 md:p-14 lg:p-16 text-center">
          <p className="text-green-300 text-sm font-semibold uppercase tracking-wider mb-4">Partnership</p>
          <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-white mb-5 max-w-2xl mx-auto leading-tight">
            Get in touch to discuss your portfolio.
          </h2>
          <p className="text-white/80 text-base md:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
            Share your book with us — we'll respond with a structured, compliant recovery approach built around your portfolios.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-forest px-8 py-4 rounded-xl font-semibold text-base hover:bg-gray-100 transition-colors shadow-lg"
          >
            Start the conversation
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
