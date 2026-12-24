import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Calendar, ArrowLeft, Clock, User } from 'lucide-react';
import SEOHead from '../../components/seo/SEOHead';
import { BreadcrumbSchema, ArticleSchema } from '../../components/seo/StructuredData';
import Breadcrumb from '../../components/ui/Breadcrumb';
import { BLOG_POSTS } from '../../data/siteData';

const blogContent = {
  'what-is-loan-recovery': {
    sections: [
      { heading: 'Understanding Loan Recovery', paragraphs: ['Loan recovery refers to the structured process of collecting overdue loan amounts from borrowers who have missed scheduled repayments. When a borrower defaults on a credit card, personal loan, auto loan, or retail credit facility, the lending institution initiates collection workflows to restore the account to regularity or recover the principal balance.'] },
      { heading: 'Stages of Loan Recovery in India', paragraphs: ['Indian banks and NBFCs segment overdue accounts by Days Past Due (DPD): early delinquency (1–30 DPD), mid-stage arrears (31–90 DPD), Non-Performing Assets (90+ DPD), and written-off accounts. Each stage requires calibrated outreach ranging from SMS reminders and structured telecalling to field visits and negotiated settlements.'] },
      { heading: 'Role of Authorized Recovery Partners', paragraphs: ['Institutional recovery agencies such as Acenna Technology Solutions partner with banks and NBFCs to execute field recovery, telecalling, lawful skip tracing, and settlement negotiation with documented accountability and strict adherence to governance standards.'] },
    ],
    relatedServices: ['loan-recovery', 'field-recovery', 'telecalling'],
  },
  'how-does-loan-recovery-work-in-india': {
    sections: [
      { heading: 'The Indian Loan Collection Framework', paragraphs: ['Loan recovery in India operates within an institutional governance framework shaped by RBI Fair Practices Code guidelines. Lenders and authorized recovery agencies must respect permitted communication hours, maintain verified agent identification, and keep complete records of borrower interactions.'] },
      { heading: 'From Early Reminders to Written-Off Recovery', paragraphs: ['Early-bucket accounts respond well to structured telecalling and payment link reminders. Accounts beyond 60–90 DPD require coordinated field verification and capacity assessment, while deeply aged or written-off books rely on skip tracing and senior negotiator-led One-Time Settlement (OTS) resolutions.'] },
    ],
    relatedServices: ['loan-recovery', 'collection-management', 'digital-legal-services'],
  },
  'what-is-a-loan-recovery-agency': {
    sections: [
      { heading: 'Definition and Institutional Role', paragraphs: ['A loan recovery agency is a specialized organization engaged by banks, NBFCs, and financial institutions to manage overdue receivables and stressed portfolios. Rather than operating in isolation, modern agencies act as an extension of the lender\'s risk and collections function.'] },
      { heading: 'Core Capabilities of a Modern Agency', paragraphs: ['Leading institutional agencies combine analytical account scoring, omnichannel campaign orchestration, multilingual telecalling, Pan-India field teams, lawful skip tracing, and real-time audit dashboards so lenders retain full operational transparency.'] },
    ],
    relatedServices: ['debt-recovery', 'bank-loan-recovery', 'nbfc-recovery'],
  },
  'how-banks-manage-written-off-loans': {
    sections: [
      { heading: 'What a Write-Off Means for Banks', paragraphs: ['Writing off a loan is an accounting measure that removes a long-standing NPA from the bank\'s active balance sheet for provisioning and tax clarity. Crucially, a technical write-off does not extinguish the borrower\'s legal obligation to repay.'] },
      { heading: 'Unlocking Value from Written-Off Books', paragraphs: ['Written-off portfolios are frequently under-worked rather than unrecoverable. By pairing lawful skip tracing to refresh stale contact details with persistent telecalling, verified field visits, and lender-approved settlement frameworks, institutions can achieve meaningful cash realizations.'] },
    ],
    relatedServices: ['written-off-loan-recovery', 'skip-tracing', 'negotiation-settlement'],
  },
  'nbfc-loan-recovery-process': {
    sections: [
      { heading: 'Collection Priorities for NBFCs', paragraphs: ['Non-banking financial companies serve diverse retail, consumer durable, and unsecured personal loan segments across metro and tier-2/3 cities. High account velocity and smaller average ticket sizes make disciplined, analytics-led collection workflows essential for preserving net interest margins.'] },
      { heading: 'Scaling Collections Without Losing Control', paragraphs: ['Partnering with a technology-driven collection agency enables NBFCs to scale field and telecalling capacity across geographies while preserving uniform compliance, call recording, and GPS-verified visit logs.'] },
    ],
    relatedServices: ['nbfc-recovery', 'campaign-management', 'collection-management'],
  },
  'credit-card-debt-recovery': {
    sections: [
      { heading: 'Why Credit Card Books Require Specialized Workflows', paragraphs: ['Credit card portfolios are unsecured, revolving, and high-volume. Unlike asset-backed vehicle loans, recovery depends entirely on timely borrower contactability, segmentation, and persuasive resolution structuring.'] },
      { heading: 'Combining Analytics, Telecalling, and Field Visits', paragraphs: ['Segmenting cardholders by spend patterns, payment history, and responsiveness allows recovery teams to focus field visits on higher-propensity or higher-balance accounts while resolving early-stage balances rapidly over the phone.'] },
    ],
    relatedServices: ['credit-card-recovery', 'telecalling', 'campaign-management'],
  },
  'personal-loan-recovery-process': {
    sections: [
      { heading: 'Managing Unsecured Personal Loan Delinquency', paragraphs: ['Unsecured personal loans represent a major growth engine for Indian banks and NBFCs. When borrowers experience cash-flow stress, early intervention prevents accounts from rolling into 90+ DPD NPA classification.'] },
      { heading: 'End-to-End Resolution Cadence', paragraphs: ['An effective personal loan recovery workflow combines structured calling cadences, employer or residence verification when contact breaks down, and clear restructuring or settlement options approved by the lender.'] },
    ],
    relatedServices: ['personal-loan-recovery', 'field-recovery', 'skip-tracing'],
  },
  'role-of-skip-tracing-in-loan-recovery': {
    sections: [
      { heading: 'Solving the Unreachable Borrower Bottleneck', paragraphs: ['A large share of stalled recovery in aged and written-off portfolios stems from disconnected phone numbers and outdated residential addresses. Without accurate contact coordinates, even the best field or calling team cannot engage the borrower.'] },
      { heading: 'Lawful Skip Tracing Techniques', paragraphs: ['Professional skip tracing cross-references lawful digital intelligence, reference checks, and on-ground address verification to restore contactability—unlocking accounts that were previously considered unworkable.'] },
    ],
    relatedServices: ['skip-tracing', 'written-off-loan-recovery', 'field-recovery'],
  },
  'field-recovery-vs-telecalling': {
    sections: [
      { heading: 'Strengths of Structured Telecalling', paragraphs: ['Telecalling provides rapid, cost-effective reach across thousands of early- and mid-stage accounts, making it ideal for payment reminders, digital payment link distribution, and initial promise-to-pay tracking.'] },
      { heading: 'When Field Recovery Drives Resolution', paragraphs: ['On-ground field recovery becomes indispensable when borrowers stop answering calls, require physical document verification, or need face-to-face negotiation. The highest-performing collection engines synchronize both channels dynamically.'] },
    ],
    relatedServices: ['field-recovery', 'telecalling', 'collection-management'],
  },
  'how-data-analytics-improves-loan-collection': {
    sections: [
      { heading: 'Moving Beyond Static Dialing Lists', paragraphs: ['Traditional collection teams treated every delinquent account identically. Analytics-driven collection scores accounts on contactability, payment propensity, and optimal outreach timing before assigning agent bandwidth.'] },
      { heading: 'Measurable Gains in Realization', paragraphs: ['By matching channel intensity to account potential and monitoring campaign conversion in real time, banks and NBFCs achieve higher recovery efficiency and lower cost per rupee collected.'] },
    ],
    relatedServices: ['campaign-management', 'loan-recovery', 'collection-management'],
  },
  'how-to-select-a-loan-recovery-partner': {
    sections: [
      { heading: 'Key Evaluation Criteria for Institutional Lenders', paragraphs: ['Selecting an external recovery partner impacts both cash realization and institutional brand reputation. Banks and NBFCs should evaluate compliance governance, data security controls, Pan-India field coverage, call recording infrastructure, and reporting transparency.'] },
      { heading: 'Questions to Ask Before Onboarding', paragraphs: ['Verify how the partner audits field agent conduct, secures borrower PII, handles settlement approvals, and provides real-time MIS dashboards across buckets.'] },
    ],
    relatedServices: ['bank-loan-recovery', 'nbfc-recovery', 'loan-recovery'],
  },
  'understanding-stressed-loan-portfolios': {
    sections: [
      { heading: 'Classifying Stressed Assets & Delinquency Buckets', paragraphs: ['Stressed portfolios span Special Mention Accounts (SMA-0, SMA-1, SMA-2), Non-Performing Assets (sub-standard, doubtful, and loss assets), and technically written-off books.'] },
      { heading: 'Tailoring Strategy to Portfolio Vintage', paragraphs: ['Early SMA buckets focus on cure rates and habit reinforcement, while late-stage NPA and written-off portfolios require deep skip tracing, specialized negotiation, and disciplined field follow-through.'] },
    ],
    relatedServices: ['written-off-loan-recovery', 'debt-recovery', 'collection-management'],
  },
};

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  const content = blogContent[slug];

  if (!post || !content) {
    return (
      <div className="section-container py-20 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Article Not Found</h1>
        <Link to="/blog" className="text-[#386CFE] font-medium">Return to Blog</Link>
      </div>
    );
  }

  const metaTitle = `${post.title} | Acenna Technology Solutions`;
  const metaDesc = post.excerpt;

  return (
    <>
      <SEOHead title={metaTitle} description={metaDesc} canonical={`/blog/${slug}`} type="article" />
      <BreadcrumbSchema items={[{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blog' }, { name: post.title }]} />
      <ArticleSchema title={post.title} description={metaDesc} url={`/blog/${slug}`} datePublished={post.date} dateModified={post.updated} />

      <article className="bg-white py-16 lg:py-20">
        <div className="section-container">
          <Breadcrumb items={[{ label: 'Blog', path: '/blog' }, { label: post.title }]} />

          <div className="max-w-3xl mx-auto">
            <Link to="/blog" className="inline-flex items-center gap-1.5 text-[#102B78] text-sm font-medium mb-6 hover:gap-2.5 transition-all">
              <ArrowLeft className="w-4 h-4" /> Back to Blog
            </Link>

            <div className="inline-flex items-center bg-[#eff4ff] text-[#102B78] text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-4 ml-4">
              {post.category}
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">{post.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-gray-500 text-sm mb-8 pb-6 border-b border-gray-100">
              <span className="inline-flex items-center gap-1.5">
                <User className="w-4 h-4" />
                Acenna Editorial Team
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                Published: <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </span>
            </div>

            <div className="space-y-8">
              {content.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">{section.heading}</h2>
                  <div className="space-y-4">
                    {section.paragraphs.map((para, i) => (
                      <p key={i} className="text-gray-600 leading-relaxed text-base">{para}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            {/* Related Services */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Explore Related Recovery Services</h3>
              <div className="flex flex-wrap gap-2">
                {content.relatedServices.map((serviceSlug) => (
                  <Link
                    key={serviceSlug}
                    to={`/services/${serviceSlug}`}
                    className="text-sm bg-gray-100 text-gray-700 px-4 py-2 rounded-full hover:bg-[#386CFE] hover:text-white transition-colors capitalize"
                  >
                    {serviceSlug.replace(/-/g, ' ')}
                  </Link>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="mt-10 bg-gradient-to-br from-[#0b1f54] via-[#102B78] to-[#1748b8] rounded-2xl p-8 text-center">
              <h3 className="text-xl font-bold text-white mb-3">Looking for an institutional loan recovery partner?</h3>
              <p className="text-white/80 text-sm mb-5">Acenna provides structured, compliant recovery operations for banks and NBFCs across India.</p>
              <Link to="/contact" className="inline-flex items-center gap-2 bg-[#386CFE] text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-[#2558e8] transition-colors shadow-lg shadow-[#0b1f54]/25 border border-white/15">
                Contact Us <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
