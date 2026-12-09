export default function RecoveryStats() {
  const badges = ['All asset types handled', 'Retail loans', 'Credit cards', 'Personal loans', 'Banks & NBFCs'];

  return (
    <section className="py-16 lg:py-20">
      <div className="section-container">
        <div className="bg-[#1a3a2a] rounded-3xl p-8 md:p-12 lg:p-16">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            {/* Left - Stat */}
            <div>
              <p className="text-green-300 text-sm font-semibold uppercase tracking-wider mb-4">Proven track record</p>
              <h2 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-3">20–50%</h2>
              <p className="text-white/90 text-xl md:text-2xl font-medium">Recovery rates achieved on written-off accounts.</p>
            </div>

            {/* Right - Description */}
            <div>
              <p className="text-white/80 text-base md:text-lg leading-relaxed mb-8">
                Written-off portfolios are rarely unrecoverable — they are under-worked. Acenna's structured recovery engine combines disciplined field presence, persistent telecalling and data-led skip tracing to convert dormant accounts into measurable cash realizations for institutional partners.
              </p>
              <div className="flex flex-wrap gap-2">
                {badges.map((badge) => (
                  <span key={badge} className="bg-white/10 text-white/90 text-xs font-medium px-4 py-2 rounded-full border border-white/10">
                    {badge}
                  </span>
                ))}
              </div>
              <p className="text-white/40 text-xs mt-6">*Recovery rates are illustrative and vary based on portfolio type, age and borrower profile. Past performance is not indicative of future results.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
