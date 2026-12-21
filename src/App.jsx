import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import BookDemoPage from './pages/BookDemoPage';
import TechnologyPage from './pages/TechnologyPage';
import TeamPage from './pages/TeamPage';
import PanelLoginPage from './pages/PanelLoginPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import DataPolicyPage from './pages/DataPolicyPage';
import GrievanceRedressalPage from './pages/GrievanceRedressalPage';
import PartnersPage from './pages/PartnersPage';
import LinkedInPage from './pages/LinkedInPage';
import NotFoundPage from './pages/NotFoundPage';
import AnalyticsDrivenPage from './pages/analytics-driven-collection/AnalyticsDrivenPage';
import ServiceLandingPage from './pages/services/ServiceLandingPage';
import LocationPage from './pages/locations/LocationPage';
import BlogListPage from './pages/blog/BlogListPage';
import BlogPostPage from './pages/blog/BlogPostPage';
import { LOCATIONS } from './data/siteData';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Main Pages */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/book-demo" element={<BookDemoPage />} />
        <Route path="/technology" element={<TechnologyPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/panel-login" element={<PanelLoginPage />} />

        {/* Analytics Driven Collection */}
        <Route path="/analytics-driven-collection/:slug" element={<AnalyticsDrivenPage />} />

        {/* Dedicated SEO Service Pages */}
        <Route path="/services/:slug" element={<ServiceLandingPage />} />

        {/* Explicit Location-Based SEO Routes */}
        {LOCATIONS.map((loc) => (
          <Route
            key={loc.slug}
            path={`/locations/loan-recovery-agency-${loc.slug}`}
            element={<LocationPage citySlug={loc.slug} />}
          />
        ))}

        {/* Blog & Content Marketing */}
        <Route path="/blog" element={<BlogListPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />

        {/* Legal & Policies */}
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/data-policy" element={<DataPolicyPage />} />
        <Route path="/grievance-redressal-mechanism" element={<GrievanceRedressalPage />} />
        <Route path="/partners" element={<PartnersPage />} />
        <Route path="/linkedin" element={<LinkedInPage />} />
        <Route path="/terms" element={<TermsPage />} />

        {/* Fallback */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
