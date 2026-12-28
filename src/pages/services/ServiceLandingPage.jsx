import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  Search,
  Handshake,
  BarChart3,
  Database,
  Shield,
  Layers,
  Target,
  CreditCard,
  FileText,
  Users,
  ShieldCheck,
  MessageSquare,
} from "lucide-react";
import SEOHead from "../../components/seo/SEOHead";
import {
  BreadcrumbSchema,
  ServiceSchema,
  FAQSchema,
} from "../../components/seo/StructuredData";
import Breadcrumb from "../../components/ui/Breadcrumb";
import { SERVICE_PAGES, LOCATIONS } from "../../data/siteData";

const iconMap = {
  MapPin,
  Phone,
  Search,
  Handshake,
  BarChart3,
  Database,
  Shield,
  Layers,
  Target,
  CreditCard,
  FileText,
  Users,
  MessageSquare,
};

const serviceContent = {
  "loan-recovery": {
    icon: "BarChart3",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
    imageAlt:
      "Corporate financial headquarters representing institutional loan recovery services in India",
    h1: "Professional loan recovery services for banks and NBFCs across India.",
    intro:
      "Acenna Technology Solutions provides comprehensive loan recovery services designed for institutional lenders. Our structured recovery operations combine field recovery, telecalling, skip tracing and negotiation to deliver measurable cash realizations on overdue and written-off loan portfolios.",
    sections: [
      {
        title: "Service Overview",
        content:
          "Loan recovery is the process of collecting overdue payments from borrowers who have defaulted on their repayment obligations. For banks and NBFCs, effective loan recovery is essential to managing portfolio health, reducing non-performing assets and maintaining financial stability. Acenna operates as an authorized recovery partner, bringing trained field teams, structured telecalling operations and data-driven strategies.",
      },
      {
        title: "Operational Process",
        content:
          "Our methodology begins with portfolio ingestion and analytical segmentation, followed by coordinated telecalling cadences, lawful skip tracing for non-contactable accounts, GPS-verified field visits, and senior negotiator-led settlement structuring within lender-approved mandates.",
      },
      {
        title: "Portfolio Types We Handle",
        content:
          "We recover across major retail lending categories — credit cards, personal loans, auto loans and other retail loan products. Our operations span early delinquency buckets through deeply aged and written-off portfolios.",
      },
    ],
    features: [
      "End-to-end loan recovery management",
      "Field recovery across major Indian cities",
      "Compliant telecalling operations",
      "Data-led skip tracing",
      "Experienced negotiation teams",
      "Real-time reporting and transparency",
      "Written-off portfolio recovery",
      "Pan-India operational capability",
    ],
    faqs: [
      {
        question: "What is a loan recovery agency?",
        answer:
          "A loan recovery agency is a professional organization that specializes in collecting overdue loan payments on behalf of banks and financial institutions using trained teams, structured processes and technology.",
      },
      {
        question: "How does Acenna recover loans?",
        answer:
          "Acenna uses a structured approach combining field recovery with trained agents, telecalling operations, lawful skip tracing, and experienced negotiation for settlements. All operations are data-driven, compliant and documented.",
      },
      {
        question: "What types of loans does Acenna recover?",
        answer:
          "Acenna recovers credit card dues, personal loans, auto loans and other retail loan products for banks and NBFCs across all delinquency stages including written-off portfolios.",
      },
      {
        question: "Does Acenna operate across India?",
        answer:
          "Yes, Acenna provides loan recovery services across major Indian cities including Mumbai, Delhi, Pune, Bengaluru, Hyderabad, Chennai, Kolkata, Ahmedabad and other commercial hubs.",
      },
    ],
  },
  "debt-recovery": {
    icon: "Shield",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80",
    imageAlt:
      "Institutional financial audit and debt recovery operations review",
    h1: "Professional debt recovery agency serving India's institutional lenders.",
    intro:
      "Acenna Technology Solutions is a professional debt recovery agency that helps banks and NBFCs recover overdue debts through disciplined, transparent and compliant collection operations.",
    sections: [
      {
        title: "Debt Recovery Services for Banks and NBFCs",
        content:
          "Institutional debt collection requires balancing recovery effectiveness with regulatory compliance and borrower dignity. Acenna brings together trained recovery professionals, technology-enabled operations and data-driven strategies across retail lending portfolios.",
      },
      {
        title: "Operational Process",
        content:
          "Our process begins with portfolio analysis and account segmentation, followed by multi-channel outreach through telecalling and field operations. Each account receives a tailored recovery strategy monitored via real-time operational dashboards.",
      },
    ],
    features: [
      "Professional debt recovery operations",
      "Regulatory compliance at every step",
      "Multi-channel recovery approach",
      "Trained and supervised recovery teams",
      "Real-time performance tracking",
      "Complete documentation and audit trails",
    ],
    faqs: [
      {
        question: "What is debt recovery?",
        answer:
          "Debt recovery is the process of collecting outstanding amounts from borrowers who have defaulted on their repayment obligations using structured, lawful outreach and settlement mechanisms.",
      },
      {
        question: "How does Acenna ensure compliant debt collection in India?",
        answer:
          "Every borrower interaction follows documented protocols, appropriate communication hours, recorded telecalling, and verified field logs aligned with institutional lender policies.",
      },
    ],
  },
  "bank-loan-recovery": {
    icon: "Database",
    image:
      "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=900&q=80",
    imageAlt:
      "Financial district skyscrapers representing public and private sector banks in India",
    h1: "Specialized loan recovery services for public and private sector banks.",
    intro:
      "Banks carry large retail loan portfolios that require structured, compliant recovery operations. Acenna provides specialized bank loan recovery services across credit cards, personal loans and retail lending products.",
    sections: [
      {
        title: "Recovery Services for Banking Institutions",
        content:
          "Banks operate under strict governance standards and large portfolio volumes. Acenna's recovery operations are built to meet institutional audit requirements while delivering measurable cash realizations.",
      },
      {
        title: "Operational Process Across Delinquency Buckets",
        content:
          "We service bank portfolios from early-stage overdue buckets where timely outreach prevents roll-forward, through mid-stage delinquencies, to deeply aged written-off books.",
      },
    ],
    features: [
      "Specialized bank portfolio recovery",
      "Strict governance & audit trails",
      "All retail lending products",
      "Written-off account recovery",
      "Institutional reporting standards",
      "Pan-India operations",
    ],
    faqs: [
      {
        question: "How does Acenna help banks recover loans?",
        answer:
          "Acenna provides end-to-end loan recovery services for banks including field recovery, telecalling, skip tracing and negotiation, meeting institutional compliance and reporting standards.",
      },
      {
        question: "What bank portfolios does Acenna handle?",
        answer:
          "We recover credit card dues, personal loans, auto loans and other retail lending products for public and private sector banks across India.",
      },
    ],
  },
  "nbfc-recovery": {
    icon: "Target",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
    imageAlt:
      "Analytics dashboard for NBFC loan collection and recovery monitoring",
    h1: "Dedicated recovery services for non-banking financial companies.",
    intro:
      "NBFCs require disciplined, results-driven collection operations that scale with fast-growing consumer and retail books. Acenna delivers structured field and telecalling operations tailored to NBFC portfolios.",
    sections: [
      {
        title: "NBFC Collection Capabilities",
        content:
          "Non-banking financial companies manage diverse borrower segments across consumer finance, unsecured personal loans and retail assets. Acenna's flexible operational model scales with NBFC portfolio volumes across urban and semi-urban markets.",
      },
      {
        title: "Data-Led Execution",
        content:
          "We pair account segmentation with multi-channel outreach and real-time performance dashboards, giving NBFC collection heads continuous visibility into resolution velocity.",
      },
    ],
    features: [
      "Dedicated NBFC recovery operations",
      "Consumer finance & unsecured books",
      "Scalable collection model",
      "Data-driven segmentation",
      "Technology-enabled tracking",
      "Compliance documentation",
    ],
    faqs: [
      {
        question: "Does Acenna specialize in NBFC recovery?",
        answer:
          "Yes, Acenna provides dedicated recovery services for NBFCs across consumer finance, unsecured lending and retail portfolios with full compliance documentation.",
      },
    ],
  },
  "credit-card-recovery": {
    icon: "CreditCard",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Credit card portfolio collection and digital payment resolution",
    h1: "Professional credit card debt recovery for banks and NBFCs.",
    intro:
      "Credit card recovery requires specialized high-volume workflows tailored to unsecured revolving credit. Acenna combines structured telecalling, field recovery and skip tracing to resolve overdue credit card accounts across delinquency buckets.",
    sections: [
      {
        title: "Credit Card Collection Expertise",
        content:
          "Unsecured credit card portfolios demand rapid borrower contactability and structured settlement options. Our specialized teams prioritize accounts using propensity signals and execute coordinated outreach.",
      },
      {
        title: "Operational Process",
        content:
          "From automated campaign segmentation and multi-lingual telecalling to address verification and structured settlement closure, every interaction is logged and auditable.",
      },
    ],
    features: [
      "Specialized credit card collection",
      "High-volume portfolio management",
      "Multi-channel recovery approach",
      "Data-driven account prioritization",
      "Written-off credit card recovery",
      "Compliant communication practices",
    ],
    faqs: [
      {
        question: "How does Acenna recover credit card debts?",
        answer:
          "We use structured telecalling, field recovery and lawful skip tracing to contact overdue credit card borrowers and negotiate resolutions within lender mandates.",
      },
    ],
  },
  "personal-loan-recovery": {
    icon: "FileText",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Personal loan portfolio analysis and recovery planning",
    h1: "Expert personal loan recovery services for financial institutions.",
    intro:
      "Personal loan recovery requires a structured approach combining persistent telecalling, disciplined field recovery and data-led skip tracing. Acenna recovers overdue personal loan accounts across all delinquency stages for banks and NBFCs.",
    sections: [
      {
        title: "Personal Loan Recovery Process",
        content:
          "Our process begins with borrower profiling and contactability scoring, followed by calibrated telecalling and verified field visits to resolve overdue installments or structure approved settlements.",
      },
    ],
    features: [
      "Structured personal loan collection",
      "Telecalling and field recovery",
      "Skip tracing for contactability",
      "Negotiation and settlement",
      "All delinquency stages",
      "Documented and compliant operations",
    ],
    faqs: [
      {
        question: "What is personal loan recovery?",
        answer:
          "Personal loan recovery involves collecting overdue payments from borrowers who have defaulted on personal loan EMIs through structured telecalling, field visits and lawful negotiation.",
      },
    ],
  },
  "written-off-loan-recovery": {
    icon: "BarChart3",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    imageAlt:
      "Financial analytics representing written-off loan portfolio recovery",
    h1: "Specialized recovery on written-off loan portfolios.",
    intro:
      "Written-off portfolios are rarely unrecoverable — they are under-worked. Acenna specializes in recovering cash from written-off accounts, achieving illustrative recovery rates of 20–50% through structured field recovery, persistent telecalling and data-led skip tracing.",
    sections: [
      {
        title: "The Written-Off Recovery Opportunity",
        content:
          "Banks and NBFCs write off loan accounts after extended non-performance, yet the borrower's repayment obligation remains. Dormant written-off books often retain meaningful recovery potential when worked systematically.",
      },
      {
        title: "Our Written-Off Recovery Engine",
        content:
          "Acenna combines skip tracing to restore borrower contactability, disciplined field visits, persistent telecalling cadences and senior negotiators structuring lender-approved settlements.",
      },
    ],
    features: [
      "20–50% illustrative recovery rates*",
      "Skip tracing for lost-contact accounts",
      "Persistent multi-channel engagement",
      "Settlement negotiation",
      "Full portfolio lifecycle coverage",
      "Real-time reporting and transparency",
    ],
    faqs: [
      {
        question: "Can written-off loans be recovered?",
        answer:
          "Yes. Writing off a loan is an accounting action; the borrower's obligation remains. Structured skip tracing, field recovery and negotiation can recover meaningful value from written-off portfolios.",
      },
      {
        question:
          "What recovery rates does Acenna achieve on written-off accounts?",
        answer:
          "Acenna achieves illustrative recovery rates of 20–50% on written-off portfolios. Actual outcomes vary by portfolio vintage, asset type and borrower profile.",
      },
    ],
  },
  "field-recovery": {
    icon: "MapPin",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
    imageAlt:
      "Urban commercial district representing Pan-India field recovery operations",
    h1: "Structured field recovery with accountability at every step.",
    intro:
      "Acenna supports banks and NBFCs through organised field recovery operations, with trained field representatives, professional borrower engagement, systematic follow-ups and documented visit outcomes.",
    sections: [
      {
        title: "How Field Recovery Works",
        steps: [
          {
            title: "Assignment & Allocation",
            description:
              "Assigned accounts are allocated to field representatives based on client instructions, location and operational requirements.",
          },
          {
            title: "Field Visit & Borrower Engagement",
            description:
              "Representatives conduct visits and communicate professionally with borrowers, following applicable guidelines and client instructions.",
          },
          {
            title: "Visit Updates & Documentation",
            description:
              "Visit outcomes, borrower responses and relevant follow-up requirements are recorded through the applicable reporting process.",
          },
          {
            title: "Follow-up & Reporting",
            description:
              "Further action is coordinated based on visit outcomes, client-defined escalation procedures and reporting requirements.",
          },
        ],
      },
    ],
    features: [
      "Trained Field Representatives",
      "Visit Tracking & Verification",
      "Documented Visit Outcomes",
      "Professional & Respectful Engagement",
      "Field Operations Across Service Locations",
      "Field Activity Monitoring",
      "Client-defined escalation and reporting",
    ],
    faqs: [
      {
        question: "What is field recovery?",
        answer:
          "Field recovery involves trained, authorized agents visiting borrowers at verified addresses to discuss overdue balances, arrange repayments or document resolution status.",
      },
    ],
  },
  telecalling: {
    icon: "Phone",
    image:
      "/images/services-image/telecalling.jpg",
    imageAlt: "Structured telecalling and borrower communication operations",
    h1: "Structured telecalling operations for loan recovery.",
    intro:
      "Acenna provides structured telecalling support for collection and recovery operations. Our calling teams engage borrowers through planned follow-ups, payment reminders and professional conversations, with a focus on customer communication, process adherence and documented outcomes",
    sections: [
      {
        title: "Professional Telecalling Operations",
        content: `Our telecalling teams follow structured calling plans based on portfolio requirements, account status and client-defined instructions. Borrower interactions focus on payment follow-ups, understanding customer concerns, recording responses and identifying appropriate next steps.

Calling activities are supported by defined communication standards, operational supervision and escalation procedures to maintain consistency and service quality.`,
      },
      {
        title: "How Telecalling Works",
        steps: [
          {
            title: "Account Allocation & Calling Strategy",
            description:
              "Allocated accounts are organised according to client instructions, portfolio requirements and applicable follow-up priorities.",
          },
          {
            title: "Borrower Communication",
            description:
              "Calling executives contact borrowers using approved communication practices to discuss outstanding dues, payment timelines and customer concerns.",
          },
          {
            title: "Disposition & Documentation",
            description:
              "Call outcomes, borrower responses, payment commitments and follow-up requirements are recorded in the applicable system.",
          },
          {
            title: "Follow-up & Closure",
            description:
              "Further calling activities, callbacks and relevant closures are managed according to client-defined processes.",
          },
        ],
      },
      {
        title: "Quality Assurance & Performance Monitoring",
        content:
          "We focus on maintaining consistent communication standards through call quality reviews, operational monitoring and continuous process improvement.",
        bullets: [
          "Call quality checks and feedback.",
          "Review of communication and process adherence.",
          "Identification and escalation of customer concerns.",
          "Root cause analysis of identified quality gaps.",
          "Refresher training and guidance for calling executives.",
        ],
      },
    ],
    compliance: {
      title: "Governance, Security & Lawful Conduct",
      content:
        "Telecalling activities are carried out in accordance with applicable regulatory requirements, client-approved communication practices and established operating procedures. Emphasis is placed on appropriate borrower contact, professional conduct, data confidentiality, call documentation and timely escalation of customer concerns.",
    },
    features: [
      "Planned Calling & Follow-up",
      "Call Documentation & Records",
      "Trained Calling Executives",
      "Professional & Compliant Communication",
      "Multilingual Borrower Engagement",
      "Calling Performance Monitoring",
    ],
    faqs: [
      {
        question: "How does telecalling support loan recovery?",
        answer:
          "Telecalling enables early, high-frequency outreach to remind borrowers, resolve payment friction and secure commitments to pay with full call recording and auditability.",
      },
    ],
  },
  "skip-tracing": {
    icon: "Search",
    image:
      "/images/services-image/Skip-Tracing.jpg",
    imageAlt: "Data intelligence and analytics supporting lawful skip tracing",
    h1: "Account tracing and contact verification to support recovery operations.",
    intro:
      "Acenna supports collection and recovery operations through structured account tracing, reference verification and contact detail validation, helping improve borrower reachability through permitted information sources and appropriate verification processes.",
    featuresTitle: "Key Capabilities",
    sections: [
      {
        title: "Skip Tracing Methodology",
        content: `Acenna follows a structured approach to support the verification of borrower contact information and address details.

The process may include reviewing available account information, cross-referencing permitted reference details, conducting appropriate verification checks and coordinating field-level validation where authorised.
Relevant findings are documented and shared through the applicable client reporting process to support further collection follow-ups.`,
      },
      {
        title: "How Skip Tracing Works",
        steps: [
          {
            title: "Account Review",
            description:
              "Review available account records and existing borrower contact information to identify gaps or inconsistencies.",
          },
          {
            title: "Reference Verification",
            description:
              "Cross-check available reference information through permitted sources and approved verification procedures.",
          },
          {
            title: "Address & Contact Validation",
            description:
              "Conduct appropriate contact or field-level verification checks where authorised and operationally feasible.",
          },
          {
            title: "Documentation & Reporting",
            description:
              "Record verification findings and share relevant updates with the client for further action.",
          },
        ],
      },
    ],
    compliance: {
      title: "Governance, Security & Lawful Conduct",
      content:
        "Account tracing and verification activities are undertaken using permitted information sources and in accordance with applicable regulatory requirements, client instructions and established procedures. Emphasis is placed on appropriate access to information, data confidentiality, responsible handling of borrower details and documented verification outcomes.",
    },
    features: [
      "Permitted Information Sources",
      "Reference & Contact Verification",
      "Field-level Address Verification",
      "Contact Detail Validation",
      "Cross-Referencing Available Information",
      "Data Confidentiality & Privacy Practices",
    ],
    faqs: [
      {
        question: "What is skip tracing in loan recovery?",
        answer:
          "Skip tracing is the lawful process of locating borrowers whose phone numbers or addresses have become unreachable, using reference checks, digital intelligence and field verification.",
      },
    ],
  },
  "negotiation-settlement": {
    icon: "Handshake",
    image:
      "/images/services-image/Negotiation-Settlement.jpg",
    imageAlt: "Senior negotiators structuring institutional loan settlements",
    h1: "Structured settlement facilitation within lender-approved guidelines.",
    intro:
      "Acenna supports banks and NBFCs in facilitating repayment and settlement discussions for overdue and written-off accounts. Our approach focuses on understanding borrower repayment capacity, coordinating settlement proposals and following lender-defined approval procedures.",
    sections: [
      {
        title: "Mandate-Driven Settlement Structuring",
        content: `Settlement discussions require an understanding of borrower circumstances, repayment capacity and the lending institution's approved settlement framework.

Acenna supports structured repayment and One-Time Settlement (OTS) discussions in accordance with client-defined policies and approval requirements. Settlement proposals are coordinated with the lender for review and approval wherever required.`,
      },
      {
        title: "Settlement Coordination & Closure Support",
        content:
          "Acenna coordinates settlement-related follow-ups, payment status updates and required documentation in accordance with lender instructions. The process includes tracking relevant approvals, monitoring agreed payment commitments and supporting closure-related coordination as per the client's procedures.",
      },
      {
        title: "How Settlement Coordination Works",
        steps: [
          {
            title: "Borrower Engagement",
            description:
              "Understand the borrower's repayment circumstances, concerns and willingness to resolve outstanding dues.",
          },
          {
            title: "Repayment & Settlement Discussion",
            description:
              "Discuss available repayment options and settlement possibilities within the lender's prescribed framework.",
          },
          {
            title: "Proposal & Approval Coordination",
            description:
              "Submit relevant proposals and coordinate with the lending institution for review and approval wherever required.",
          },
          {
            title: "Payment Follow-up & Documentation",
            description:
              "Monitor agreed payment commitments, coordinate payment status updates and support documentation and closure processes as instructed by the lender.",
          },
        ],
      },
    ],
    compliance: {
      title: "Governance, Security & Lawful Conduct",
      content:
        "Settlement discussions and related activities are conducted in accordance with applicable regulatory requirements, lender-approved policies and authorised settlement terms. Emphasis is placed on transparent borrower communication, appropriate approval procedures, accurate documentation, data confidentiality and timely escalation of customer concerns.",
    },
    features: [
      "Trained Settlement Executives",
      "Lender-Defined Settlement Guidelines",
      "One-Time Settlement (OTS) & Structured Repayment Proposals",
      "Repayment Capacity Assessment",
      "Settlement Documentation & Follow-up",
      "Structured Settlement Coordination",
    ],
    faqs: [
      {
        question: "How does Acenna handle loan settlements?",
        answer:
          "All settlements are structured strictly within pre-approved lender parameters and thresholds, with complete documentation of borrower offers, approvals and payment fulfillment.",
      },
    ],
  },
  "digital-legal-services": {
    icon: "Layers",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=80",
    imageAlt:
      "Digital legal documentation and compliance workflow for institutional recovery",
    h1: "Digital legal services for institutional debt recovery.",
    intro:
      "Acenna provides technology-enabled legal workflow services that streamline statutory notices, case tracking and compliance documentation for banks and NBFCs.",
    sections: [
      {
        title: "Technology-Enabled Legal Recovery",
        content:
          "Our digital legal platform tracks notice dispatch, delivery verification, arbitration or statutory milestones, and counsel coordination — giving institutional partners real-time legal workflow visibility.",
      },
    ],
    features: [
      "Digital notice generation",
      "Case management platform",
      "Compliance documentation",
      "Real-time status tracking",
      "Multi-jurisdiction coordination",
      "Complete audit trails",
    ],
    faqs: [
      {
        question: "What are digital legal services in debt recovery?",
        answer:
          "Digital legal services automate notice workflows, statutory documentation and case status tracking to support faster, error-free legal escalation for institutional lenders.",
      },
    ],
  },
  "campaign-management": {
    icon: "Target",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Multi-channel collection campaign management analytics",
    h1: "Strategic collection campaign management.",
    intro:
      "Acenna designs, executes and optimizes data-driven recovery campaigns that reach borrowers through the right channel at the right time.",
    sections: [
      {
        title: "Data-Driven Campaign Design",
        content:
          "Each campaign segments accounts by delinquency stage, propensity score and geography, coordinating telecalling, digital reminders and field visits for measurable improvement in contactability and realization.",
      },
    ],
    features: [
      "Portfolio-based campaign design",
      "Multi-channel execution",
      "Real-time monitoring",
      "Campaign optimization",
      "Performance analytics",
      "Automated workflow management",
    ],
    faqs: [
      {
        question: "What is campaign management in debt collection?",
        answer:
          "Campaign management involves segmenting delinquent books and orchestrating timed, multi-channel outreach workflows to maximize recovery efficiency.",
      },
    ],
  },
  "collection-management": {
    icon: "BarChart3",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Full-cycle loan collection management operations",
    h1: "Structured collection management across the delinquency lifecycle.",
    intro:
      "Acenna supports banks and NBFCs with coordinated collection and recovery operations across assigned stages of delinquency — from early-stage payment follow-ups to overdue account management and written-off portfolio recovery.",
    sections: [
      {
        title: "Full Lifecycle Coverage",
        content: `Collection requirements evolve as accounts move through different stages of delinquency. Acenna supports lending institutions through coordinated collection activities based on portfolio characteristics, account status and client-defined strategies.

Our operational support may include early-stage payment follow-ups, mid-stage telecalling, field recovery, account tracing and written-off portfolio recovery, depending on the assigned mandate.`,
      },
      {
        title: "Collection Lifecycle Support",
        steps: [
          {
            title: "Early-stage Delinquency",
            description:
              "Payment reminders, borrower communication and initial follow-ups.",
          },
          {
            title: "Mid-stage Delinquency",
            description:
              "Structured tele-calling, payment commitment follow-ups and customer concern handling.",
          },
          {
            title: "Late-stage Delinquency",
            description:
              "Field engagement, further account follow-ups and escalation coordination.",
          },
          {
            title: "Written-off Portfolio Recovery",
            description:
              "Account tracing, repayment discussions and settlement coordination within lender-approved guidelines.",
          },
        ],
      },
    ],
    compliance: {
      title: "Governance, Security & Lawful Conduct",
      content:
        "Collection and recovery activities are carried out in accordance with applicable regulatory requirements, client-defined instructions and established operating procedures. Emphasis is placed on professional borrower engagement, data confidentiality, documented operational activities, quality monitoring and timely escalation of customer concerns.",
    },
    features: [
      "Collection Lifecycle Management",
      "Early-stage Collection Follow-ups",
      "Mid-stage Delinquency Management",
      "Written-off Portfolio Recovery",
      "Operational Reporting & MIS",
      "Coordinated Operational Management",
    ],
    faqs: [
      {
        question: "What is full-cycle collection management?",
        answer:
          "Full-cycle collection management unifies early delinquency outreach, mid-stage collections, skip tracing, field recovery, and written-off recovery under a single accountable institutional partner.",
      },
    ],
  },
  "omnichannel-engagement": {
    icon: "MessageSquare",
    image:
      "/images/services-image/OMNICHANNEL-ENGAGEMENT.jpg",
    imageAlt:
      "Coordinated omnichannel borrower engagement across SMS, Voice, IVR and WhatsApp",
    h1: "Connected communication. Consistent borrower engagement.",
    intro:
      "Acenna coordinates borrower communication across SMS, Voice, IVR and WhatsApp, helping banks, NBFCs and FinTech companies manage structured customer engagement through client-approved communication strategies, templates and processes.",
    sections: [
      {
        title: "Structured Omnichannel Engagement",
        content: `Effective borrower communication requires more than using multiple channels. It requires a coordinated approach that considers communication objectives, portfolio requirements, customer preferences and client-defined processes.

Acenna supports coordinated engagement through SMS, Voice, IVR and WhatsApp, ensuring that communication activities follow approved templates, authorised contact practices and defined operational requirements.`,
      },
      {
        title: "How Omnichannel Engagement Works",
        steps: [
          {
            title: "Portfolio & Communication Planning",
            description:
              "Understand the assigned portfolio, communication objectives, client instructions and approved engagement requirements.",
          },
          {
            title: "Channel & Template Configuration",
            description:
              "Coordinate SMS, Voice, IVR and WhatsApp communication using client-approved templates, content and applicable platform requirements.",
          },
          {
            title: "Communication Execution",
            description:
              "Execute authorised communication activities according to approved schedules, contact rules and campaign instructions.",
          },
          {
            title: "Monitoring & Reporting",
            description:
              "Review available delivery information, responses and communication outcomes, and share operational reports with the client.",
          },
        ],
      },
      {
        title: "Quality Assurance & Communication Governance",
        content:
          "Acenna places emphasis on maintaining consistency and accuracy across borrower communication activities. Communication processes are managed in line with client-approved templates, operational instructions and applicable requirements.",
        bullets: [
          "Review and adherence to approved communication templates.",
          "Coordination of client approvals before communication execution.",
          "Monitoring of communication activities and available delivery reports.",
          "Review of communication-related complaints and escalations.",
          "Coordination of corrective actions and process improvements.",
          "Operational checks to support accurate and appropriate communication.",
        ],
      },
    ],
    compliance: {
      title: "Governance, Data Security & Responsible Communication",
      content:
        "Omnichannel communication activities are coordinated in accordance with applicable regulatory requirements, client-approved instructions and established operating procedures. Emphasis is placed on appropriate communication practices, template approvals, data confidentiality, access controls and timely escalation of customer concerns.",
    },
    features: [
      {
        title: "SMS Communication",
        description:
          "Structured SMS communication using client-approved templates for payment reminders, notifications and follow-ups.",
      },
      {
        title: "Voice Communication",
        description:
          "Voice-based communication to support borrower notifications and collection-related engagement.",
      },
      {
        title: "IVR Engagement",
        description:
          "Interactive Voice Response communication to deliver relevant information and enable structured customer responses.",
      },
      {
        title: "WhatsApp Communication",
        description:
          "Borrower engagement through approved WhatsApp Business communication templates and authorised workflows.",
      },
      {
        title: "Coordinated Communication",
        description:
          "Planning communication activities based on client instructions, account status and approved engagement schedules.",
      },
      {
        title: "Campaign Monitoring & Reporting",
        description:
          "Monitoring communication activities, reviewing available delivery and response information, and preparing operational reports.",
      },
    ],
    faqs: [
      {
        question: "Which channels are supported under Omnichannel Engagement?",
        answer:
          "Omnichannel Engagement coordinates borrower communication across SMS, Voice, IVR and WhatsApp using approved communication channels and client-authorised strategies.",
      },
    ],
  },
};

export default function ServiceLandingPage() {
  const { slug } = useParams();
  const meta = SERVICE_PAGES.find((s) => s.slug === slug);
  const content = serviceContent[slug];

  if (!meta || !content) {
    return (
      <div className="section-container py-20 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Service Not Found
        </h1>
        <Link to="/" className="text-[#386CFE] font-medium">
          Return to Home
        </Link>
      </div>
    );
  }

  const Icon = iconMap[content.icon] || BarChart3;

  return (
    <>
      <SEOHead
        title={meta.metaTitle}
        description={meta.metaDesc}
        canonical={`/services/${slug}`}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services/loan-recovery" },
          { name: meta.title },
        ]}
      />
      <ServiceSchema
        name={meta.title}
        description={meta.metaDesc}
        url={`/services/${slug}`}
      />
      {content.faqs && <FAQSchema faqs={content.faqs} />}

      <section className="bg-white py-16 lg:py-20">
        <div className="section-container">
          <Breadcrumb
            items={[
              { label: "Services", path: "/services/loan-recovery" },
              { label: meta.title },
            ]}
          />

          <div className="grid lg:grid-cols-12 gap-10 items-center mb-14">
            <div className="lg:col-span-7">
              <div className="w-14 h-14 rounded-2xl bg-[#eff4ff] flex items-center justify-center mb-6">
                <Icon className="w-7 h-7 text-[#102B78]" strokeWidth={1.75} />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                {content.h1}
              </h1>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                {content.intro}
              </p>
              <Link to="/contact" className="btn-primary">
                Discuss Your Portfolio <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/3] bg-slate-100">
                <img
                  src={content.image}
                  alt={content.imageAlt}
                  width="900"
                  height="675"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Service Benefits */}
          <div className="max-w-4xl mb-14">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {content.featuresTitle || "Key Capabilities & Benefits"}
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {content.features.map((f) =>
                typeof f === "string" ? (
                  <div
                    key={f}
                    className="flex items-start gap-3 bg-gray-50 rounded-xl p-4 border border-gray-100"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-[#102B78] shrink-0 mt-0.5"
                      strokeWidth={1.75}
                    />
                    <span className="text-gray-700 text-sm font-medium">
                      {f}
                    </span>
                  </div>
                ) : (
                  <div
                    key={f.title}
                    className="flex items-start gap-3 bg-gray-50 rounded-xl p-5 border border-gray-100"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-[#102B78] shrink-0 mt-0.5"
                      strokeWidth={1.75}
                    />
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900 mb-1">
                        {f.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {f.description}
                      </p>
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>

          {/* Content Sections */}
          <div className="max-w-4xl space-y-10 mb-14">
            {content.sections.map((section) => (
              <div key={section.title}>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {section.title}
                </h2>
                {section.content && (
                  <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                    {section.content}
                  </p>
                )}
                {section.bullets && (
                  <ul className="space-y-2.5 mt-4">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-gray-700 text-sm leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-5 h-5 text-[#102B78] shrink-0 mt-0.5"
                          strokeWidth={1.75}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.steps && (
                  <ol className="grid md:grid-cols-2 gap-4 mt-2">
                    {section.steps.map((step, index) => (
                      <li
                        key={step.title}
                        className="flex items-start gap-4 bg-gray-50 rounded-2xl p-5 border border-gray-100"
                      >
                        <span className="w-8 h-8 rounded-full bg-[#eff4ff] text-[#102B78] text-sm font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {index + 1}
                        </span>
                        <div>
                          <h3 className="text-base font-semibold text-gray-900 mb-1.5">
                            {step.title}
                          </h3>
                          <p className="text-gray-600 text-sm leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            ))}
          </div>

          {/* Compliance Block */}
          <div className="max-w-4xl mb-14 bg-[#eff4ff] border border-[#386CFE]/25 rounded-2xl p-6 flex items-start gap-4">
            <ShieldCheck className="w-6 h-6 text-[#102B78] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                {content.compliance?.title ||
                  "Governance, Security & Lawful Conduct"}
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                {content.compliance?.content ||
                  "All Acenna recovery operations adhere to lawful borrower contact hours, documented audit trails, encrypted portfolio data handling, and lender-defined compliance mandates."}
              </p>
            </div>
          </div>

          {/* FAQs */}
          {content.faqs && content.faqs.length > 0 && (
            <div className="max-w-4xl mb-14">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {content.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="bg-gray-50 rounded-2xl p-6 border border-gray-100"
                  >
                    <h3 className="text-base font-semibold text-gray-900 mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Internal Links */}
          <div className="max-w-4xl mb-3 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Related Services
              </h2>
              <div className="flex flex-wrap gap-2">
                {SERVICE_PAGES.filter((s) => s.slug !== slug)
                  .slice(0, 7)
                  .map((s) => (
                    <Link
                      key={s.slug}
                      to={`/services/${s.slug}`}
                      className="text-sm bg-gray-100 text-gray-700 px-4 py-2 rounded-full hover:bg-[#386CFE] hover:text-white transition-colors"
                    >
                      {s.title}
                    </Link>
                  ))}
              </div>
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Major Service Locations
              </h2>

              {/* <div className=" width-100 flex flex-wrap gap-2">
                {LOCATIONS.slice(0, 11).map((loc) => (
                  <Link key={loc.slug} to={`/locations/loan-recovery-agency-${loc.slug}`} className="text-sm bg-gray-100 text-gray-700 px-4 py-2 rounded-full hover:bg-[#386CFE] hover:text-white transition-colors">
                    {loc.city}
                  </Link>
                ))}
              </div> */}
            </div>
          </div>

          <div className="w-full overflow-hidden py-3 mb-5">
            <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
              {/* First Group */}
              <div className="flex shrink-0 items-center gap-3 px-6">
                {LOCATIONS.slice(0, 11).map((loc) => (
                  <Link
                    key={loc.slug}
                    to={`/locations/loan-recovery-agency-${loc.slug}`}
                    className="shrink-0 whitespace-nowrap rounded-full bg-gray-100 px-5 py-3 text-sm text-gray-700 transition-colors hover:bg-[#386CFE] hover:text-white"
                  >
                    {loc.city}
                  </Link>
                ))}
              </div>

              {/* Duplicate Group */}
              <div
                className="flex shrink-0 items-center gap-3 px-6"
                aria-hidden="true"
              >
                {LOCATIONS.slice(0, 11).map((loc) => (
                  <Link
                    key={`duplicate-${loc.slug}`}
                    to={`/locations/loan-recovery-agency-${loc.slug}`}
                    tabIndex={-1}
                    className="shrink-0 whitespace-nowrap rounded-full bg-gray-100 px-5 py-3 text-sm text-gray-700 transition-colors hover:bg-[#386CFE] hover:text-white"
                  >
                    {loc.city}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-br from-[#0b1f54] via-[#102B78] to-[#1748b8] rounded-3xl p-10 md:p-14 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Discuss your recovery requirements.
            </h2>
            <p className="text-white/80 max-w-xl mx-auto mb-6">
              Share your portfolio details and we'll outline a structured,
              compliant recovery approach.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#386CFE] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#2558e8] transition-colors shadow-lg shadow-[#0b1f54]/25 border border-white/15"
            >
              Talk to Us <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
