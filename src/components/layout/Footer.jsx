import { Link } from 'react-router-dom';
import WhatsAppIcon, { WHATSAPP_NUMBER, WHATSAPP_URL } from '../ui/WhatsAppIcon';

const CURRENT_YEAR = new Date().getFullYear();

const WHY_ACENNA_POINTS = [
  'Experienced Team',
  'Technology Led Collection',
  'Extensive Field Presence',
  'Customized Segmentation',
  'Analytics Driven Campaigns',
];

const PANEL_LOGIN_URL = 'https://www.acennacollect.in/auth/login';
const ANDROID_APP_URL =
  'https://workdrive.zohoexternal.com/external/70ec763c16b1c322d0e413b71f52ed9263835a4c31cc46e1d34b1270d2a87d62';

export default function Footer() {
  return (
    <footer className="bg-[#102B78] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left Side: WHY ACENNA? & Contact/Address Details */}
          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
            {/* Why Acenna */}
            <div className="md:col-span-5">
              <h3 className="font-bold text-lg uppercase tracking-wide text-white mb-5">
                WHY ACENNA?
              </h3>
              <ul className="space-y-3.5 text-sm text-white/90">
                {WHY_ACENNA_POINTS.map((point) => (
                  <li key={point} className="flex items-center gap-3">
                    <span
                      className="w-3 h-0.5 bg-[#04ACFE] shrink-0"
                      aria-hidden="true"
                    ></span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Addresses & Contact Info */}
            <div className="md:col-span-7 space-y-4 text-sm">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-4">
                <div className="flex items-center sm:w-44 shrink-0">
                  <span className="font-semibold text-white whitespace-nowrap">
                    Registered Address
                  </span>
                  <span
                    className="hidden sm:block flex-1 border-b border-dashed border-white/25 ml-3"
                    aria-hidden="true"
                  ></span>
                </div>
                <p className="text-white/85 sm:text-right leading-relaxed">
                  2A, Lentin Chambers, Fort, Mumbai 400001
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-4">
                <div className="flex items-center sm:w-44 shrink-0">
                  <span className="font-semibold text-white whitespace-nowrap">
                    Operational Address
                  </span>
                  <span
                    className="hidden sm:block flex-1 border-b border-dashed border-white/25 ml-3"
                    aria-hidden="true"
                  ></span>
                </div>
                <p className="text-white/85 sm:text-right leading-relaxed">
                  2nd Floor, Krishna Business Park, Opp. Digha Railway Station, Airoli, Navi Mumbai 400708
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                <span className="font-semibold text-white whitespace-nowrap">Email</span>
                <span
                  className="hidden sm:block flex-1 border-b border-dashed border-white/25 mx-2"
                  aria-hidden="true"
                ></span>
                <a
                  href="mailto:info@acenna.in"
                  className="text-[#67ccff] hover:text-white transition-colors font-medium"
                >
                  info@acenna.in
                </a>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                <span className="font-semibold text-white whitespace-nowrap">Phone</span>
                <span
                  className="hidden sm:block flex-1 border-b border-dashed border-white/25 mx-2"
                  aria-hidden="true"
                ></span>
                <a
                  href="tel:02222657214"
                  className="text-white/90 hover:text-white transition-colors"
                >
                  022-22657214
                </a>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                <span className="font-semibold text-white whitespace-nowrap">WhatsApp</span>
                <span
                  className="hidden sm:block flex-1 border-b border-dashed border-white/25 mx-2"
                  aria-hidden="true"
                ></span>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#67ccff] hover:text-white transition-colors font-medium"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>{WHATSAPP_NUMBER}</span>
                </a>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                <span className="font-semibold text-white whitespace-nowrap">
                  Opening Hours
                </span>
                <span
                  className="hidden sm:block flex-1 border-b border-dashed border-white/25 mx-2"
                  aria-hidden="true"
                ></span>
                <span className="text-white/90">9AM - 7PM Mon - Sat</span>
              </div>
            </div>
          </div>

          {/* Right Side: Action Buttons */}
          <div className="lg:col-span-3 flex flex-col items-stretch sm:items-start lg:items-end gap-3.5">
            <a
              href={PANEL_LOGIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-64 inline-flex items-center justify-center bg-[#386CFE] hover:bg-[#2558e8] text-white font-bold text-sm tracking-wide uppercase px-6 py-3.5 rounded-full transition-colors shadow-sm shadow-[#386CFE]/30"
            >
              PANEL LOGIN
            </a>

            <a
              href={ANDROID_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-64 inline-flex items-center justify-center bg-[#04ACFE] hover:bg-[#0396e0] text-[#0b1f54] font-semibold text-sm px-6 py-3.5 rounded-full transition-colors shadow-sm"
            >
              Android App Download
            </a>

            <Link
              to="/linkedin"
              aria-label="Acenna on LinkedIn"
              className="w-full sm:w-64 inline-flex items-center justify-center gap-0.5 bg-white hover:bg-blue-50 text-[#0f172a] font-bold text-lg px-6 py-2.5 rounded-full transition-colors shadow-sm"
            >
              <span>Linked</span>
              <span className="inline-flex items-center justify-center bg-[#0A66C2] text-white text-sm font-bold px-1.5 py-0.5 rounded-[3px] leading-none">
                in
              </span>
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
          <p className="text-white/80 font-medium text-center md:text-left">
            © {CURRENT_YEAR} Acenna Technology Solutions Pvt. Ltd.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[#67ccff]">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy policy
            </Link>
            <span className="text-white/40" aria-hidden="true">|</span>
            <Link to="/data-policy" className="hover:text-white transition-colors">
              Data policy
            </Link>
            <span className="text-white/40" aria-hidden="true">|</span>
            <Link
              to="/grievance-redressal-mechanism"
              className="hover:text-white transition-colors"
            >
              Grievance Redressal Mechanism
            </Link>
            <span className="text-white/40" aria-hidden="true">|</span>
            <Link to="/partners" className="hover:text-white transition-colors">
              Partners
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
