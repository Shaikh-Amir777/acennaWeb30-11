import { Helmet } from 'react-helmet-async';
import { SITE_URL, SITE_NAME } from '../../data/siteData';

export default function SEOHead({ title, description, canonical, type = 'website', image, noindex = false }) {
  const fullCanonical = canonical
    ? `${SITE_URL}${canonical === '/' ? '/' : canonical}`
    : `${SITE_URL}/`;
  const ogImage = image || `${SITE_URL}/og-image.svg`;
  const gscToken = import.meta.env.VITE_GSC_VERIFICATION;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={fullCanonical} />
      {noindex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow, max-image-preview:large" />
      )}
      {gscToken && <meta name="google-site-verification" content={gscToken} />}

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullCanonical} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}
