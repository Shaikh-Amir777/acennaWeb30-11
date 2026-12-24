import SEOHead from '../components/seo/SEOHead';
import Breadcrumb from '../components/ui/Breadcrumb';

export default function DataPolicyPage() {
  return (
    <>
      <SEOHead
        title="Data Policy | Acenna Technology Solutions"
        description="Data Policy for Acenna Technology Solutions Pvt. Ltd. Learn how institutional and borrower data is governed, secured, retained and processed compliantly."
        canonical="/data-policy"
      />
      <section className="bg-white py-16 lg:py-20">
        <div className="section-container">
          <Breadcrumb items={[{ label: 'Data Policy' }]} />
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">Data Policy</h1>
            <div className="prose prose-gray max-w-none space-y-6 text-gray-600">
              <p>
                Acenna Technology Solutions Pvt. Ltd. (&ldquo;Acenna&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) follows strict data governance, confidentiality and security practices across all loan recovery, telecalling, field operations and analytics workflows.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">1. Scope &amp; Purpose of Data Processing</h2>
              <p>
                Portfolio and account records entrusted to us by partner banks, NBFCs and financial institutions are processed strictly for authorized debt recovery, borrower communication, skip tracing within lawful boundaries, settlement facilitation and institutional reporting.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">2. Confidentiality &amp; Access Control</h2>
              <p>
                Access to operational data is restricted on a need-to-know, role-based basis across our telecalling, field and analytics teams. All authorized users are bound by confidentiality obligations, audit logging and controlled system permissions.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">3. Data Security &amp; Retention</h2>
              <p>
                We maintain technical and organizational safeguards including encrypted transmission, access monitoring and secure storage controls. Account data is retained only for the duration authorized by institutional mandates and applicable regulatory requirements.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">4. Compliance &amp; Contact</h2>
              <p>
                For questions regarding data governance, security standards or institutional compliance, please contact us at{' '}
                <a href="mailto:info@acenna.in" className="text-[#386CFE] hover:underline">
                  info@acenna.in
                </a>{' '}
                or call{' '}
                <a href="tel:02222657214" className="text-[#386CFE] hover:underline">
                  022-22657214
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
