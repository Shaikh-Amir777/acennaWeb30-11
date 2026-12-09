import { useState, useMemo } from 'react';

const portfolioTypes = [
  { label: 'Credit Cards', min: 30, max: 50 },
  { label: 'Personal Loans', min: 25, max: 45 },
  { label: 'Retail & Auto Loans', min: 20, max: 40 },
];

export default function RecoveryCalculator() {
  const [selectedType, setSelectedType] = useState(0);
  const [portfolioSize, setPortfolioSize] = useState(25);

  const { activeType, estimatedRecovery, lowRealization, highRealization } = useMemo(() => {
    const type = portfolioTypes[selectedType];
    return {
      activeType: type.label,
      estimatedRecovery: `${type.min}–${type.max}%`,
      lowRealization: ((portfolioSize * type.min) / 100).toFixed(1),
      highRealization: ((portfolioSize * type.max) / 100).toFixed(1),
    };
  }, [selectedType, portfolioSize]);

  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="section-container">
        <div className="mb-10">
          <div className="inline-flex items-center bg-[#edf7f1] text-[#1a4731] text-[11px] font-semibold px-3.5 py-1.5 rounded-full uppercase tracking-[0.12em] border border-[#d1eadc] mb-4">
            ILLUSTRATIVE RECOVERY ESTIMATE
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold text-[#111827] leading-tight">
            Model the upside on a stressed<br className="hidden md:block" /> portfolio.
          </h2>
        </div>

        <div className="bg-[#f8f9fa] rounded-3xl p-6 sm:p-8 md:p-10 border border-gray-100">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left - Inputs */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3 block">
                  Portfolio Type
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {portfolioTypes.map((type, i) => (
                    <button
                      type="button"
                      key={type.label}
                      onClick={() => setSelectedType(i)}
                      className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                        selectedType === i
                          ? 'bg-[#edf7f1] text-[#0e3222] border border-[#0e3222]/30 shadow-xs font-semibold'
                          : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label htmlFor="portfolio-size-slider" className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Estimated overdue portfolio size
                  </label>
                  <span className="font-bold text-[#0e3222] text-base">₹{portfolioSize} Cr</span>
                </div>
                <input
                  id="portfolio-size-slider"
                  type="range"
                  min="5"
                  max="500"
                  step="5"
                  value={portfolioSize}
                  onChange={(e) => setPortfolioSize(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>₹5 Cr</span>
                  <span>Selected: ₹{portfolioSize} Cr</span>
                  <span>₹500 Cr</span>
                </div>
              </div>
            </div>

            {/* Right - Output */}
            <div className="lg:col-span-6 bg-[#0e2d1f] rounded-2xl p-7 sm:p-8 text-white">
              <div className="flex items-center justify-between gap-2 mb-4">
                <p className="text-xs uppercase tracking-wider text-green-300 font-semibold">
                  Illustrative Recovery Range
                </p>
                <span className="text-xs bg-white/10 text-white/90 px-3 py-1 rounded-full">
                  {activeType}
                </span>
              </div>
              <div className="space-y-5">
                <div>
                  <p className="text-4xl md:text-5xl font-bold tracking-tight">{estimatedRecovery}</p>
                  <p className="text-white/70 text-sm mt-1">Indicative recovery rate on overdue book</p>
                </div>
                <div className="border-t border-white/15 pt-5">
                  <p className="text-xs uppercase tracking-wider text-green-300 font-semibold mb-1.5">
                    Potential Realization (₹{portfolioSize} Cr book)
                  </p>
                  <p className="text-2xl sm:text-3xl font-bold">₹{lowRealization} Cr – ₹{highRealization} Cr</p>
                </div>
              </div>
              <p className="text-white/50 text-xs mt-6 leading-relaxed">
                *Illustrative range only — not a guarantee of performance. Actual recovery depends on portfolio vintage, asset quality, borrower contactability, and approved lender mandate.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
