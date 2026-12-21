import { Link } from "react-router-dom";
import {
  ArrowRight,
  MapPin,
  Phone,
  Search,
  Handshake,
  BarChart3,
} from "lucide-react";
import { SERVICES } from "../../data/siteData";

const iconMap = { MapPin, Phone, Search, Handshake, BarChart3 };

export default function ServicesSection() {
  return (
    <section className="py-16 lg:py-20 bg-[#f8f9fa]">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center bg-[#edf7f1] text-[#1a4731] text-[11px] font-semibold px-3.5 py-1.5 rounded-full uppercase tracking-[0.12em] border border-[#d1eadc] mb-4">
              OUR SERVICES
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-[2.6rem] font-semibold text-[#111827] leading-tight">
              Six service lines. One <br className="hidden md:block" /> accountable collection partner
            </h2>
          </div>
          <Link
            to="/services/loan-recovery"
            className="inline-flex items-center gap-1.5 text-[#0e3222] text-sm font-semibold hover:gap-2.5 transition-all shrink-0"
          >
            View all services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Row 1: 2 cards, Row 2: 3 cards (matching reference screenshot) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon];
            const colSpanClass = index < 2 ? "lg:col-span-3" : "lg:col-span-2";
            return (
              <div
                key={service.slug}
                className={`${colSpanClass} bg-white rounded-2xl p-7 border border-gray-100 hover:shadow-lg hover:border-gray-200 transition-all duration-300 flex flex-col justify-between`}
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#edf7f1] flex items-center justify-center mb-5">
                    {Icon && (
                      <Icon
                        className="w-5 h-5 text-[#0e3222]"
                        strokeWidth={1.75}
                      />
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-[#111827] mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-[#4a5568] text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>
                <Link
                  to={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-[#0e3222] text-sm font-semibold hover:gap-2.5 transition-all"
                >
                  Learn More <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
