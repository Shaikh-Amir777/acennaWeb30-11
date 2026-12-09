import { Link } from 'react-router-dom';
import { Mail, MapPin } from 'lucide-react';
import { SERVICES } from '../../data/siteData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-[#102B78] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Company */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <svg width="28" height="28" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <polygon points="32,6 58,54 6,54" fill="white" />
                <polygon points="32,21 47,48 17,48" fill="#102B78" />
                <polygon points="32,29 41,45 23,45" fill="#1760F5" />
              </svg>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-lg tracking-tight leading-none">Acenna</span>
                <span className="w-2 h-2 rounded-full bg-[#1760F5] mt-0.5 shrink-0" aria-hidden="true"></span>
              </div>
              <span className="text-xs text-white/60 uppercase tracking-wider ml-1">Technology Solutions</span>
            </div>
            <p className="text-white/75 text-sm leading-relaxed mb-5">
              Acenna Technology Solutions is a trusted end-to-end loan recovery partner for banks and NBFCs across India — delivering measurable recovery outcomes through disciplined field operations, telecalling, skip tracing and negotiation.
            </p>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-3.5 py-1.5 text-xs text-blue-200">
              <span>Institutional Loan Recovery Partner • India</span>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-white/95 mb-5">Services</h3>
            <ul className="space-y-3">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-white/75 text-sm hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-white/95 mb-5">Company</h3>
            <ul className="space-y-3">
              {[
                { label: 'Home', path: '/' },
                { label: 'About', path: '/about' },
                { label: 'Services', path: '/services/loan-recovery' },
                { label: 'Technology', path: '/technology' },
                { label: 'Contact', path: '/contact' },
              ].map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-white/75 text-sm hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-white/95 mb-5">Contact</h3>
            <ul className="space-y-3.5 text-white/75 text-sm">
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#60a5fa] shrink-0" />
                <a href="mailto:info@acenna.in" className="hover:text-white transition-colors">
                  info@acenna.in
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#60a5fa] shrink-0" />
                <span>Pan-India Recovery Operations</span>
              </li>
              <li className="pt-1">
                <Link to="/contact" className="text-blue-200 hover:text-white transition-colors font-medium">
                  Start the conversation →
                </Link>
              </li>
              <li className="pt-2 flex flex-wrap gap-3 text-xs text-white/65">
                <Link to="/blog" className="hover:text-white transition-colors">Insights & Blog</Link>
                <span>•</span>
                <Link to="/locations/loan-recovery-agency-mumbai" className="hover:text-white transition-colors">Mumbai</Link>
                <span>•</span>
                <Link to="/locations/loan-recovery-agency-delhi" className="hover:text-white transition-colors">Delhi</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/60 text-sm">
            © {CURRENT_YEAR} Acenna Technology Solutions Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <Link to="/privacy-policy" className="text-white/60 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-white/60 hover:text-white transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
