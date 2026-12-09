import { Building2, Briefcase } from 'lucide-react';

export default function WhoWeServe() {
  return (
    <section className="py-16 lg:py-20 bg-[#f8f9fa]">
      <div className="section-container">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Image */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/4] max-h-[460px] w-full bg-slate-200">
              <img
                src="https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=900&q=80"
                alt="Financial district skyscrapers representing India's banks and institutional lenders"
                width="900"
                height="900"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent flex items-end p-6">
                <p className="text-white/95 text-sm font-medium max-w-xs">
                  Serving institutional lenders across major financial centers in India.
                </p>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center bg-[#edf7f1] text-[#1a4731] text-[11px] font-semibold px-3.5 py-1.5 rounded-full uppercase tracking-[0.12em] border border-[#d1eadc] mb-4">
              WHO WE SERVE
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#111827] mb-4">
              Built for India's lenders.
            </h2>
            <p className="text-[#4a5568] text-base leading-relaxed mb-8 max-w-2xl">
              We work exclusively with institutional lenders — the portfolios are large, the governance is demanding, and the results must be measurable.
            </p>

            <div className="grid sm:grid-cols-2 gap-5">
              {/* Banks */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-[#edf7f1] flex items-center justify-center mb-4">
                  <Building2 className="w-5 h-5 text-[#0e3222]" strokeWidth={1.75} />
                </div>
                <h3 className="text-lg font-semibold text-[#111827] mb-2">Banks</h3>
                <p className="text-[#4a5568] text-sm leading-relaxed">
                  Public and private sector banks carrying large retail loan, credit card and personal loan books — recovered across buckets, from early delinquency to written-off accounts.
                </p>
              </div>

              {/* NBFCs */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-[#edf7f1] flex items-center justify-center mb-4">
                  <Briefcase className="w-5 h-5 text-[#0e3222]" strokeWidth={1.75} />
                </div>
                <h3 className="text-lg font-semibold text-[#111827] mb-2">NBFCs</h3>
                <p className="text-[#4a5568] text-sm leading-relaxed">
                  Non-banking financial companies that need disciplined, results-driven collection turnaround across consumer finance, unsecured and retail portfolios.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
