import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { trackCTA } from '../../utils/analytics';

// Update these stat values as needed
const HERO_STATS = [
  { value: '50+', label: 'Cities Served' },
  { value: '80+', label: 'Number of Employees' },
  { value: '500+', label: 'Pin Codes' },
  { value: '100+', label: 'Happy Clients' },
  { value: '20–50%', label: 'Recovery Rate' },
];

export default function HeroSection() {
  return (
    <section className="bg-white py-12 lg:py-20">
      <div className="section-container">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#eff4ff] text-[#102B78] text-[11px] font-semibold px-3.5 py-1.5 rounded-full uppercase tracking-[0.12em] border border-[#386CFE]/25">
              {/* RECOVERY FOR BANKS &amp; NBFCS */}
              RECOVERY SOLUTIONS FOR BANKS, NBFCs &amp; FINTECHS
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[2.6rem] font-semibold leading-[1.12] tracking-tight text-[#111827]">
              {/* Turn written-off portfolios into{' '} */}
              Smarter Collections. Stronger Recoveries.{' '}
              <span className="text-[#386CFE] italic font-['Playfair_Display',Georgia,serif] font-medium">
                {/* recovered revenue. */}
                Better Customer Experiences.
              </span>
            </h1>
            <p className="text-[#4a5568] text-base sm:text-lg leading-relaxed max-w-xl">
              Acenna Technology Solutions is a trusted end-to-end loan recovery partner for banks and NBFCs across India – field recovery, telecalling, skip tracing and negotiation, executed with discipline and complete transparency.
            </p>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                to="/contact"
                onClick={() => trackCTA('hero_partner_with_us')}
                className="inline-flex items-center gap-2 bg-[#386CFE] text-white px-6 py-3.5 rounded-full text-sm font-semibold hover:bg-[#2558e8] transition-colors shadow-sm shadow-[#386CFE]/25"
              >
                Partner with us
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services/loan-recovery"
                onClick={() => trackCTA('hero_explore_services')}
                className="inline-flex items-center gap-2 bg-white border border-gray-200 text-[#1f2937] px-6 py-3.5 rounded-full text-sm font-medium hover:border-[#386CFE] hover:text-[#386CFE] transition-colors"
              >
                Explore our services
              </Link>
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
              {/* <div className="absolute inset-x-4 bottom-4 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white/60">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#386CFE] mb-1">
                  Written-Off Account Recovery
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl sm:text-3xl font-bold text-[#102B78]">20–50%</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Illustrative recovery rates achieved across stressed retail books*
                </p>
              </div> */}
            </div>
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div className="mt-12 bg-white">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {HERO_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border-[1.5px] border-[#386CFE] bg-white px-4 py-5 text-center shadow-xs hover:border-[#102B78] hover:shadow-sm transition-all"
              >
                <p className="text-2xl sm:text-3xl font-bold text-[#102B78] tracking-tight">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-gray-600 mt-1.5 font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
