import { Link } from 'react-router-dom';
import SEOHead from '../components/seo/SEOHead';

export default function NotFoundPage() {
  return (
    <>
      <SEOHead title="Page Not Found | Acenna Technology Solutions" description="The page you are looking for could not be found." canonical="/404" noindex={true} />
      <section className="bg-white py-20 min-h-[60vh] flex items-center">
        <div className="section-container text-center">
          <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
          <p className="text-xl text-gray-600 mb-8">The page you're looking for doesn't exist.</p>
          <Link to="/" className="btn-primary">Return to Home</Link>
        </div>
      </section>
    </>
  );
}
