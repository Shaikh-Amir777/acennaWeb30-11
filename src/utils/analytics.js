/**
 * Analytics & conversion tracking utility ready for GA4 and GTM.
 * Tracking IDs are supplied by the company via environment variables:
 * VITE_GA4_ID and VITE_GTM_ID. No synthetic IDs are hardcoded.
 */

export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...params });
  }
}

export function trackCTA(ctaName, destination = '') {
  trackEvent('cta_click', {
    cta_name: ctaName,
    destination,
    page_path: typeof window !== 'undefined' ? window.location.pathname : '',
  });
}

export function trackFormSubmission(formName, metadata = {}) {
  trackEvent(`${formName}_submit`, {
    form_name: formName,
    page_path: typeof window !== 'undefined' ? window.location.pathname : '',
    ...metadata,
  });
}
