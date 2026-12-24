import { Building2, Briefcase, Smartphone } from 'lucide-react';

export default function WhoWeServe() {
  return (
    <section className="py-16 lg:py-20 bg-[#f8f9fa]">
      <div className="section-container">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Image */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-xl shadow-[#102B78]/10 h-full min-h-[340px] lg:min-h-[480px] w-full bg-slate-200">
              <img
                src="https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=900&q=80"
                alt="Financial district skyscrapers representing India's banks and institutional lenders"
                width="900"
                height="900"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f54]/85 via-[#0b1f54]/20 to-transparent flex items-end p-6 md:p-7">
                <p className="text-white/95 text-sm md:text-[15px] font-medium leading-relaxed max-w-xs">
                  Serving institutional lenders across major financial centers in India.
                </p>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex w-fit items-center bg-[#eff4ff] text-[#102B78] text-[11px] font-semibold px-3.5 py-1.5 rounded-full uppercase tracking-[0.12em] border border-[#386CFE]/25 mb-4">
              WHO WE SERVE
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#111827] leading-tight mb-4">
              Built for India's lenders.
            </h2>
            <p className="text-[#4a5568] text-base leading-relaxed mb-8 max-w-2xl">
              We support banks and financial institutions with structured collection and recovery operations, combining operational discipline, customer engagement, quality and compliance.
            </p>

            <div className="grid sm:grid-cols-2 gap-5">
              {/* Banks */}
              <div className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-xs hover:border-[#386CFE]/40 hover:shadow-[0_14px_34px_-10px_rgba(56,108,254,0.22)] hover:-translate-y-0.5 transition-all duration-300">
                <div className="w-11 h-11 rounded-xl bg-[#eff4ff] group-hover:bg-[#386CFE] flex items-center justify-center mb-4 transition-colors duration-300">
                  <Building2 className="w-5 h-5 text-[#102B78] group-hover:text-white transition-colors duration-300" strokeWidth={1.75} />
                </div>
                <h3 className="text-lg font-semibold text-[#111827] mb-2">Banks</h3>
                <p className="text-[#4a5568] text-sm leading-relaxed">
                  Collection and recovery support across retail loans, personal loans and credit card portfolios.
                </p>
              </div>

              {/* NBFCs */}
              <div className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-xs hover:border-[#386CFE]/40 hover:shadow-[0_14px_34px_-10px_rgba(56,108,254,0.22)] hover:-translate-y-0.5 transition-all duration-300">
                <div className="w-11 h-11 rounded-xl bg-[#eff4ff] group-hover:bg-[#386CFE] flex items-center justify-center mb-4 transition-colors duration-300">
                  <Briefcase className="w-5 h-5 text-[#102B78] group-hover:text-white transition-colors duration-300" strokeWidth={1.75} />
                </div>
                <h3 className="text-lg font-semibold text-[#111827] mb-2">NBFCs</h3>
                <p className="text-[#4a5568] text-sm leading-relaxed">
                  Structured collection operations across consumer finance, unsecured lending and retail portfolios.
                </p>
              </div>

              {/* FinTechs & Digital Lending Companies */}
              <div className="group sm:col-span-2 bg-white rounded-2xl p-6 border border-gray-100 shadow-xs hover:border-[#386CFE]/40 hover:shadow-[0_14px_34px_-10px_rgba(56,108,254,0.22)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
                <div className="w-11 h-11 shrink-0 rounded-xl bg-[#eff4ff] group-hover:bg-[#386CFE] flex items-center justify-center transition-colors duration-300">
                  <Smartphone className="w-5 h-5 text-[#102B78] group-hover:text-white transition-colors duration-300" strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#111827] mb-1.5">FinTechs &amp; Digital Lending Companies</h3>
                  <p className="text-[#4a5568] text-sm leading-relaxed">
                    Scalable collection operations supported by telecalling, field engagement and digital communication channels.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
