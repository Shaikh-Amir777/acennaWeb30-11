import { Briefcase, Building2, Layers } from 'lucide-react';

export default function RecoveryStats() {
  const portfolioExperience = ['Retail Loans', 'Personal Loans', 'Credit Cards', 'Written-off Accounts'];
  const institutionalPartners = ['Banks', 'NBFCs', 'FinTech Companies'];

  return (
    <section className="py-16 lg:py-20">
      <div className="section-container">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b1f54] via-[#102B78] to-[#1748b8] p-8 md:p-12 lg:p-14 shadow-2xl shadow-[#102B78]/20">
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
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left - Headline */}
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-sky-400/15 border border-sky-300/25 px-3.5 py-1.5 text-sky-200 text-xs font-semibold uppercase tracking-[0.12em] mb-5">
                  <Layers className="w-3.5 h-3.5" strokeWidth={2} />
                  <span>Recovery Expertise</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-bold text-white leading-[1.15] tracking-tight">
                  A structured approach to challenging recovery portfolios.
                </h2>
                <div className="mt-6 h-1 w-14 rounded-full bg-gradient-to-r from-[#04ACFE] to-[#386CFE]" />
              </div>

              {/* Right - Description & Categories */}
              <div className="lg:col-span-7">
                <p className="text-blue-50/90 text-base md:text-lg leading-relaxed mb-7">
                  Written-off portfolios may still offer recovery opportunities when approached strategically. Acenna combines disciplined field operations, consistent telecalling engagement and structured follow-up to support recovery outcomes for banks and NBFCs.
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white/[0.07] border border-white/15 p-5 backdrop-blur-sm">
                    <div className="flex items-center gap-2 text-sky-200 text-xs font-semibold uppercase tracking-[0.1em] mb-3.5">
                      <Briefcase className="w-4 h-4 text-sky-300" strokeWidth={1.75} />
                      <span>Portfolio Experience</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {portfolioExperience.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/15"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white/[0.07] border border-white/15 p-5 backdrop-blur-sm">
                    <div className="flex items-center gap-2 text-sky-200 text-xs font-semibold uppercase tracking-[0.1em] mb-3.5">
                      <Building2 className="w-4 h-4 text-sky-300" strokeWidth={1.75} />
                      <span>Institutional Partners</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {institutionalPartners.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/15"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width Disclaimer */}
            <div className="mt-8 pt-5 border-t border-white/10">
              <p className="text-blue-100/60 text-xs leading-relaxed">
                Recovery outcomes depend on portfolio characteristics, account age, borrower profile and other relevant factors. Past performance is not indicative of future results.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
