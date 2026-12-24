import SEOHead from '../components/seo/SEOHead';
import Breadcrumb from '../components/ui/Breadcrumb';

export default function TermsPage() {
  return (
    <>
      <SEOHead title="Terms & Conditions | Acenna Technology Solutions" description="Terms and Conditions for using the Acenna Technology Solutions website." canonical="/terms" />
      <section className="bg-white py-16 lg:py-20">
        <div className="section-container">
          <Breadcrumb items={[{ label: 'Terms & Conditions' }]} />
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">Terms & Conditions</h1>
            <div className="prose prose-gray max-w-none space-y-6 text-gray-600">
              <p>These Terms and Conditions govern your use of the Acenna Technology Solutions website (https://acenna.in). By accessing and using this website, you agree to these terms.</p>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">Use of Website</h2>
              <p>This website is provided for informational purposes about Acenna Technology Solutions and our loan recovery and debt collection services. The content is intended for institutional decision-makers at banks, NBFCs and financial institutions.</p>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">Disclaimer</h2>
              <p>The information on this website is provided on an "as is" basis. Recovery rates, performance metrics and other illustrative figures mentioned on this website are indicative and may vary based on portfolio characteristics, borrower profiles and other factors. Past performance is not indicative of future results.</p>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">Intellectual Property</h2>
              <p>All content on this website, including text, graphics, logos and design elements, is the property of Acenna Technology Solutions and is protected by applicable intellectual property laws.</p>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">Contact</h2>
              <p>For questions about these Terms & Conditions, contact us at <a href="mailto:info@acenna.in" className="text-[#386CFE]">info@acenna.in</a>.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
