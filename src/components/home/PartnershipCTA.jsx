import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function PartnershipCTA() {
  return (
    <section className="py-16 lg:py-20">
      <div className="section-container">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b1f54] via-[#102B78] to-[#1748b8] p-10 md:p-14 lg:p-16 text-center shadow-2xl shadow-[#102B78]/20">
          {/* Subtle decorative glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#386CFE]/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#04ACFE]/20 blur-3xl"
          />

          <div className="relative z-10">
            <p className="text-sky-200 text-sm font-semibold uppercase tracking-wider mb-4">Let's work together</p>
            <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-white mb-5 max-w-2xl mx-auto leading-tight">
              Let's discuss your collection and recovery requirements.
            </h2>
            <p className="text-blue-50/90 text-base md:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
              Looking for a reliable collection and recovery partner? Connect with Acenna to discuss your requirements and explore a structured approach aligned with your business needs.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#386CFE] hover:bg-[#2558e8] text-white px-8 py-4 rounded-xl font-semibold text-base transition-colors shadow-lg shadow-[#0b1f54]/30 border border-white/15"
            >
              Partner with Acenna
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
