export const SITE_URL = 'https://acenna.in';
export const SITE_NAME = 'Acenna Technology Solutions';
export const SITE_DESCRIPTION = 'Acenna Technology Solutions provides professional loan recovery, debt collection, bank and NBFC recovery, telecalling, skip tracing and written-off portfolio recovery services across India.';

export const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  {
    label: 'Know Us',
    children: [
      { label: 'About Us', path: '/about', icon: 'Landmark', color: '#1760F5' },
      { label: 'Contact Us', path: '/contact', icon: 'Phone', color: '#1760F5' },
      { label: 'Book Demo', path: '/book-demo', icon: 'Calendar', color: '#1760F5' },
    ],
  },
  {
    label: 'Analytics Driven Collection',
    children: [
      { label: 'Data is core to overall collection', path: '/analytics-driven-collection/data-driven-collection', icon: 'Database', color: '#4F46E5' },
      { label: 'Digital Legal Services', path: '/analytics-driven-collection/digital-legal-services', icon: 'Layers', color: '#7C3AED' },
      { label: 'PAN India field presence with best-in-class tele calling', path: '/analytics-driven-collection/pan-india-field-presence', icon: 'MapPin', color: '#04ACFE' },
      { label: 'Campaign Management', path: '/analytics-driven-collection/campaign-management', icon: 'Triangle', color: '#1760F5' },
      { label: 'Enhancing customer contactability through Skip Trace', path: '/analytics-driven-collection/skip-trace', icon: 'Users', color: '#4F46E5' },
    ],
  },
  { label: 'Technology', path: '/technology' },
  { label: 'Team', path: '/team' },
  // { label: 'Panel Login', path: '/panel-login' },
  {
    label: 'Panel Login',
    path: 'https://www.acennacollect.in/auth/login',
    external: true
  },
];

export const SERVICES = [
  {
    title: 'Field Recovery',
    slug: 'field-recovery',
    description: 'Structured on-ground borrower engagement through trained field representatives, verified visits, respectful communication and documented outcomes.',
    icon: 'MapPin',
  },
  {
    title: 'Telecalling',
    slug: 'telecalling',
    description: 'Structured calling and follow-up to engage borrowers, communicate payment requirements, understand concerns and encourage timely resolution.',
    icon: 'Phone',
  },
  {
    title: 'Skip Tracing',
    slug: 'skip-tracing',
    description: 'Supporting account tracing and contact verification through permitted information sources and appropriate verification processes.',
    icon: 'Search',
  },
  {
    title: 'Negotiation & Settlement',
    slug: 'negotiation-settlement',
    description: `Facilitating repayment discussions and settlement proposals within the client's approved policies, authority and applicable guidelines.`,
    icon: 'Handshake',
  },
  {
    title: 'Full-Cycle Collection Management',
    slug: 'collection-management',
    description: 'Coordinating collection activities across assigned stages of delinquency, from early-stage follow-up to overdue and written-off account recovery.',
    icon: 'BarChart3',
  },
  {
    title: 'Omnichannel Engagement',
    slug: 'omnichannel-engagement',
    description: 'Coordinated borrower communication through SMS, Voice, IVR and WhatsApp, using approved communication channels and client-authorised strategies.',
    icon: 'MessageSquare',
  },
];

export const SERVICE_PAGES = [
  { slug: 'loan-recovery', title: 'Loan Recovery Services in India', metaTitle: 'Loan Recovery Services in India | Acenna Technology Solutions', metaDesc: 'Professional loan recovery services for banks and NBFCs across India. Acenna provides end-to-end loan recovery with field recovery, telecalling, skip tracing and negotiation.' },
  { slug: 'debt-recovery', title: 'Debt Recovery Agency in India', metaTitle: 'Debt Recovery Agency in India | Acenna Technology Solutions', metaDesc: 'Acenna Technology Solutions is a professional debt recovery agency serving banks and NBFCs across India with disciplined, transparent collection operations.' },
  { slug: 'bank-loan-recovery', title: 'Bank Loan Recovery Services', metaTitle: 'Bank Loan Recovery Services | Acenna Technology Solutions', metaDesc: 'Specialized bank loan recovery services for public and private sector banks. Acenna recovers retail loans, credit cards and personal loans across all delinquency buckets.' },
  { slug: 'nbfc-recovery', title: 'NBFC Loan Recovery Services', metaTitle: 'NBFC Recovery Agency in India | Acenna Technology Solutions', metaDesc: 'Dedicated NBFC loan recovery and debt collection services. Acenna helps non-banking financial companies recover consumer finance and retail portfolios across India.' },
  { slug: 'credit-card-recovery', title: 'Credit Card Recovery Services', metaTitle: 'Credit Card Recovery Agency in India | Acenna Technology Solutions', metaDesc: 'Professional credit card debt recovery services for banks and NBFCs. Acenna specializes in credit card collection with telecalling, field recovery and skip tracing.' },
  { slug: 'personal-loan-recovery', title: 'Personal Loan Recovery Services', metaTitle: 'Personal Loan Recovery Agency | Acenna Technology Solutions', metaDesc: 'Expert personal loan recovery services for financial institutions. Acenna recovers personal loan overdue accounts with structured field and telecalling operations.' },
  { slug: 'written-off-loan-recovery', title: 'Written-Off Loan Recovery', metaTitle: 'Written-Off Loan Recovery Services | Acenna Technology Solutions', metaDesc: 'Specialized written-off loan and account recovery services. Acenna achieves 20-50% illustrative recovery rates on written-off portfolios for banks and NBFCs across India.' },
  { slug: 'field-recovery', title: 'Field Recovery Services', metaTitle: 'Field Recovery Services in India | Acenna Technology Solutions', metaDesc: 'Professional field recovery services with trained recovery specialists. Verified borrower visits, respectful engagement and documented outcomes across India.' },
  { slug: 'telecalling', title: 'Telecalling Recovery Services', metaTitle: 'Telecalling Recovery Services | Acenna Technology Solutions', metaDesc: 'Structured telecalling recovery services for loan and debt collection. Compliant calling operations that reach borrowers early and arrange payments.' },
  { slug: 'skip-tracing', title: 'Skip Tracing Services', metaTitle: 'Skip Tracing Services in India | Acenna Technology Solutions', metaDesc: 'Professional skip tracing services for locating untraceable borrowers. Lawful digital intelligence, reference checks and field-level address verification.' },
  { slug: 'negotiation-settlement', title: 'Negotiation & Settlement Services', metaTitle: 'Loan Negotiation & Settlement Services | Acenna Technology Solutions', metaDesc: 'Senior negotiators structuring compliant loan settlements and time-bound resolutions for banks and NBFCs within approved lender mandates.' },
  { slug: 'digital-legal-services', title: 'Digital Legal Services', metaTitle: 'Digital Legal Services for Debt Recovery | Acenna Technology Solutions', metaDesc: 'Digital legal services for loan recovery and debt collection. Technology-enabled legal processes for banks and NBFCs across India.' },
  { slug: 'campaign-management', title: 'Campaign Management Services', metaTitle: 'Collection Campaign Management | Acenna Technology Solutions', metaDesc: 'Strategic collection campaign management services for banks and NBFCs. Data-driven campaign design, execution and monitoring for loan recovery.' },
  { slug: 'collection-management', title: 'Full-Cycle Collection Management', metaTitle: 'Collection Management Services | Acenna Technology Solutions', metaDesc: 'End-to-end collection management services from early delinquency to written-off recovery. One accountable partner for the entire collection lifecycle.' },
  { slug: 'omnichannel-engagement', title: 'Omnichannel Engagement Services', metaTitle: 'Omnichannel Engagement Services | Acenna Technology Solutions', metaDesc: 'Coordinated borrower communication through SMS, Voice, IVR and WhatsApp using approved communication channels and client-authorised strategies.' },
];

export const LOCATIONS = [
  { slug: 'mumbai', city: 'Mumbai', state: 'Maharashtra', hubType: 'Western Financial Hub', localFocus: 'public and private sector bank headquarters, NBFC lending desks, credit card books, and high-density urban retail portfolios across South Mumbai, BKC, Western and Central Suburbs, Thane, and Navi Mumbai.', description: 'Mumbai, India\'s financial capital, is home to major banks, NBFCs and institutional lenders. Acenna provides comprehensive loan recovery and debt collection services across Mumbai and the Mumbai Metropolitan Region.' },
  { slug: 'delhi', city: 'Delhi', state: 'Delhi NCR', hubType: 'Northern Institutional Hub', localFocus: 'large-scale retail personal loan, credit card, and consumer finance books across New Delhi, Gurugram, Noida, Faridabad, and Ghaziabad.', description: 'Delhi NCR, one of India\'s largest economic regions, houses numerous banks and institutional lenders. Acenna delivers professional loan recovery and debt collection services across Delhi and the NCR region.' },
  { slug: 'pune', city: 'Pune', state: 'Maharashtra', hubType: 'Western Commercial & Auto Hub', localFocus: 'salaried personal loan segments, auto and two-wheeler finance portfolios, and urban credit card accounts across Pune and Pimpri-Chinchwad.', description: 'Pune, a major commercial and technology hub in Maharashtra, has a significant presence of banks and NBFCs. Acenna provides disciplined loan recovery and collection services across Pune and surrounding industrial corridors.' },
  { slug: 'bengaluru', city: 'Bengaluru', state: 'Karnataka', hubType: 'Southern FinTech & Banking Hub', localFocus: 'digital lending, fintech NBFC portfolios, unsecured personal loans, and credit card accounts across Bengaluru Urban and surrounding districts.', description: 'Bengaluru, India\'s technology capital, hosts numerous banks, NBFCs and digital lenders. Acenna delivers structured loan recovery and debt collection services across Bengaluru.' },
  { slug: 'hyderabad', city: 'Hyderabad', state: 'Telangana', hubType: 'South-Central Growth Hub', localFocus: 'retail credit cards, consumer durable finance, and salaried personal loan portfolios across Hyderabad, Secunderabad, and Cyberabad.', description: 'Hyderabad, a major commercial center in South India, has a rapidly expanding financial services sector. Acenna provides professional loan recovery services across Hyderabad and Telangana.' },
  { slug: 'chennai', city: 'Chennai', state: 'Tamil Nadu', hubType: 'Southern Banking & Auto Finance Hub', localFocus: 'auto loan collections, commercial retail books, credit cards, and bank-originated personal loans across Chennai and surrounding corridors.', description: 'Chennai, a long-standing banking and automotive finance center in South India, is home to major banks and NBFCs. Acenna delivers comprehensive loan recovery and debt collection services across Chennai and Tamil Nadu.' },
  { slug: 'kolkata', city: 'Kolkata', state: 'West Bengal', hubType: 'Eastern Commercial Hub', localFocus: 'public sector bank retail books, credit card delinquency buckets, and regional NBFC consumer portfolios across Kolkata and Howrah.', description: 'Kolkata, the primary commercial hub in Eastern India, has a significant banking presence. Acenna provides structured loan recovery and collection services across Kolkata and West Bengal.' },
  { slug: 'ahmedabad', city: 'Ahmedabad', state: 'Gujarat', hubType: 'Gujarat Industrial & Credit Hub', localFocus: 'SME-linked retail accounts, auto loans, consumer finance, and private bank portfolios across Ahmedabad, Gandhinagar, and nearby industrial belts.', description: 'Ahmedabad, Gujarat\'s largest commercial city, has a strong base of banks and NBFCs. Acenna delivers professional debt recovery and collection services across Ahmedabad and Gujarat.' },
  { slug: 'jaipur', city: 'Jaipur', state: 'Rajasthan', hubType: 'North-Western Regional Hub', localFocus: 'consumer finance, two-wheeler and retail auto portfolios, and regional bank personal loan recovery across Jaipur and Rajasthan.', description: 'Jaipur, the capital of Rajasthan, has an expanding retail lending market. Acenna provides disciplined loan recovery services for banks and NBFCs operating across Jaipur and Rajasthan.' },
  { slug: 'lucknow', city: 'Lucknow', state: 'Uttar Pradesh', hubType: 'Northern State Capital Hub', localFocus: 'retail bank loans, consumer finance accounts, and early-to-late bucket collections across Lucknow and central Uttar Pradesh.', description: 'Lucknow, the capital of Uttar Pradesh, serves as a major administrative and banking center. Acenna provides professional loan recovery and debt collection services across Lucknow and Uttar Pradesh.' },
  { slug: 'indore', city: 'Indore', state: 'Madhya Pradesh', hubType: 'Central India Commercial Hub', localFocus: 'retail lending, NBFC consumer portfolios, and vehicle finance recovery across Indore and the Malwa region.', description: 'Indore, Madhya Pradesh\'s commercial capital, is a key hub for regional retail lending. Acenna provides structured loan recovery and collection services across Indore and central India.' },
  { slug: 'nagpur', city: 'Nagpur', state: 'Maharashtra', hubType: 'Vidarbha & Central Hub', localFocus: 'regional bank retail loans, personal loans, and consumer finance collections across Nagpur and the Vidarbha corridor.', description: 'Nagpur serves as a central logistics and banking hub for Vidarbha and central India. Acenna delivers professional loan recovery services across Nagpur and surrounding districts.' },
];

export const BLOG_POSTS = [
  { slug: 'what-is-loan-recovery', title: 'What Is Loan Recovery?', excerpt: 'Loan recovery refers to the process of collecting overdue loan amounts from borrowers who have defaulted on their repayment obligations. Learn about the methods, regulations and best practices in loan recovery in India.', date: '2026-06-15', updated: '2026-10-01', category: 'Fundamentals', readTime: '5 min read' },
  { slug: 'how-does-loan-recovery-work-in-india', title: 'How Does Loan Recovery Work in India?', excerpt: 'Understanding the loan recovery process in India — from early delinquency management to written-off account recovery, including regulatory frameworks and compliant practices.', date: '2026-06-10', updated: '2026-10-01', category: 'Process & Compliance', readTime: '6 min read' },
  { slug: 'what-is-a-loan-recovery-agency', title: 'What Is a Loan Recovery Agency?', excerpt: 'A loan recovery agency is a professional organization that helps banks and financial institutions recover overdue loans. Learn about how recovery agencies operate and what to look for in a partner.', date: '2026-06-05', updated: '2026-09-20', category: 'Industry Guide', readTime: '5 min read' },
  { slug: 'how-banks-manage-written-off-loans', title: 'How Banks Manage Written-Off Loans', excerpt: 'Banks write off loans that are unlikely to be recovered, but the borrower\'s obligation remains. Learn how banks manage written-off portfolios and work with recovery partners.', date: '2026-05-28', updated: '2026-09-15', category: 'Banking Strategy', readTime: '6 min read' },
  { slug: 'nbfc-loan-recovery-process', title: 'NBFC Loan Recovery Process', excerpt: 'Non-banking financial companies face unique challenges in loan recovery. Understanding the NBFC collection process, regulatory requirements and effective recovery strategies.', date: '2026-05-20', updated: '2026-09-10', category: 'NBFC Operations', readTime: '5 min read' },
  { slug: 'credit-card-debt-recovery', title: 'Credit Card Debt Recovery', excerpt: 'Credit card debt recovery involves specialized approaches due to the unsecured nature of credit card lending. Learn about the methods used by recovery agencies for credit card collections.', date: '2026-05-15', updated: '2026-09-05', category: 'Asset Classes', readTime: '5 min read' },
  { slug: 'personal-loan-recovery-process', title: 'Personal Loan Recovery Process', excerpt: 'Personal loan recovery requires a structured approach combining telecalling, field recovery and skip tracing. Understanding the end-to-end personal loan collection process.', date: '2026-05-10', updated: '2026-09-01', category: 'Asset Classes', readTime: '5 min read' },
  { slug: 'role-of-skip-tracing-in-loan-recovery', title: 'Role of Skip Tracing in Loan Recovery', excerpt: 'Skip tracing is the process of locating borrowers who have become untraceable. Learn how skip tracing techniques improve contactability and recovery outcomes.', date: '2026-05-05', updated: '2026-08-25', category: 'Intelligence', readTime: '5 min read' },
  { slug: 'field-recovery-vs-telecalling', title: 'Field Recovery vs Telecalling', excerpt: 'Comparing two primary loan recovery channels — field recovery and telecalling. Understanding when each approach is most effective and how they complement each other.', date: '2026-04-28', updated: '2026-08-20', category: 'Operations', readTime: '6 min read' },
  { slug: 'how-data-analytics-improves-loan-collection', title: 'How Data Analytics Improves Loan Collection', excerpt: 'Data analytics transforms loan collection by enabling better borrower segmentation, optimized campaign strategies and predictive recovery models.', date: '2026-04-20', updated: '2026-08-15', category: 'Analytics', readTime: '5 min read' },
  { slug: 'how-to-select-a-loan-recovery-partner', title: 'How to Select a Loan Recovery Partner', excerpt: 'Choosing the right loan recovery partner is critical for banks and NBFCs. Key factors to evaluate including compliance, technology, field presence and recovery track record.', date: '2026-04-15', updated: '2026-08-10', category: 'Procurement', readTime: '6 min read' },
  { slug: 'understanding-stressed-loan-portfolios', title: 'Understanding Stressed Loan Portfolios', excerpt: 'Stressed loan portfolios represent a significant challenge for Indian lenders. Understanding portfolio classification, NPA categories and recovery potential.', date: '2026-04-10', updated: '2026-08-05', category: 'Portfolio Management', readTime: '5 min read' },
];
