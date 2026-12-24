import SEOHead from '../components/seo/SEOHead';
import Breadcrumb from '../components/ui/Breadcrumb';

export default function GrievanceRedressalPage() {
  return (
    <>
      <SEOHead
        title="Grievance Redressal Mechanism | Acenna Technology Solutions"
        description="Grievance Redressal Mechanism for Acenna Technology Solutions Pvt. Ltd. Submit escalations or feedback regarding recovery communications and operations."
        canonical="/grievance-redressal-mechanism"
      />
      <section className="bg-white py-16 lg:py-20">
        <div className="section-container">
          <Breadcrumb items={[{ label: 'Grievance Redressal Mechanism' }]} />
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">Grievance Redressal Mechanism</h1>
            <div className="prose prose-gray max-w-none space-y-6 text-gray-600">
              <p>
                Acenna Technology Solutions Pvt. Ltd. is committed to respectful, transparent and compliant borrower engagement across every telecalling and field interaction. If you have a concern, complaint or escalation regarding any communication or recovery activity, our grievance redressal desk is available to assist you promptly.
              </p>

              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">How to Register a Grievance</h2>
              <p>
                Please share your full name, contact number, reference or loan account details, and a brief summary of your concern through any of the channels below:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Email:</strong>{' '}
                  <a href="mailto:info@acenna.in" className="text-[#386CFE] hover:underline">
                    info@acenna.in
                  </a>
                </li>
                <li>
                  <strong>Phone:</strong>{' '}
                  <a href="tel:02222657214" className="text-[#386CFE] hover:underline">
                    022-22657214
                  </a>{' '}
                  (9:00 AM – 7:00 PM, Mon – Sat)
                </li>
                <li>
                  <strong>WhatsApp Support:</strong>{' '}
                  <a
                    href="https://wa.me/919867891329"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#386CFE] hover:underline"
                  >
                    +91 9867891329
                  </a>
                </li>
                <li>
                  <strong>Operational Office:</strong> 2nd Floor, Krishna Business Park, Opp. Digha Railway Station, Airoli, Navi Mumbai 400708
                </li>
                <li>
                  <strong>Registered Office:</strong> 2A, Lentin Chambers, Fort, Mumbai 400001
                </li>
              </ul>

              <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">Resolution Timeline</h2>
              <p>
                Every grievance logged with us is acknowledged and reviewed by our compliance and operations oversight team. We investigate recorded interactions, field visit logs and account history to ensure fair, timely resolution in accordance with lender guidelines.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
