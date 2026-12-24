import { Link } from "react-router-dom";
import {
  ArrowRight,
  MapPin,
  Phone,
  Search,
  Handshake,
  BarChart3,
  MessageSquare,
} from "lucide-react";
import { SERVICES } from "../../data/siteData";

const iconMap = { MapPin, Phone, Search, Handshake, BarChart3, MessageSquare };

export default function ServicesSection() {
  return (
    <section className="py-16 lg:py-20 bg-[#f8f9fa]">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center bg-[#eff4ff] text-[#102B78] text-[11px] font-semibold px-3.5 py-1.5 rounded-full uppercase tracking-[0.12em] border border-[#386CFE]/25 mb-4">
              OUR SERVICES
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-[2.6rem] font-semibold text-[#111827] leading-tight">
              Six service lines. One <br className="hidden md:block" /> accountable collection partner
            </h2>
          </div>
          <Link
            to="/services/loan-recovery"
            className="inline-flex items-center gap-1.5 text-[#386CFE] hover:text-[#2558e8] text-sm font-semibold hover:gap-2.5 transition-all shrink-0"
          >
            View all services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Balanced 3x2 grid for 6 service lines */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <div
                key={service.slug}
                className="group bg-white rounded-2xl p-7 border border-gray-100 hover:border-[#386CFE]/40 hover:shadow-[0_14px_34px_-10px_rgba(56,108,254,0.28)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#eff4ff] group-hover:bg-[#386CFE] flex items-center justify-center mb-5 transition-colors duration-300">
                    {Icon && (
                      <Icon
                        className="w-5 h-5 text-[#102B78] group-hover:text-white transition-colors duration-300"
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
                  className="inline-flex items-center gap-1.5 text-[#102B78] group-hover:text-[#386CFE] text-sm font-semibold hover:gap-2.5 transition-all"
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
