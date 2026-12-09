import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { trackCTA } from '../../utils/analytics';

export default function HeroSection() {
  return (
    <section className="bg-white py-12 lg:py-20">
      <div className="section-container">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#edf7f1] text-[#1a4731] text-[11px] font-semibold px-3.5 py-1.5 rounded-full uppercase tracking-[0.12em] border border-[#d1eadc]">
              RECOVERY FOR BANKS &amp; NBFCS
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-semibold leading-[1.12] tracking-tight text-[#111827]">
              Turn written-off portfolios into{' '}
              <span className="text-[#1e5c3e] italic font-['Playfair_Display',Georgia,serif] font-medium">
                recovered revenue.
              </span>
            </h1>
            <p className="text-[#4a5568] text-base sm:text-lg leading-relaxed max-w-xl">
              Acenna Technology Solutions is a trusted end-to-end loan recovery partner for banks and NBFCs across India – field recovery, telecalling, skip tracing and negotiation, executed with discipline and complete transparency.
            </p>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                to="/contact"
                onClick={() => trackCTA('hero_partner_with_us')}
                className="inline-flex items-center gap-2 bg-[#0e3222] text-white px-6 py-3.5 rounded-full text-sm font-semibold hover:bg-[#174a33] transition-colors shadow-sm"
              >
                Partner with us
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services/loan-recovery"
                onClick={() => trackCTA('hero_explore_services')}
                className="inline-flex items-center gap-2 bg-white border border-gray-200 text-[#1f2937] px-6 py-3.5 rounded-full text-sm font-medium hover:border-[#0e3222] hover:text-[#0e3222] transition-colors"
              >
                Explore our services
              </Link>
            </div>
            {/* Bottom Key Highlights */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-100 mt-8 max-w-xl">
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#111827]">20–50%</p>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">Recovery on written-off accounts</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#111827]">End-to-end</p>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">Collection mandate</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#111827]">Pan-India</p>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">Banks &amp; NBFCs served</p>
              </div>
            </div>
          </div>

          {/* Right Image Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] max-h-[540px] w-full bg-slate-100">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80"
                alt="Modern corporate glass building looking upward, representing institutional financial recovery"
                width="900"
                height="1125"
                className="w-full h-full object-cover"
                loading="eager"
                fetchPriority="high"
              />
              {/* Bottom Overlay Card matching screenshot */}
              <div className="absolute inset-x-4 bottom-4 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white/60">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1e5c3e] mb-1">
                  Written-Off Account Recovery
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl sm:text-3xl font-bold text-[#0e3222]">20–50%</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Illustrative recovery rates achieved across stressed retail books*
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
