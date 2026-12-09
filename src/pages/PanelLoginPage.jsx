import { ExternalLink } from 'lucide-react';
import SEOHead from '../components/seo/SEOHead';

export default function PanelLoginPage() {
  return (
    <>
      <SEOHead title="Panel Login | Acenna Technology Solutions" description="Access the Acenna Technology Solutions recovery operations panel." canonical="/panel-login" noindex={true} />
      <section className="bg-white py-16 lg:py-20 min-h-[60vh] flex items-center">
        <div className="section-container text-center">
          <div className="max-w-md mx-auto">
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <ExternalLink className="w-7 h-7 text-navy" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Panel Login</h1>
            <p className="text-gray-600 mb-8">Access the Acenna recovery operations and management panel.</p>
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
              <p className="text-gray-500 text-sm mb-4">Panel access is restricted to authorized personnel only.</p>
              <a href="#" className="btn-primary justify-center w-full" onClick={(e) => e.preventDefault()}>
                Sign In <ExternalLink className="w-4 h-4" />
              </a>
              <p className="text-xs text-gray-400 mt-4">Contact your administrator if you need access credentials.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
