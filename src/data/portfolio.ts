/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT — the single source of truth.
 *
 *  Everything shown on the website is read from this file. To update the site,
 *  edit values here; no UI component needs to change.
 *
 *  Rules used while populating it:
 *   • Every fact below comes from the resume (Akhil_Yuvraj_Resume_ATS_Photo.docx).
 *   • Anything not in the resume is `null`. `null` fields are hidden in
 *     production and rendered as a dashed "ADD …" placeholder in development
 *     (`npm run dev`) so you can see what is still missing.
 *   • Nothing here is invented: no scores, outcomes, testimonials or awards.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type Maybe<T> = T | null;

export interface Metric {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  note?: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  category: "Financial Analysis" | "Marketing & Entrepreneurship" | "Operations";
  period: string;
  role: string;
  tagline: string;
  /** Tailwind gradient classes for the card cover (no stock imagery is used). */
  accent: string;
  metrics: Metric[];
  sections: {
    overview: Maybe<string>;
    problem: Maybe<string>;
    methodology: Maybe<string[]>;
    approach: Maybe<string[]>;
    analysis: Maybe<string[]>;
    solution: Maybe<string[]>;
    outcomes: Maybe<string[]>;
    learnings: Maybe<string[]>;
  };
  tools: string[];
  /** Optional non-numeric framework graphic shown when there is no data chart. */
  diagram?: "wacc";
  chart: Maybe<{
    title: string;
    caption: string;
    unit: string;
    data: { label: string; value: number }[];
  }>;
  links: { label: string; href: string }[];
}

export const site = {
  name: "Akhil Yuvraj",
  shortName: "AY",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  title: "Akhil Yuvraj — MBA Candidate, Finance & Marketing",
  description:
    "Portfolio of Akhil Yuvraj, MBA student at Lovely Professional University: financial modelling, equity research, marketing and a published paper on cost of capital.",
  locale: "en_IN",
};

const publicBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const profile = {
  fullName: "Akhil Yuvraj",
  photo: `${publicBasePath}/images/profile.jpg`,
  photoAlt: "Portrait of Akhil Yuvraj in a charcoal suit and black tie",
  mbaProgram: "MBA — Lovely Professional University",
  specialization: "Finance & Marketing",
  graduationYear: "2028 (expected)",
  headline: "Turning Business Insights Into Meaningful Impact.",
  /** Rotating titles — all supported by the resume. */
  titles: [
    "Finance & Marketing Candidate",
    "Equity Research Enthusiast",
    "Excel Financial Modeller",
    "Published Researcher",
    "Founder of Earth & Heaven",
  ],
  careerObjective:
    "Seeking a finance or marketing internship to apply analytical and customer-facing skills, learn from industry practice and contribute to business goals.",
  bio: [
    "I'm an MBA student at Lovely Professional University with a strong interest in financial markets, equity research and marketing.",
    "I've trained in financial statement analysis, Excel financial modelling, Power BI and Tableau through 25 completed courses, published a peer-reviewed paper on the cost of capital, and learned the realities of selling by founding my own scented-candle gift-set brand.",
  ],
  philosophy:
    "Evidence first. Every number should trace back to a source, and every recommendation back to a number. I verified each of my venture's UPI payments against the bank statement for exactly that reason.",
  interests: [
    "Financial markets",
    "Equity research",
    "Financial modelling",
    "Cost of capital",
    "Marketing & pricing",
    "Entrepreneurship",
    "Business dashboards",
  ],
  values: [
    { title: "Rigour", text: "Verified figures over impressive-sounding ones." },
    { title: "Curiosity", text: "25 courses completed across finance, analytics and AI." },
    { title: "Initiative", text: "Built and sold a product before being asked to." },
    { title: "Clarity", text: "Findings that can be presented and understood." },
  ],
  languages: ["Hindi", "English"],
};

export const contact = {
  email: "akhilyuvraj11aug@gmail.com",
  phone: "+91 8210272434",
  location: "Azamgarh, Uttar Pradesh, India",
  resume: `${publicBasePath}/Akhil-Yuvraj-Resume.pdf`,
  resumeDocx: `${publicBasePath}/Akhil-Yuvraj-Resume.docx`,
  formHeadline: "Let's Build Something Meaningful Together.",
};

export const socials = {
  linkedin: "https://www.linkedin.com/in/akhil-yuvraj-86002b430",
  // github: "",   // add if you want it shown
  // twitter: "",
};

/** Verified headline numbers (all from the resume). */
export const stats: Metric[] = [
  { label: "Courses completed", value: 25, suffix: "", note: "LinkedIn Learning (14) + EY (11)" },
  { label: "Peer-reviewed paper", value: 1, note: "IJSREM, Oct 2026" },
  { label: "Verified revenue", value: 8969, prefix: "₹", note: "Earth & Heaven, bank-statement checked" },
  { label: "Units sold", value: 31, note: "27 UPI payments" },
];

export interface EducationItem {
  level: string;
  degree: string;
  institution: string;
  period: string;
  score: Maybe<string>;
  specialization?: string;
  highlights?: string[];
  current?: boolean;
}

export const education: EducationItem[] = [
  {
    level: "Postgraduate",
    degree: "Master of Business Administration (MBA)",
    institution: "Lovely Professional University, Punjab, India",
    period: "2026 – Present (expected 2028)",
    score: null, // ADD: CGPA once available
    specialization: "Finance & Marketing",
    current: true,
    highlights: [
      "Published a peer-reviewed paper on cost of capital (IJSREM, Oct 2026)",
      "Earth & Heaven idea shortlisted for the next stage of the university Revenue Generation Model (RGM)",
      "Co-authored the industry visit report on Akal Industries, Phagwara",
    ],
  },
  {
    level: "Undergraduate",
    degree: "Bachelor of Arts (BA)",
    institution: "Shibli Inter College (Maharaja Suheldev University), Uttar Pradesh",
    period: "Graduated 2025",
    score: "67%",
  },
  {
    level: "Senior Secondary (XII)",
    degree: "Science — PCM, CBSE",
    institution: "Modern Academy, Gaya, Bihar",
    period: "2022",
    score: "65%",
  },
  {
    level: "Secondary (X)",
    degree: "CBSE",
    institution: "DAV Public School, Gaya, Bihar",
    period: "2020",
    score: "69%",
  },
];

/** Relevant coursework — drawn from the completed LinkedIn Learning programme. */
export const coursework: string[] = [
  "Understanding Capital Markets",
  "Financial Portfolio Management",
  "Financial Statements",
  "Forecasting Using Financial Statements",
  "Financial Ratios",
  "Three-Statement Operating Model",
  "Scenario Planning in Excel",
  "Power BI",
  "Interactive Tableau Dashboards",
];

export interface ExperienceItem {
  company: string;
  mark: string; // 2-3 letters shown in place of a logo
  role: string;
  type: string;
  duration: string;
  summary: string;
  responsibilities: string[];
  achievements: string[];
  impact: Maybe<string>;
  tools: string[];
  metrics?: Metric[];
}

export const experience: ExperienceItem[] = [
  {
    company: "Earth & Heaven",
    mark: "E&H",
    role: "Founder",
    type: "Student venture · Revenue Generation Model",
    duration: "Sep – Oct 2026",
    summary:
      "A gift set of three scented candles in jars with printed “Thank You” packaging, made for students, friends and families.",
    responsibilities: [
      "Packaging and product presentation",
      "Pricing across three price points",
      "Customer outreach and communication",
      "Maintaining sales records",
    ],
    achievements: [
      "Generated ₹8,969 in sales between 23 Sep and 14 Oct 2026 (31 units, 27 UPI payments)",
      "Verified every payment against the bank statement",
      "Idea shortlisted for the next stage of the university Revenue Generation Model (RGM), Oct 2026",
    ],
    impact: "₹8,969 verified revenue across 31 units.",
    tools: ["UPI payments", "Sales records", "Bank-statement reconciliation"],
    metrics: [
      { label: "Revenue", value: 8969, prefix: "₹" },
      { label: "Units", value: 31 },
      { label: "UPI payments", value: 27 },
    ],
  },
  {
    company: "Akal Industries",
    mark: "AI",
    role: "Industry Visit — Report & Presentation",
    type: "Academic · Phagwara, Punjab",
    duration: "2026",
    summary: "A plant visit to observe industrial operations, documented in a group report and presentation.",
    responsibilities: [
      "Observed industrial operations and the working environment on site",
      "Co-authored the group industry visit report",
      "Contributed to the group presentation",
    ],
    achievements: ["Delivered a written report and presentation as part of a team"],
    impact: null,
    tools: ["Report writing", "Presentation"],
  },
];

export interface SkillCategory {
  id: string;
  title: string;
  icon: "finance" | "analytics" | "marketing" | "ai" | "people";
  blurb: string;
  skills: { name: string; detail?: string }[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "finance",
    title: "Finance",
    icon: "finance",
    blurb: "Reading, forecasting and valuing businesses from their statements.",
    skills: [
      { name: "Financial Statement Analysis" },
      { name: "Ratio Analysis" },
      { name: "Financial Forecasting" },
      { name: "Cost of Capital Analysis", detail: "Peer-reviewed publication" },
      { name: "Capital Markets & Portfolio Management", detail: "Fundamentals" },
      { name: "Financial Reporting" },
    ],
  },
  {
    id: "analytics",
    title: "Analytics & Excel",
    icon: "analytics",
    blurb: "Turning spreadsheets into models and dashboards.",
    skills: [
      { name: "Excel for Finance", detail: "Financial functions, scenario analysis" },
      { name: "Three-Statement Model", detail: "Operating model in Excel" },
      { name: "Power BI" },
      { name: "Tableau", detail: "Interactive dashboards" },
    ],
  },
  {
    id: "marketing",
    title: "Marketing & Entrepreneurship",
    icon: "marketing",
    blurb: "Learned first-hand by taking a product to market.",
    skills: [
      { name: "Entrepreneurship" },
      { name: "Product Selling" },
      { name: "Pricing" },
      { name: "Packaging & Product Presentation" },
      { name: "Sales & Revenue Tracking" },
      { name: "Customer Communication" },
    ],
  },
  {
    id: "ai",
    title: "AI & Digital",
    icon: "ai",
    blurb: "EY eLearning programme on applied and responsible AI.",
    skills: [
      { name: "AI in Spreadsheets" },
      { name: "Prompt Engineering" },
      { name: "Responsible AI & Ethics" },
      { name: "Design Thinking & UX/UI Fundamentals" },
    ],
  },
  {
    id: "people",
    title: "Interpersonal",
    icon: "people",
    blurb: "Working with and presenting to others.",
    skills: [
      { name: "Teamwork" },
      { name: "Presentation" },
      { name: "Communication" },
      { name: "Languages", detail: "Hindi, English" },
    ],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "earth-and-heaven",
    title: "Earth & Heaven: Scented Candle Gift Sets",
    category: "Marketing & Entrepreneurship",
    period: "Sep – Oct 2026",
    role: "Founder — Revenue Generation Model",
    tagline: "Designed, priced and sold a gift-set brand; ₹8,969 of verified revenue in three weeks.",
    accent: "from-amber-500/30 via-rose-500/10 to-indigo-500/30",
    metrics: [
      { label: "Verified revenue", value: 8969, prefix: "₹" },
      { label: "Units sold", value: 31 },
      { label: "UPI payments", value: 27 },
      { label: "Days selling", value: 22, note: "23 Sep – 14 Oct" },
    ],
    sections: {
      overview:
        "Earth & Heaven is a gift set of three scented candles in jars with printed “Thank You” packaging, created and sold to students, friends and families as part of the university's Revenue Generation Model (RGM).",
      problem:
        "Within the RGM, the task was to turn an idea into a product that real customers would actually pay for, and to prove it with clean sales records.",
      methodology: null,
      approach: [
        "Packaged the candles as a ready-to-gift set with printed “Thank You” cards, positioning it for gifting.",
        "Priced at three points — ₹199, ₹299 and ₹598 for two sets — so buyers could choose a single set or a pair.",
        "Handled customer outreach directly and kept sales records throughout.",
      ],
      analysis: [
        "31 units sold through 27 UPI payments between 23 September and 14 October 2026.",
        "Each payment was verified against the bank statement, so the revenue figure is reconciled, not estimated.",
      ],
      solution: null,
      outcomes: [
        "₹8,969 in verified sales revenue.",
        "Idea shortlisted for the next stage of the university RGM (Oct 2026).",
      ],
      learnings: null,
    },
    tools: ["UPI payments", "Sales records", "Bank-statement reconciliation"],
    chart: {
      title: "Price points offered",
      caption: "Three price points were offered; the ₹598 option is for two sets.",
      unit: "₹",
      data: [
        { label: "Option 1", value: 199 },
        { label: "Option 2", value: 299 },
        { label: "Two sets", value: 598 },
      ],
    },
    links: [],
  },
  {
    slug: "cost-of-capital-tyre-manufacturer",
    title: "Estimating the Cost of Capital of a Listed Indian Tyre Manufacturer",
    category: "Financial Analysis",
    period: "Oct 2026",
    role: "Author — peer-reviewed publication",
    tagline: "Published in the International Journal of Scientific Research in Engineering and Management.",
    accent: "from-indigo-500/35 via-sky-500/10 to-amber-500/25",
    metrics: [
      { label: "Peer-reviewed paper", value: 1 },
      { label: "Journal volume", value: 10, prefix: "Vol. " },
      { label: "Issue", value: 10, prefix: "No. " },
    ],
    sections: {
      overview:
        "A peer-reviewed research paper estimating the cost of capital of a listed Indian tyre manufacturer, published in IJSREM, Vol. 10, Issue 10 (October 2026).",
      problem:
        "A firm's cost of capital is the hurdle rate every investment decision is measured against. The paper works through estimating it for a listed company in the Indian tyre industry.",
      methodology: null, // ADD: data sources, period studied, model(s) used
      approach: null,
      analysis: null, // ADD: the main figures from the paper
      solution: null,
      outcomes: ["Peer-reviewed and published: ISSN 2582-3930, DOI 10.55041/IJSREM67975."],
      learnings: null,
    },
    tools: ["Financial statement analysis", "Cost of capital analysis"],
    diagram: "wacc",
    chart: null,
    links: [
      { label: "Read the paper (DOI)", href: "https://doi.org/10.55041/IJSREM67975" },
      { label: "Publication certificate (PDF)", href: "/certificates/ijsrem-publication-certificate.pdf" },
    ],
  },
  {
    slug: "akal-industries-visit",
    title: "Industry Visit: Akal Industries, Phagwara",
    category: "Operations",
    period: "2026",
    role: "Co-author — group report & presentation",
    tagline: "On-site observation of industrial operations, written up and presented as a team.",
    accent: "from-emerald-500/25 via-slate-500/10 to-indigo-500/30",
    metrics: [],
    sections: {
      overview:
        "A visit to the Akal Industries plant in Phagwara, Punjab, to observe industrial operations and the working environment first-hand.",
      problem: null,
      methodology: ["On-site observation of operations and the working environment."],
      approach: ["Co-authored the group industry visit report.", "Contributed to the group presentation."],
      analysis: null,
      solution: null,
      outcomes: ["A written report and presentation delivered as part of a team."],
      learnings: null,
    },
    tools: ["Report writing", "Presentation"],
    chart: null,
    links: [],
  },
];

export interface Achievement {
  title: string;
  category: "Research" | "Entrepreneurship" | "Learning" | "Academic";
  date: string;
  summary: string;
  detail: string;
}

export const achievements: Achievement[] = [
  {
    title: "Peer-reviewed publication",
    category: "Research",
    date: "Oct 2026",
    summary: "Cost of capital of a listed Indian tyre manufacturer, in IJSREM.",
    detail:
      "Published in the International Journal of Scientific Research in Engineering and Management (Vol. 10, Issue 10). Peer-reviewed; ISSN 2582-3930; DOI 10.55041/IJSREM67975.",
  },
  {
    title: "Shortlisted: Revenue Generation Model",
    category: "Entrepreneurship",
    date: "Oct 2026",
    summary: "Earth & Heaven advanced to the next stage of the university RGM.",
    detail:
      "The scented-candle gift-set idea was shortlisted for the next stage of Lovely Professional University's Revenue Generation Model after generating ₹8,969 in verified sales.",
  },
  {
    title: "₹8,969 verified revenue",
    category: "Entrepreneurship",
    date: "23 Sep – 14 Oct 2026",
    summary: "31 units, 27 UPI payments, all matched to the bank statement.",
    detail:
      "Founded, priced, packaged and sold Earth & Heaven gift sets at ₹199, ₹299 and ₹598 (two sets), handling customer outreach and sales records end to end.",
  },
  {
    title: "25 professional courses completed",
    category: "Learning",
    date: "Sep – Dec 2026",
    summary: "14 LinkedIn Learning finance & analytics + 11 EY AI courses.",
    detail:
      "LinkedIn Learning: Finance, Accounting & Analytics (14 courses, Oct–Dec 2026) and Ernst & Young eLearning (11 courses, Sep–Nov 2026).",
  },
  {
    title: "Industry visit report",
    category: "Academic",
    date: "2026",
    summary: "Co-authored the group report on Akal Industries, Phagwara.",
    detail:
      "Visited the plant to observe industrial operations and the working environment, co-authored the group report and contributed to the presentation.",
  },
];

export interface Certification {
  name: string;
  issuer: string;
  issued: string;
  courseCount: number;
  credentialId: Maybe<string>;
  verifyUrl: Maybe<string>;
  courses: { group: string; items: { title: string; file: string }[] }[];
}

export const certifications: Certification[] = [
  {
    name: "Finance, Accounting & Analytics",
    issuer: "LinkedIn Learning",
    issued: "Oct – Dec 2026",
    courseCount: 14,
    credentialId: null, // ADD: certificate ID(s) if you want them displayed
    verifyUrl: "https://drive.google.com/drive/folders/1mDZcPDpNcf17WD9woaUVkK23gHdcritD?usp=sharing",
    courses: [
      {
        group: "Finance & Markets",
        items: [
          { title: "Understanding Capital Markets", file: "/certificates/linkedin/understanding-capital-markets.pdf" },
          { title: "Financial Portfolio Management Fundamentals", file: "/certificates/linkedin/financial-portfolio-management-fundamentals.pdf" },
          { title: "Equity, Foreign Exchange (FX), and Rate Futures", file: "/certificates/linkedin/equity-foreign-exchange-fx-and-rate-futures.pdf" },
          { title: "A Guide to Understanding Financial Statements", file: "/certificates/linkedin/a-guide-to-understanding-financial-statements.pdf" },
          { title: "Forecasting Using Financial Statements", file: "/certificates/linkedin/forecasting-using-financial-statements.pdf" },
          { title: "Financial Accounting Foundations", file: "/certificates/linkedin/financial-accounting-foundations.pdf" },
          { title: "Running a Profitable Business: Understanding Financial Ratios", file: "/certificates/linkedin/running-a-profitable-business-understanding-financial-ratios.pdf" },
          { title: "Measuring Business Performance", file: "/certificates/linkedin/measuring-business-performance.pdf" },
          { title: "Presenting Financial Information", file: "/certificates/linkedin/presenting-financial-information.pdf" },
        ],
      },
      {
        group: "Excel & Analytics",
        items: [
          { title: "Excel for Finance: Building a Three-Statement Operating Model", file: "/certificates/linkedin/excel-for-finance-building-a-three-statement-operating-model.pdf" },
          { title: "Excel: Financial Functions in Depth", file: "/certificates/linkedin/excel-financial-functions-in-depth.pdf" },
          { title: "Excel: Scenario Planning and Analysis", file: "/certificates/linkedin/excel-scenario-planning-and-analysis.pdf" },
          { title: "Microsoft Excel to Power BI (2025)", file: "/certificates/linkedin/microsoft-excel-to-power-bi-2025.pdf" },
          { title: "Creating Interactive Tableau Dashboards", file: "/certificates/linkedin/creating-interactive-tableau-dashboards.pdf" },
        ],
      },
    ],
  },
  {
    name: "eLearning Certificates",
    issuer: "Ernst & Young (EY)",
    issued: "Sep – Nov 2026",
    courseCount: 11,
    credentialId: null,
    verifyUrl: "https://drive.google.com/drive/folders/1qMZLFlKP_U4Yc2m3g77oUb9-i8k7ZsVz?usp=sharing",
    courses: [
      {
        group: "AI & Digital",
        items: [
          { title: "AI in Spreadsheets", file: "/certificates/ey/ai-in-spreadsheets.pdf" },
          { title: "AI for Productivity", file: "/certificates/ey/ai-for-productivity.pdf" },
          { title: "AI for Career Readiness", file: "/certificates/ey/ai-for-career-readiness.pdf" },
          { title: "Prompt Engineering for Study and Work", file: "/certificates/ey/prompt-engineering-for-study-and-work.pdf" },
          { title: "Agentic AI", file: "/certificates/ey/agentic-ai.pdf" },
          { title: "Responsible AI and Ethics", file: "/certificates/ey/responsible-ai-and-ethics.pdf" },
          { title: "AI Literacy Essentials", file: "/certificates/ey/ai-literacy-essentials.pdf" },
          { title: "AI Powered Cybersecurity", file: "/certificates/ey/ai-powered-cybersecurity.pdf" },
          { title: "AI in Creativity", file: "/certificates/ey/ai-in-creativity.pdf" },
          { title: "Design Thinking & UX/UI Fundamentals", file: "/certificates/ey/design-thinking-ux-ui-fundamentals.pdf" },
          { title: "Information & Media Literacy", file: "/certificates/ey/information-media-literacy.pdf" },
        ],
      },
    ],
  },
];

export interface Article {
  title: string;
  category: "Finance" | "Marketing" | "Strategy" | "Management" | "Entrepreneurship" | "Industry Trends";
  kind: string;
  date: string;
  readingTime: string;
  excerpt: string;
  href: string;
  featured?: boolean;
}

/** Add blog posts here. Category filters appear automatically once there are two or more categories. */
export const articles: Article[] = [
  {
    title: "Estimating the Cost of Capital of a Listed Indian Tyre Manufacturer",
    category: "Finance",
    kind: "Peer-reviewed paper",
    date: "Oct 2026",
    readingTime: "Journal article",
    excerpt:
      "Published in IJSREM, Vol. 10, Issue 10. A study of how a listed Indian tyre manufacturer's cost of capital can be estimated.",
    href: "https://doi.org/10.55041/IJSREM67975",
    featured: true,
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  relation: "Professor" | "Supervisor" | "Colleague" | "Teammate";
}

/**
 * Only add genuine recommendations. While this array is empty the whole
 * testimonials section is hidden.
 */
export const testimonials: Testimonial[] = [];

export const navItems = [
  { label: "Home", href: "#home", ids: ["home"] },
  { label: "About", href: "#about", ids: ["about", "education"] },
  { label: "Experience", href: "#experience", ids: ["experience"] },
  { label: "Projects", href: "#projects", ids: ["projects"] },
  { label: "Skills", href: "#skills", ids: ["skills"] },
  { label: "Achievements", href: "#achievements", ids: ["achievements", "certifications", "insights", "testimonials"] },
  { label: "Contact", href: "#contact", ids: ["contact"] },
];

export const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievements" },
  { label: "Certifications", href: "#certifications" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" },
];
