import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import SEOHead from '../components/seo/SEOHead';
import Breadcrumb from '../components/ui/Breadcrumb';

export default function LinkedInPage() {
  return (
    <>
      <SEOHead
        title="Connect on LinkedIn | Acenna Technology Solutions"
        description="Connect with Acenna Technology Solutions Pvt. Ltd. for institutional loan recovery partnerships, career opportunities and company updates."
        canonical="/linkedin"
      />
      <section className="bg-white py-16 lg:py-20">
        <div className="section-container">
          <Breadcrumb items={[{ label: 'LinkedIn' }]} />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#eef3f8] text-[#0A66C2] text-xs font-semibold px-3.5 py-1.5 rounded-full uppercase tracking-wider mb-4">
              Company Profile
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-6">
              Acenna Technology Solutions on LinkedIn
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Acenna Technology Solutions Pvt. Ltd. is an analytics-driven loan recovery and debt collection partner serving banks and NBFCs across India through experienced field teams, structured telecalling and transparent reporting.
            </p>

            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#386CFE] shrink-0 mt-0.5" />
                <div className="text-sm text-gray-600">
                  <p className="font-semibold text-gray-900">Operational Address</p>
                  <p>2nd Floor, Krishna Business Park, Opp. Digha Railway Station, Airoli, Navi Mumbai 400708</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#386CFE] shrink-0 mt-0.5" />
                <div className="text-sm text-gray-600">
                  <p className="font-semibold text-gray-900">Email</p>
                  <a href="mailto:info@acenna.in" className="text-[#386CFE] hover:underline">
                    info@acenna.in
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#386CFE] shrink-0 mt-0.5" />
                <div className="text-sm text-gray-600">
                  <p className="font-semibold text-gray-900">Phone</p>
                  <a href="tel:02222657214" className="text-[#386CFE] hover:underline">
                    022-22657214
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link to="/about" className="btn-primary">
                About Acenna
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="btn-outline">
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
