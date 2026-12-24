import SEOHead from '../components/seo/SEOHead';
import Breadcrumb from '../components/ui/Breadcrumb';

export default function PrivacyPolicyPage() {
  return (
    <>
      <SEOHead title="Privacy Policy | Acenna Technology Solutions" description="Privacy Policy for Acenna Technology Solutions. Learn how we collect, use and protect your information." canonical="/privacy-policy" />
      <section className="bg-white py-16 lg:py-20">
        <div className="section-container">
          <Breadcrumb items={[{ label: 'Privacy Policy' }]} />
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">Privacy Policy</h1>
            <div className="prose prose-gray max-w-none space-y-6 text-gray-600">
              <p>Acenna Technology Solutions ("we", "us", or "our") is committed to protecting the privacy and security of the information we collect. This Privacy Policy describes how we collect, use and safeguard information when you visit our website or interact with our services.</p>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">Information We Collect</h2>
              <p>We may collect information that you voluntarily provide to us when you fill out contact forms, request a demo, or communicate with us. This may include your name, email address, phone number, organization name and the content of your messages.</p>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">How We Use Your Information</h2>
              <p>We use the information we collect to respond to your inquiries, provide our services, improve our website and communicate with you about relevant topics. We do not sell or share your personal information with third parties for marketing purposes.</p>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">Data Security</h2>
              <p>We implement appropriate technical and organizational measures to protect the information we collect against unauthorized access, alteration, disclosure or destruction.</p>
              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">Contact Us</h2>
              <p>If you have questions about this Privacy Policy, please contact us at <a href="mailto:info@acenna.in" className="text-[#386CFE]">info@acenna.in</a>.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
