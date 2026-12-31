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
    <>
      {/* Full-Width Top Hero Banner */}
      <section className="relative overflow-hidden bg-[#0C433D] lg:h-[320px] xl:h-[360px] 2xl:h-[400px] lg:flex lg:items-center">
        {/* Banner Image */}
        <div className="relative w-full bg-[#0C433D] lg:absolute lg:inset-0 lg:h-full lg:flex lg:items-center">
          <img
            src="/images/heroSection/HeroSection-jpg.jpg"
            alt="City skyline framed by green concentric rings representing Acenna's nationwide loan recovery network"
            width="4402"
            height="1559"
            className="block w-full h-auto max-h-[240px] sm:max-h-[280px] md:max-h-[300px] object-cover object-left lg:w-auto lg:h-full lg:max-h-none lg:max-w-full lg:object-contain lg:object-left"
            loading="eager"
            fetchPriority="high"
          />
          {/* Seamless bottom fade on mobile/tablet into the dark teal panel */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0C433D] to-transparent lg:hidden"
          />
          {/* Subtle right-side contrast gradient on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute inset-0 bg-gradient-to-r from-transparent via-[#0C433D]/15 to-[#0C433D]/80"
          />
        </div>

        {/* Right 1/2 Overlay Content: Badge + Stats */}
        <div className="relative z-10 w-full section-container pt-3 pb-8 sm:pt-4 sm:pb-10 lg:py-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-6 items-center">
            {/* Left half kept clear for cityscape & green rings */}
            <div className="hidden lg:block" aria-hidden="true" />

            {/* Right half: Badge & 5 Key Stats */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-4 lg:pl-4 xl:pl-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-[#7ED348]/45 px-3.5 py-1.5 text-[10px] sm:text-[10.5px] xl:text-[11px] font-semibold uppercase tracking-[0.11em] text-[#ecfae2] shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#7ED348] shrink-0" aria-hidden="true" />
                <span>RECOVERY SOLUTIONS FOR BANKS, NBFCs &amp; FINTECHS</span>
              </div>

              <div className="w-full grid grid-cols-2 sm:grid-cols-6 gap-2.5 sm:gap-3">
                {HERO_STATS.map((stat, index) => (
                  <div
                    key={stat.label}
                    className={`rounded-xl border border-white/20 bg-white/[0.08] backdrop-blur-md px-2.5 py-3 sm:px-3 sm:py-3.5 xl:py-4 text-center transition-all duration-200 hover:bg-white/[0.14] hover:border-[#7ED348]/70 ${
                      index < 3
                        ? 'sm:col-span-2'
                        : index === 4
                          ? 'col-span-2 sm:col-span-3'
                          : 'sm:col-span-3'
                    }`}
                  >
                    <p className="text-xl sm:text-2xl xl:text-[1.75rem] font-bold text-white tracking-tight leading-none">
                      {stat.value}
                    </p>
                    <p className="text-[11px] sm:text-[11.5px] xl:text-xs text-emerald-50/85 mt-1.5 font-medium leading-snug">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Hero Introduction */}
      <section className="bg-white py-12 lg:py-20">
        <div className="section-container">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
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
                  loading="lazy"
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
        </div>
      </section>
    </>
  );
}
