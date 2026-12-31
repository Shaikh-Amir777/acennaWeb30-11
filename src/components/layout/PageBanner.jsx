import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { SERVICE_PAGES, LOCATIONS, BLOG_POSTS } from '../../data/siteData';

const STATIC_PAGE_INFO = {
  '/about': { title: 'About Us', breadcrumbs: [{ label: 'About Us' }] },
  '/contact': { title: 'Contact Us', breadcrumbs: [{ label: 'Contact Us' }] },
  '/book-demo': { title: 'Book Demo', breadcrumbs: [{ label: 'Book Demo' }] },
  '/technology': { title: 'Technology', breadcrumbs: [{ label: 'Technology' }] },
  '/team': { title: 'Team', breadcrumbs: [{ label: 'Team' }] },
  '/panel-login': { title: 'Panel Login', breadcrumbs: [{ label: 'Panel Login' }] },
  '/blog': { title: 'Blog', breadcrumbs: [{ label: 'Blog' }] },
  '/privacy-policy': { title: 'Privacy Policy', breadcrumbs: [{ label: 'Privacy Policy' }] },
  '/data-policy': { title: 'Data Policy', breadcrumbs: [{ label: 'Data Policy' }] },
  '/grievance-redressal-mechanism': {
    title: 'Grievance Redressal Mechanism',
    breadcrumbs: [{ label: 'Grievance Redressal Mechanism' }],
  },
  '/partners': { title: 'Our Partners', breadcrumbs: [{ label: 'Partners' }] },
  '/linkedin': { title: 'LinkedIn', breadcrumbs: [{ label: 'LinkedIn' }] },
  '/terms': { title: 'Terms & Conditions', breadcrumbs: [{ label: 'Terms & Conditions' }] },
};

const ANALYTICS_PAGE_TITLES = {
  'data-driven-collection': 'Data-Enabled Collection Operations',
  'digital-legal-services': 'Digital Collection Support',
  'pan-india-field-presence': 'Field & Telecalling Operations',
  'campaign-management': 'Omnichannel Engagement',
  'skip-trace': 'Skip Tracing & Contact Verification',
};

function getPageBannerData(pathname) {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/') return null;

  if (STATIC_PAGE_INFO[normalized]) {
    return STATIC_PAGE_INFO[normalized];
  }

  if (normalized.startsWith('/analytics-driven-collection/')) {
    const slug = normalized.slice('/analytics-driven-collection/'.length);
    const title = ANALYTICS_PAGE_TITLES[slug] || 'Page Not Found';
    return {
      title,
      breadcrumbs: [
        { label: 'Collection & Recovery Solutions', path: '/' },
        { label: title },
      ],
    };
  }

  if (normalized.startsWith('/services/')) {
    const slug = normalized.slice('/services/'.length);
    const title = SERVICE_PAGES.find((s) => s.slug === slug)?.title || 'Service Not Found';
    return {
      title,
      breadcrumbs: [
        { label: 'Services', path: '/services/loan-recovery' },
        { label: title },
      ],
    };
  }

  if (normalized.startsWith('/locations/loan-recovery-agency-')) {
    const slug = normalized.slice('/locations/loan-recovery-agency-'.length);
    const location = LOCATIONS.find((l) => l.slug === slug);
    const title = location ? `Loan Recovery Agency in ${location.city}` : 'Location Not Found';
    return {
      title,
      breadcrumbs: [
        { label: 'Locations' },
        { label: title },
      ],
    };
  }

  if (normalized.startsWith('/blog/')) {
    const slug = normalized.slice('/blog/'.length);
    const title = BLOG_POSTS.find((p) => p.slug === slug)?.title || 'Article Not Found';
    return {
      title,
      breadcrumbs: [
        { label: 'Blog', path: '/blog' },
        { label: title },
      ],
    };
  }

  return {
    title: 'Page Not Found',
    breadcrumbs: [{ label: 'Page Not Found' }],
  };
}

export default function PageBanner() {
  const { pathname } = useLocation();
  const data = getPageBannerData(pathname);

  if (!data) return null;

  const { title, breadcrumbs } = data;

  return (
    <section
      aria-label={`${title} banner`}
      className="relative w-full h-[180px] sm:h-[220px] md:h-[260px] lg:h-[280px] overflow-hidden bg-[#0045B5] flex items-center justify-center"
    >
      <img
        src="/images/heroSection/AllpageTop.png"
        alt=""
        aria-hidden="true"
        width="1608"
        height="978"
        className="absolute inset-0 w-full h-full object-cover object-bottom scale-[1.06]"
        loading="eager"
        fetchPriority="high"
      />
      {/* Subtle scrim for crisp white title & breadcrumb contrast across the gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#061f5e]/45 via-[#072975]/35 to-[#061f5e]/55"
      />
      {/* Top-Left Breadcrumb Path */}
      <div className="absolute top-3.5 sm:top-5 inset-x-0 z-20">
        <div className="section-container">
          <nav aria-label="Breadcrumb">
            <ol className="inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-white/85 flex-wrap px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/15">
              <li>
                <Link
                  to="/"
                  className="inline-flex items-center gap-1 text-white/85 hover:text-white transition-colors"
                >
                  <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>Home</span>
                </Link>
              </li>
              {breadcrumbs.map((item, index) => (
                <li key={`${item.label}-${index}`} className="inline-flex items-center gap-1.5 sm:gap-2">
                  <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/55 shrink-0" />
                  {item.path ? (
                    <Link
                      to={item.path}
                      className="text-white/85 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-white font-semibold">{item.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>

      {/* Centered Page Name */}
      <div className="relative z-10 section-container text-center pt-8 sm:pt-6">
        <p className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] font-bold text-white tracking-tight leading-tight drop-shadow-[0_2px_12px_rgba(4,20,66,0.45)] max-w-4xl mx-auto">
          {title}
        </p>
        <div
          aria-hidden="true"
          className="mt-3 mx-auto h-1 w-14 rounded-full bg-white/80"
        />
      </div>
    </section>
  );
}
