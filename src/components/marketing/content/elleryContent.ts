// =============================================================================
// Zobay Legal / Ellery Marketing Website Centralized Content
// =============================================================================
// All text, navigation labels, practice structures, partner rosters,
// fixed-fee schedules, case records, FAQ, testimonials, and asset paths.
// This decouples content from UI components, allowing content replacement
// without rewriting layouts or animation code.
// =============================================================================

export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export interface PracticeArea {
  id: string;
  slug: string;
  number: string;
  name: string;
  feeBadge: string;
  summary: string;
  leads: string;
  feeModel: string;
  image: string;
  headline?: string;
  whatWeHandle?: string[];
  whenClientsCallUs?: string[];
  representativeResults?: string[];
}

export interface PartnerProfile {
  id: string;
  name: string;
  focus: string;
  bio: string;
  directPhone: string;
  barYear: string;
  image: string;
}

export interface CaseOutcome {
  id: string;
  category: "disputes" | "transactions" | "investigations";
  tag: string;
  heading: string;
  body: string;
  forumTag: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  role: string;
  company: string;
  clientSince: string;
}

export interface DispatchInsight {
  id: string;
  tag: string;
  readTime: string;
  title: string;
  author: string;
  date: string;
  image: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FixedFeeRow {
  service: string;
  amount: string;
}

export const ELLERY_CONTENT = {
  brand: {
    name: "Zobay Legal",
    suffix: "LLP",
    phone: "(312) 555-0147",
    emergencyPhone: "(312) 555-0163",
    email: "intake@ellerykowal.com",
    address: {
      street: "224 S. LaSalle Street, 31st Floor",
      city: "Chicago, IL 60604",
      hours: "Monday to Friday, 8:00 a.m. to 6:30 p.m. Central",
      delhiBranch: "Barakhamba Road, Connaught Place, New Delhi 110001",
      mumbaiBranch: "Nariman Point, Marine Drive, Mumbai 400021",
    },
  },

  navigation: [
    { label: "Home", href: "/" },
    { label: "Platform", href: "/platform" },
    { label: "Solutions", href: "/solutions" },
    { label: "Pricing", href: "/pricing" },
    { label: "Resources", href: "/resources" },
    { label: "Company", href: "/company" },
  ] as NavItem[],

  hero: {
    watermark: "ZOBAY LEGAL",
    headlineLine1: "The legal workspace",
    headlineLine2: "built around your firm’s matters.",
    partnersLabel: "Firm portal ·\nBuilt for Indian law firms",
    verdictStats: "Manage cases, clients, hearings, documents, eCourts updates, and collaboration in one connected workspace.",
    lede: "Set up your firm in minutes. Invite your team when you’re ready. Everything around a matter stays connected, from the first client record to the next hearing.",
    primaryCta: "Start free",
    secondaryCta: "See the platform",
    statueImage: "/images/landing/hero/statue.webp",
    avatars: [
      "/images/landing/partners/avatar1.webp",
      "/images/landing/partners/avatar2.webp",
      "/images/landing/partners/avatar3.webp",
      "/images/landing/partners/avatar4.webp",
    ],
    chips: [
      { name: "Cases & matters", href: "/platform" },
      { name: "Clients & relationships", href: "/solutions" },
      { name: "Hearings & deadlines", href: "/platform" },
    ],
  },

  about: {
    kicker: "01 / One workspace",
    title: "Less switching. More legal work.",
    paragraphs: [
      "Everything around a matter stays connected, from the first client record to the next hearing.",
      "Zobay Legal brings the people, records, deadlines, and decisions around every matter into one clear view.",
      "Give your team a complete workspace while clients get a simple, secure view of the matters and updates that belong to them.",
    ],
    photos: [
      {
        src: "/images/landing/about/about_entrance.webp",
        alt: "Zobay Legal firm workspace",
      },
      {
        src: "/images/landing/about/about_reception.webp",
        alt: "Zobay Legal client portal",
      },
    ],
    stats: [
      { num: "24", label: "Active matters" },
      { num: "06", label: "Hearings this week" },
      { num: "03", label: "Critical deadlines" },
      { num: "100%", label: "Firm-scoped data" },
    ],
  },

  practices: [
    {
      id: "matters",
      slug: "matters",
      number: "01",
      name: "Matters & Cases",
      feeBadge: "Starter",
      headline: "Organize legal matters and cases in one connected truth.",
      summary: "Maintain complete case information, track case status and progress, and keep team assignments, milestones, and history together.",
      leads: "Matter Workspace · Case Timeline",
      feeModel: "Included in Starter",
      image: "/images/landing/practices/practice_trials.webp",
      whatWeHandle: [
        "Organize legal matters and cases",
        "Maintain case information and parties",
        "Track case status and progress",
        "Confidential and restricted matter access",
      ],
      whenClientsCallUs: [
        "Case records are scattered across physical diaries and folders",
        "Teams need a single timeline for every matter",
        "Partners want visibility into matter progress without status meetings",
      ],
      representativeResults: [
        "Complete matter history from intake to resolution",
        "Role-based access control for restricted matters",
      ],
    },
    {
      id: "clients",
      slug: "clients",
      number: "02",
      name: "Clients & Relationships",
      feeBadge: "Starter",
      headline: "Manage client information and connect clients with their matters.",
      summary: "Maintain client profiles and relationships, link every engagement to its client record, and provide secure Client Portal access.",
      leads: "Client Directory · Client Portal",
      feeModel: "Included in Starter",
      image: "/images/landing/practices/practice_corporate.webp",
      whatWeHandle: [
        "Manage client information",
        "Maintain client profiles and relationships",
        "Connect clients with their matters",
        "Simple, secure Client Portal view",
      ],
      whenClientsCallUs: [
        "Client details live in spreadsheets and separate email threads",
        "Clients ask for updates on hearings and shared documents",
        "Firms need to link multiple matters under one client",
      ],
      representativeResults: [
        "Unified client directory linked to active matters",
        "Dedicated Client Portal for transparent updates",
      ],
    },
    {
      id: "hearings",
      slug: "hearings",
      number: "03",
      name: "Hearings & Deadlines",
      feeBadge: "Starter",
      headline: "Stay organized with upcoming court dates and deadlines.",
      summary: "Manage court hearing schedules, track important dates and limitation windows, and keep advocates aligned on what is due next.",
      leads: "Judicial Calendar · Deadline Alerts",
      feeModel: "Included in Starter",
      image: "/images/landing/practices/practice_employment.webp",
      whatWeHandle: [
        "Manage court hearing schedules",
        "Track important dates and deadlines",
        "Stay organized with upcoming activities",
        "Advocate workload and schedule visibility",
      ],
      whenClientsCallUs: [
        "Handwritten hearing diaries miss critical court dates",
        "Associates need clarity on upcoming appearances",
        "Firms want to track statutory deadlines reliably",
      ],
      representativeResults: [
        "Centralized hearing calendar across all matters",
        "Clear visibility into critical deadlines",
      ],
    },
    {
      id: "documents",
      slug: "documents",
      number: "04",
      name: "Documents & Intelligence",
      feeBadge: "Professional",
      headline: "Organize legal documents with built-in intelligence.",
      summary: "Upload, search, OCR, translate, review, and report on case documents without leaving the matter workspace.",
      leads: "OCR · Legal Intelligence",
      feeModel: "Included in Professional",
      image: "/images/landing/practices/practice_ip.webp",
      whatWeHandle: [
        "Organize legal documents by matter",
        "Manage document-related workflows",
        "OCR text extraction and search",
        "Document translation, review, and reporting",
      ],
      whenClientsCallUs: [
        "Scanned court orders and pleadings are unsearchable",
        "Teams spend hours reviewing and translating lengthy filings",
        "Firms need matter-linked document repositories",
      ],
      representativeResults: [
        "Instant search across OCR-processed court orders",
        "Integrated document intelligence inside every matter",
      ],
    },
    {
      id: "ecourts",
      slug: "ecourts",
      number: "05",
      name: "eCourts & Research",
      feeBadge: "Professional",
      headline: "Access relevant court-related information directly.",
      summary: "Connect matters to eCourts updates, track CNR case status, and surface relevant court-related information in one place.",
      leads: "eCourts Sync · CNR Tracking",
      feeModel: "Included in Professional",
      image: "/images/landing/practices/practice_investigations.webp",
      whatWeHandle: [
        "eCourts integration and status sync",
        "CNR-linked case tracking",
        "Access to relevant court-related information",
        "Automated order and listing updates",
      ],
      whenClientsCallUs: [
        "Advocates manually check multiple court portals daily",
        "Order updates are delayed or missed",
        "Firms want eCourts updates synced to their matters",
      ],
      representativeResults: [
        "Live eCourts sync inside the matter timeline",
        "Reduced manual portal checking for advocates",
      ],
    },
    {
      id: "operations",
      slug: "operations",
      number: "06",
      name: "Firm Operations",
      feeBadge: "Firm-wide",
      headline: "Support organized, accountable law firm operations.",
      summary: "Run your practice with firm-scoped data, role-based permissions, restricted matters, audit history, and team collaboration.",
      leads: "Role Permissions · Audit Trail",
      feeModel: "Firm-wide Governance",
      image: "/images/landing/practices/practice_deals.webp",
      whatWeHandle: [
        "Role-based permissions and access control",
        "Firm-scoped data and restricted matters",
        "Audit history and activity tracking",
        "Internal team collaboration and communication",
      ],
      whenClientsCallUs: [
        "Growing firms need structured access for partners, associates, and interns",
        "Sensitive matters require restricted member access",
        "Administrators need clear audit trails",
      ],
      representativeResults: [
        "Granular role-based access across the firm",
        "Complete audit history for matter security",
      ],
    },
  ] as PracticeArea[],

  pricing: {
    kicker: "Firm portal · Wednesday, 20 Nov 2026",
    title: "The legal workspace built around your firm’s matters.",
    desc: "Manage cases, clients, hearings, documents, eCourts updates, and collaboration in one connected workspace for Indian law firms. Set up your firm in minutes. Invite your team when you’re ready.",
    schedulerTitle: "Firm portal · Wednesday, 20 Nov 2026",
    schedulerSubtitle: "Good morning, Priya — Overview · Cases · Clients · Calendar · Documents · Communication",
    slots: [
      { time: "Aarav v. State", partner: "Hearing · 30 Oct" },
      { time: "Corporate Compliance", partner: "Deadline · 04 Nov" },
      { time: "eCourts sync", partner: "Updated 4 min ago" },
    ],
    scheduleATitle: "Good morning, Priya",
    scheduleASubtitle: "Firm portal · Overview",
    fixedFees: [
      { service: "Active matters", amount: "24" },
      { service: "Hearings this week", amount: "06" },
      { service: "Critical deadlines", amount: "03" },
      { service: "Aarav v. State", amount: "Hearing · 30 Oct" },
      { service: "Corporate Compliance", amount: "Deadline · 04 Nov" },
      { service: "eCourts sync", amount: "Updated 4 min ago" },
    ] as FixedFeeRow[],
  },

  contractReview: {
    kicker: "Contract Discipline",
    title: "Drafted by people who try cases.",
    desc: "Most contract fights turn on a sentence nobody argued about at signing. Hover over the clauses to inspect the trial notes.",
    clauseHeader: "ARTICLE 12. LIABILITY — REVISION NOTE 4",
    notes: [
      {
        id: "note-1",
        author: "Owen Pryce",
        role: "Trial lawyer · Note 1",
        text: "“Related to” is read broadly. As drafted, this cap could also limit fraud and tort claims against the other side. Decide whether that is what you want.",
      },
      {
        id: "note-2",
        author: "Tomasz Kowal",
        role: "Deal lawyer · Note 2",
        text: "“Paid” versus “payable”. If the customer stops paying, the cap shrinks toward zero exactly when you need it.",
      },
      {
        id: "note-3",
        author: "Margaret Ellery",
        role: "Trial lawyer · Note 3",
        text: "Which date is “the claim”? Notice, demand and filing can be a year apart. Pin it specifically to the first written notice.",
      },
    ],
  },

  results: {
    kicker: "Verdicts & Outcomes",
    title: "Prepared for trial. That’s why most settle.",
    desc: "A few recent representative results, without the client names.",
    outcomes: [
      {
        id: "r1",
        category: "disputes",
        tag: "Commercial Arbitration",
        heading: "$58 Million Cross-Border Supply Award",
        body: "Obtained complete final award including legal fees for a precision manufacturer after a three-week hearing before an AAA commercial tribunal.",
        forumTag: "AAA Commercial Arbitration Tribunal",
      },
      {
        id: "r2",
        category: "disputes",
        tag: "Trade Secret Injunction",
        heading: "Emergency Injunction Granted in 36 Hours",
        body: "Defended proprietary formula and client databases with emergency TRO relief following unlawful departure of two senior division officers.",
        forumTag: "U.S. District Court, Northern District of Illinois",
      },
      {
        id: "r3",
        category: "transactions",
        tag: "M&A Deal Counsel",
        heading: "$112M Founder Company Sale to Strategic Buyer",
        body: "Represented second-generation industrial engineering founders in equity purchase transaction with zero post-closing indemnity escrow claims.",
        forumTag: "Private Equity Strategic Acquisition",
      },
      {
        id: "r4",
        category: "investigations",
        tag: "Regulatory Defense",
        heading: "Full Declination in SEC Subpoena Inquiry",
        body: "Conducted internal forensic investigation for regional banking group board, culminating in formal SEC letter declining enforcement action.",
        forumTag: "SEC Enforcement Division & Audit Committee",
      },
    ] as CaseOutcome[],
  },

  partners: {
    kicker: "Senior Counsel",
    title: "The partner you hire is the one you get.",
    desc: "No handoffs to unbilled associates. A partner leads every matter and remains your first point of contact.",
    roster: [
      {
        id: "p1",
        name: "Margaret Ellery",
        focus: "Managing Partner · Trials & Disputes",
        bio: "Former Assistant U.S. Attorney with 22 federal jury trials to verdict. Argues complex commercial litigation.",
        directPhone: "(312) 555-0148",
        barYear: "Bar 1999",
        image: "/images/landing/partners/partner_margaret.webp",
      },
      {
        id: "p2",
        name: "Tomasz Kowal",
        focus: "Partner · Corporate & M&A",
        bio: "Counsel to middle-market family enterprises and private equity buyers. Over $2.4B in completed transactions.",
        directPhone: "(312) 555-0149",
        barYear: "Bar 2003",
        image: "/images/landing/partners/partner_tomasz.webp",
      },
      {
        id: "p3",
        name: "Danielle Okafor",
        focus: "Partner · Employment & Executive",
        bio: "Specialist in restrictive covenants, trade secret defense, executive transitions and workplace investigations.",
        directPhone: "(312) 555-0150",
        barYear: "Bar 2008",
        image: "/images/landing/partners/partner_danielle.webp",
      },
    ] as PartnerProfile[],
  },

  testimonials: {
    kicker: "Client Perspectives",
    title: "What clients tell us.",
    desc: "Shared with permission. Names withheld at clients’ request.",
    quotes: [
      {
        id: "t1",
        quote: "“We sold the company our grandfather started. Tomasz made a private equity process feel like a family decision, and the price held to closing.”",
        role: "Chief Executive",
        company: "Third-generation food manufacturer",
        clientSince: "Client since 2019",
      },
      {
        id: "t2",
        quote: "“They read our supply contract the way the other side’s trial lawyer eventually did. The difference is they did it two years earlier.”",
        role: "General Counsel",
        company: "Regional freight carrier",
        clientSince: "Client since 2016",
      },
      {
        id: "t3",
        quote: "“Our sales director left on a Friday with the customer list. We had an emergency restraining order by Sunday afternoon.”",
        role: "President",
        company: "Chemicals distributor",
        clientSince: "Client since 2021",
      },
    ] as Testimonial[],
  },

  insights: {
    kicker: "Dispatches",
    title: "Notes from the floor.",
    desc: "Practical commentary authored by our partners on contracts, litigation tactics and compliance.",
    articles: [
      {
        id: "i1",
        tag: "Contracts",
        readTime: "4 min read",
        title: "Three words that decide most limitation-of-liability fights",
        author: "Owen Pryce",
        date: "Sep 18, 2026",
        image: "/images/landing/insights/insight_contracts.webp",
      },
      {
        id: "i2",
        tag: "Employment",
        readTime: "4 min read",
        title: "Non-competes after statutory shifts: what clauses still hold",
        author: "Danielle Okafor",
        date: "Aug 27, 2026",
        image: "/images/landing/insights/insight_employment.webp",
      },
      {
        id: "i3",
        tag: "Privacy & Tech",
        readTime: "4 min read",
        title: "Biometric privacy in 2026: a compliance checklist for employers",
        author: "Arjun Sethi",
        date: "Aug 4, 2026",
        image: "/images/landing/insights/insight_privacy.webp",
      },
    ] as DispatchInsight[],
  },

  faq: {
    kicker: "Frequently Asked",
    title: "Questions, answered.",
    desc: "Still unsure? Call (312) 555-0147 and a lawyer will talk it through.",
    items: [
      {
        id: "faq-1",
        question: "What does a first conversation cost?",
        answer: "Nothing. After the conflict check, the partner who would lead your matter spends up to 30 minutes with you on the phone or in person. If we can help, you get a written engagement letter with scope and a fee estimate before any billable work starts.",
      },
      {
        id: "faq-2",
        question: "Why do you need the other side’s name first?",
        answer: "Legal ethics rules forbid us from acting against a current client, or learning your confidential information if we can’t act for you. The check takes hours, not days, and protects you as much as us.",
      },
      {
        id: "faq-3",
        question: "How do you bill?",
        answer: "It depends on the work. Formations, standard agreements and most leases are fixed fees. Deals get a capped estimate. Litigation is hourly with a budget for each phase, and for strong plaintiff claims over $2 million we offer hybrid contingency arrangements.",
      },
      {
        id: "faq-4",
        question: "Will I deal with a partner or be passed to juniors?",
        answer: "A partner leads every matter and is your first call. Associates do the work that should cost less, under that partner’s supervision, and you will know who they are from the first week.",
      },
      {
        id: "faq-5",
        question: "Can you act quickly on an emergency restraining order?",
        answer: "Yes. Our after-hours line reaches a trial partner directly, and we have filed for temporary restraining orders in federal and state courts within 36 hours of the first call.",
      },
    ] as FaqItem[],
  },

  conflictCheck: {
    kicker: "03 / Built for trust",
    title: "Control is part of the product.",
    desc: "Firm-scoped data, role-based permissions, restricted matters, audit history, and secure document access.",
    timelineTitle: "Case access · Restricted matter · NY-2026-0042",
    steps: [
      {
        time: "Lead counsel",
        title: "Priya Sharma",
        desc: "Full access to case documents, hearings, communication, and audit history.",
      },
      {
        time: "Junior advocate",
        title: "Arjun Mehta",
        desc: "Permitted member with matter-scoped workspace and hearing access.",
      },
      {
        time: "Intern",
        title: "R. Kumar",
        desc: "Role-based permissions for assigned research and document review.",
      },
      {
        time: "Zobay Legal",
        title: "Bring the firm into focus.",
        desc: "Set up your firm in minutes. Invite your team when you’re ready.",
      },
    ],
  },
};
