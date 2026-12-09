import SEOHead from '../components/seo/SEOHead';
import { OrganizationSchema, WebSiteSchema } from '../components/seo/StructuredData';
import HeroSection from '../components/home/HeroSection';
import ServiceMarquee from '../components/home/ServiceMarquee';
import RecoveryStats from '../components/home/RecoveryStats';
import ServicesSection from '../components/home/ServicesSection';
import RecoveryCalculator from '../components/home/RecoveryCalculator';
import WhoWeServe from '../components/home/WhoWeServe';
import PartnershipCTA from '../components/home/PartnershipCTA';

export default function HomePage() {
  return (
    <>
      <SEOHead
        title="Loan Recovery Agency in India | Acenna Technology Solutions"
        description="Acenna Technology Solutions provides professional loan recovery, debt collection, bank and NBFC recovery, telecalling, skip tracing and written-off portfolio recovery services across India."
        canonical="/"
      />
      <OrganizationSchema />
      <WebSiteSchema />
      <HeroSection />
      <ServiceMarquee />
      <RecoveryStats />
      <ServicesSection />
      <RecoveryCalculator />
      <WhoWeServe />
      <PartnershipCTA />
    </>
  );
}
