export type PhaseColorTheme = "purple" | "teal" | "coral";

export interface ExternalResource {
  label: string;
  url: string;
  description: string;
}

export interface RoadmapPhase {
  id: number;
  title: string;
  timeline: string;
  trackTags: string[];
  colorTheme: PhaseColorTheme;
  focus: string;
  actionItems: string[];
  resources: ExternalResource[];
  milestones: string[];
  gatekeeperTask: string;
  skillsUnlocked: string[];
}

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: 1,
    title: "Pre-university orientation",
    timeline: "June – August (before BBA)",
    trackTags: ["Finance"],
    colorTheme: "purple",
    focus: "Market literacy, Excel foundations & professional baseline",
    actionItems: [
      'Polish LinkedIn — professional photo, headline ("Incoming BBA Candidate at Lazaridis/UTSC"), all leadership experience listed.',
      "Build a daily market reading habit.",
      "Master Excel fundamentals: VLOOKUP, XLOOKUP, INDEX/MATCH, IF statements.",
      "Read Rosenbaum & Pearl, Investment Banking — Chapters 1 & 2.",
    ],
    resources: [
      {
        label: "Morning Brew",
        url: "https://www.morningbrew.com",
        description: "Daily market briefing newsletter",
      },
      {
        label: "Bloomberg Markets",
        url: "https://www.bloomberg.com/markets",
        description: "Live financial news and data",
      },
      {
        label: "Rosenbaum & Pearl on Amazon",
        url: "https://www.amazon.ca/Investment-Banking-Valuation-Leveraged-Acquisitions/dp/1118656210",
        description: "Investment Banking textbook — buy or borrow",
      },
      {
        label: "LinkedIn profile tips",
        url: "https://www.linkedin.com/help/linkedin/answer/a554351",
        description: "Official LinkedIn profile optimization guide",
      },
      {
        label: "Excel XLOOKUP guide",
        url: "https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929",
        description: "Microsoft official XLOOKUP documentation",
      },
    ],
    milestones: [
      "Understand what an investment bank does and how deals are structured",
      "Navigate Excel raw data tables without a mouse",
    ],
    gatekeeperTask:
      "Write a 1-page summary of a recent major corporate acquisition — explain why the buyer bought the target company.",
    skillsUnlocked: [
      "Excel",
      "VLOOKUP / XLOOKUP",
      "Market reading",
      "Deal structure basics",
    ],
  },
  {
    id: 2,
    title: "Freshman launch & club grinding",
    timeline: "Semester 1 — September – December",
    trackTags: ["Finance", "Data"],
    colorTheme: "teal",
    focus: "GPA stabilization, elite club recruitment & SQL foundations",
    actionItems: [
      "Target 3.8+ GPA (85%+) — set a strict academic schedule from week one.",
      "Apply immediately to LSIF / LIBA at Laurier or UTSC finance groups.",
      "Learn SQL basics: SELECT, WHERE, JOIN, GROUP BY on real relational databases.",
      "Enter a first-year internal case competition — practice decks and team dynamics.",
    ],
    resources: [
      {
        label: "Laurier Student Investment Fund (LSIF)",
        url: "https://www.wlu.ca/programs/lazaridis-school-of-business-and-economics/undergraduate/co-curricular/student-investment-fund.html",
        description: "Official LSIF page — how to apply",
      },
      {
        label: "SQLZoo",
        url: "https://sqlzoo.net",
        description: "Free interactive SQL exercises in the browser",
      },
      {
        label: "Mode SQL Tutorial",
        url: "https://mode.com/sql-tutorial",
        description: "Structured SQL course used by data analysts",
      },
      {
        label: "Wall Street Oasis forums",
        url: "https://www.wallstreetoasis.com/forums/investment-banking",
        description: "Community Q&A for breaking into IB",
      },
      {
        label: "Accounting basics — Khan Academy",
        url: "https://www.khanacademy.org/economics-finance-domain/core-finance/accounting-and-financial-stateme",
        description: "Free intro accounting course",
      },
    ],
    milestones: [
      "Query a multi-table database using SELECT, WHERE, JOIN, and GROUP BY",
      "Join at least one reputable university finance club or student fund",
      "Achieve 3.8+ GPA through first semester",
    ],
    gatekeeperTask:
      "Secure an analyst-in-training role in at least one reputable university finance club or student fund before semester end.",
    skillsUnlocked: [
      "SQL basics",
      "Accounting 101",
      "Case presentations",
      "GPA management",
    ],
  },
  {
    id: 3,
    title: "Technical blueprint & data automation",
    timeline: "Semester 2 + Freshman summer — January – August",
    trackTags: ["Finance", "Data"],
    colorTheme: "purple",
    focus: "3-statement financial modeling + Python for financial data automation",
    actionItems: [
      "Complete Wall Street Prep, BIWS, or CFI financial modeling course.",
      "Unplug your mouse — force all Excel work through pure keyboard shortcuts.",
      "Learn Python: syntax, data structures (lists, dicts), loops, basic automation scripts.",
      "Master Pandas, NumPy, Matplotlib / Seaborn for data cleaning and visualization.",
      "Land a first summer internship: corporate finance, accounting, or wealth management.",
    ],
    resources: [
      {
        label: "Wall Street Prep",
        url: "https://www.wallstreetprep.com",
        description: "Industry-standard financial modeling courses",
      },
      {
        label: "Breaking Into Wall Street (BIWS)",
        url: "https://breakingintowallstreet.com",
        description: "Financial modeling + IB interview prep",
      },
      {
        label: "CFI — Corporate Finance Institute",
        url: "https://corporatefinanceinstitute.com",
        description: "Free + paid financial modeling certifications",
      },
      {
        label: "Python for Finance — Automate the Boring Stuff",
        url: "https://automatetheboringstuff.com",
        description: "Free Python book — practical automation focus",
      },
      {
        label: "Pandas documentation",
        url: "https://pandas.pydata.org/docs",
        description: "Official Pandas library reference",
      },
      {
        label: "yfinance (Yahoo Finance API)",
        url: "https://pypi.org/project/yfinance",
        description: "Python library to pull live stock price data",
      },
      {
        label: "Excel keyboard shortcuts — Microsoft",
        url: "https://support.microsoft.com/en-us/office/keyboard-shortcuts-in-excel-1798d9d5-842a-42b8-9c99-9b7213f0040f",
        description: "Full shortcut reference for financial modeling",
      },
    ],
    milestones: [
      "Build a linked 3-statement financial model (Income Statement, Balance Sheet, Cash Flow) using keyboard shortcuts only",
      "Write a Python script that cleans a messy CSV and generates statistical visualizations automatically",
      "Secure a first summer internship in a finance-adjacent role",
    ],
    gatekeeperTask:
      "Build a working DCF model for a public stock in Excel, then write a Python script that pulls historical stock price data using the yfinance API and charts actual price vs your model's target price.",
    skillsUnlocked: [
      "Python",
      "Pandas / NumPy",
      "Matplotlib / Seaborn",
      "3-statement model",
      "DCF valuation",
      "Excel shortcuts",
    ],
  },
  {
    id: 4,
    title: "Early recruiting pivot & advanced analytics",
    timeline: "Sophomore Year, Semester 1 — September – December",
    trackTags: ["Finance", "Data", "Networking"],
    colorTheme: "coral",
    focus: "Alumni outreach, IB technical interview prep & corporate data science",
    actionItems: [
      "Step up to senior or sector analyst role in your student investment fund.",
      'Study WSO Technical Interview Guide or "400 Investment Banking Interview Questions" — review daily.',
      "Apply data science to finance: EDA on large-scale corporate data sets (churn, subscriptions, regional sales).",
      "Build an outreach tracker in Excel or Notion; begin cold-emailing Bay Street and Wall Street alumni.",
    ],
    resources: [
      {
        label: "WSO IB Interview Guide",
        url: "https://www.wallstreetoasis.com/resources/interviews/investment-banking-interview-questions-and-answers",
        description: "Comprehensive IB technical question bank",
      },
      {
        label: "Mergers & Inquisitions — technicals",
        url: "https://mergersandinquisitions.com/investment-banking-interview-questions",
        description: "Free IB interview question walkthroughs",
      },
      {
        label: "Kaggle — free datasets",
        url: "https://www.kaggle.com/datasets",
        description: "Real corporate datasets for EDA practice",
      },
      {
        label: "Notion outreach tracker template",
        url: "https://www.notion.so/templates/networking-crm",
        description: "CRM-style networking tracker for coffee chats",
      },
      {
        label: "LinkedIn Alumni tool",
        url: "https://www.linkedin.com/alumni",
        description: "Find Laurier / UTSC alumni working on Bay Street",
      },
      {
        label: "Seaborn visualization gallery",
        url: "https://seaborn.pydata.org/examples/index.html",
        description: "EDA chart examples and code",
      },
    ],
    milestones: [
      "Answer intermediate accounting and valuation questions under time pressure without hesitation",
      "Complete an EDA on a real corporate dataset using Python and SQL",
      "Book 5+ alumni coffee chats using your outreach tracker",
    ],
    gatekeeperTask:
      "Draft a professional, 3-sentence cold outreach message that achieves a 30%+ reply rate from Laurier or UTSC alumni working on Bay Street or Wall Street.",
    skillsUnlocked: [
      "Exploratory data analysis",
      "Cold outreach",
      "IB accounting Q&A",
      "Comparable company analysis",
    ],
  },
  {
    id: 5,
    title: "Main recruiting window — the critical sprint",
    timeline: "Sophomore Year, Semester 2 + Co-op terms — January – June",
    trackTags: ["Finance", "Networking"],
    colorTheme: "coral",
    focus: "Official applications, Superday interview execution & co-op sequencing",
    actionItems: [
      'Accelerate coffee chats to 3–5 per week — always end with "Is there anyone else I should speak with?"',
      "Apply the moment portals open — Canadian Big 6 recruits during sophomore year, not junior year.",
      "Use co-op terms strategically: corporate FP&A → equity research → boutique advisory.",
      "Run mock interviews weekly with upper-years who have successfully broken into the industry.",
    ],
    resources: [
      {
        label: "RBC Capital Markets campus recruiting",
        url: "https://www.rbccm.com/en/expertise/campus-recruiting.page",
        description: "RBC's official junior analyst recruiting page",
      },
      {
        label: "TD Securities campus",
        url: "https://www.tdsecurities.com/ca/en/careers",
        description: "TD Securities analyst and associate programs",
      },
      {
        label: "BMO Capital Markets campus",
        url: "https://jobs.bmo.com/ca/en/capital-markets",
        description: "BMO junior analyst roles and deadlines",
      },
      {
        label: "Mergers & Inquisitions — superday guide",
        url: "https://mergersandinquisitions.com/investment-banking-superday",
        description: "What to expect and how to prepare",
      },
      {
        label: "Wall Street Oasis — LBO modeling primer",
        url: "https://www.wallstreetoasis.com/resources/skills/finance/lbo-model",
        description: "Intro to Leveraged Buyout concepts and IRR drivers",
      },
      {
        label: "Glassdoor — RBC / TD / BMO interview reviews",
        url: "https://www.glassdoor.ca/Interview/investment-banking-analyst-interview-questions-SRCH_KO0,26.htm",
        description: "Real candidate interview reports for Big 6 banks",
      },
    ],
    milestones: [
      "Pitch any stock or discuss a current macro event clearly and confidently in under 2 minutes",
      "Demonstrate basic LBO understanding: debt schedules, IRR, and entry/exit multiples",
      "Advance to a Superday (final round) at a Big 6 bank, boutique, or global firm",
    ],
    gatekeeperTask:
      "Secure a first-round interview and successfully advance to a Superday at a Canadian Big 6 bank, independent boutique, or global investment bank.",
    skillsUnlocked: [
      "LBO basics",
      "Superday execution",
      "Co-op sequencing",
      "Stock pitch",
      "Macro market literacy",
    ],
  },
  {
    id: 6,
    title: "PE positioning & portfolio analytics",
    timeline: "Junior summer internship → full-time graduation",
    trackTags: ["Finance", "Data", "Networking"],
    colorTheme: "teal",
    focus: "On-desk IB execution, LBO mastery & data-driven portfolio monitoring tools",
    actionItems: [
      "Convert your Junior Summer IB internship into a full-time offer — arrive early, check work twice, stay positive.",
      "Network internally with senior dealmakers at your bank throughout the internship.",
      "Master LBO modeling in Excel — full debt schedules, IRR analysis, returns sensitivity tables.",
      "Build SQL and Python dashboards tracking portfolio company KPIs, margins, and industry pricing trends.",
    ],
    resources: [
      {
        label: "BIWS LBO modeling course",
        url: "https://breakingintowallstreet.com/lbo-modeling-test",
        description: "Industry benchmark LBO modeling test + course",
      },
      {
        label: "Macabacus LBO template",
        url: "https://macabacus.com/lbo",
        description: "Free downloadable LBO model template in Excel",
      },
      {
        label: "CFA Institute — private equity primer",
        url: "https://www.cfainstitute.org/en/membership/professional-development/refresher-readings/private-equity-investments",
        description: "CFA reading on PE fund structure and returns",
      },
      {
        label: "Headhunters list — On The Buy Side",
        url: "https://www.onthebuyside.com/headhunters",
        description: "Directory of PE headhunters in North America",
      },
      {
        label: "Streamlit — Python dashboard framework",
        url: "https://streamlit.io",
        description: "Build and deploy portfolio KPI dashboards in Python",
      },
      {
        label: "Mode Analytics",
        url: "https://mode.com",
        description: "SQL + Python BI tool used inside PE portfolio teams",
      },
    ],
    milestones: [
      "Execute a pitch book, CIM, and valuation model under live transaction pressure",
      "Build a working LBO model with full debt schedule, IRR, and returns sensitivity table",
      "Deploy a Python or Streamlit dashboard tracking real operational KPIs for a mock portfolio company",
      "Establish relationships with 5–10 buy-side headhunters",
    ],
    gatekeeperTask:
      "Sign a full-time Investment Banking offer letter and build a core network of 5–10 buy-side headhunters in preparation for your Private Equity transition.",
    skillsUnlocked: [
      "LBO modeling",
      "Pitch books / CIMs",
      "Portfolio KPI dashboards",
      "SQL at scale",
      "PE headhunter network",
    ],
  },
];

export const COLOR_THEME_CLASSES: Record<
  PhaseColorTheme,
  {
    node: {
      outline: string;
      solid: string;
      inProgress: string;
      ring: string;
      text: string;
    };
    panel: { bg: string; border: string; accent: string; badge: string };
  }
> = {
  purple: {
    node: {
      outline:
        "border-purple-600 text-purple-600 dark:border-purple-200 dark:text-purple-200",
      solid: "bg-purple-600 text-white border-purple-600 dark:bg-purple-200 dark:text-purple-900 dark:border-purple-200",
      inProgress:
        "border-purple-600 bg-purple-50 text-purple-900 dark:border-purple-200 dark:bg-purple-900/50 dark:text-purple-50",
      ring: "ring-purple-200 dark:ring-purple-900",
      text: "text-purple-600 dark:text-purple-200",
    },
    panel: {
      bg: "bg-purple-50 dark:bg-zinc-950",
      border: "border-purple-200 dark:border-purple-600",
      accent: "text-purple-600 dark:text-purple-200",
      badge: "bg-purple-200/60 text-purple-900 dark:bg-purple-600/40 dark:text-purple-50",
    },
  },
  teal: {
    node: {
      outline:
        "border-teal-600 text-teal-600 dark:border-teal-200 dark:text-teal-200",
      solid: "bg-teal-600 text-white border-teal-600 dark:bg-teal-200 dark:text-teal-900 dark:border-teal-200",
      inProgress:
        "border-teal-600 bg-teal-50 text-teal-900 dark:border-teal-200 dark:bg-teal-900/50 dark:text-teal-50",
      ring: "ring-teal-200 dark:ring-teal-900",
      text: "text-teal-600 dark:text-teal-200",
    },
    panel: {
      bg: "bg-teal-50 dark:bg-zinc-950",
      border: "border-teal-200 dark:border-teal-600",
      accent: "text-teal-600 dark:text-teal-200",
      badge: "bg-teal-200/60 text-teal-900 dark:bg-teal-600/40 dark:text-teal-50",
    },
  },
  coral: {
    node: {
      outline:
        "border-coral-600 text-coral-600 dark:border-coral-200 dark:text-coral-200",
      solid: "bg-coral-600 text-white border-coral-600 dark:bg-coral-200 dark:text-coral-900 dark:border-coral-200",
      inProgress:
        "border-coral-600 bg-coral-50 text-coral-900 dark:border-coral-200 dark:bg-coral-900/50 dark:text-coral-50",
      ring: "ring-coral-200 dark:ring-coral-900",
      text: "text-coral-600 dark:text-coral-200",
    },
    panel: {
      bg: "bg-coral-50 dark:bg-zinc-950",
      border: "border-coral-200 dark:border-coral-600",
      accent: "text-coral-600 dark:text-coral-200",
      badge: "bg-coral-200/60 text-coral-900 dark:bg-coral-600/40 dark:text-coral-50",
    },
  },
};
