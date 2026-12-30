import { externalLinks, withCreativeSite } from "./site";
import type { NavLink, SocialIconName } from "./site";
import { withBase } from "../utils/paths";

export type HomeLink = {
  label: string;
  href: string;
  description: string;
};

export type HomeField = {
  label: string;
  name: string;
  slot: string;
  type?: "text" | "email";
  required?: boolean;
  autocomplete?: string;
  full?: boolean;
};

export type HomeHeroRole = {
  label: string;
  href: string;
};

export type HomeHero = {
  headlineTop: string;
  headlineFrame: string[];
  roles: HomeHeroRole[];
  videoSrc: string;
};

export type HomeLatestItem = {
  label: string;
  title: string;
  summary: string;
  href: string;
  cta: string;
  secondary?: { href: string; cta: string };
};

export type HomeContact = {
  title: string;
  portraitSrc: string;
  videoSrc: string;
  submitLabel: string;
};

export type BioPage = {
  title: string;
  portraitSrc: string;
  visiblePortraitSrc: string;
  sections: BioSection[];
  exploreLinks: NavLink[];
};

export type BioSection = {
  title: string;
  paragraphs: string[];
};

export type ResumeCredential = {
  title: string;
  subtitle: string;
  dates?: string;
  summary: string;
};

export type ResumeRole = {
  organization: string;
  role: string;
  dates: string;
  summary: string;
};

export type ResumeProjectCard = {
  title: string;
  description: string;
  href: string;
  cta: string;
};

export type CertificationEntry = {
  title: string;
  provider: string;
  summary: string;
  track: string;
  href?: string;
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type PortfolioHubSection = {
  id: string;
  label: string;
  intro: string;
  summaryLabel?: string;
};

export type PortfolioHubTag = {
  id: string;
  label: string;
};

export type PortfolioHubMenuItem = {
  id: string;
  label: string;
  href?: string;
  external?: boolean;
};

export type PortfolioHubEntry = {
  id: string;
  sectionId: string;
  year: string;
  eyebrow: string;
  title: string;
  abstract: string;
  tags: string[];
  href?: string;
  ctaLabel?: string;
  links?: { label: string; href: string }[];
};

export type ProfileButton = {
  label: string;
  icon: SocialIconName;
  href: string;
};

export type ProfileGroup = {
  title: string;
  buttons: ProfileButton[];
};

export type ProfilesPage = {
  title: string;
  lead: string;
  videoSrc: string;
  headshot: { src: string; alt: string; width: number; height: number };
  groups: ProfileGroup[];
};

export const homePage = {
  hero: {
    headlineTop: "Mark Jayson",
    headlineFrame: ["Martinez", "Farol"],
    roles: [
      { label: "Economist", href: withBase("/portfolio#research") },
      { label: "Research Analyst", href: withBase("/portfolio#projects") },
      { label: "Creative", href: withCreativeSite("/") },
    ],
    videoSrc: withBase("/media/canva-home-hero.mp4"),
  } satisfies HomeHero,
  latestItems: [
    {
      label: "New",
      title: "Macro by Mark",
      summary:
        "My free platform for learning macroeconomics. Start with a question, build the concept, then test it in working models like IS–LM and AD–AS and in browser simulators. Plus adds Marco, a study assistant.",
      href: externalLinks.macroByMark,
      cta: "Visit macrobymark.com",
    },
    {
      label: "Out Now",
      title: "Isla: Marco’s Resort Tycoon",
      summary:
        "My 3D island tycoon game. Start with one juice stand, set your prices, hire a crew, and grow the island into a resort. On the App Store for iPhone and iPad, and on Roblox as Isla: Island Tycoon.",
      href: externalLinks.islaAppStore,
      cta: "App Store",
      ...(externalLinks.islaRoblox ? { secondary: { href: externalLinks.islaRoblox, cta: "Roblox" } } : {}),
    },
    {
      label: "Under Review",
      title: "Cost of Attendance Headroom and Institutional Grant Substitution",
      summary:
        "With Djeto Assane, now under review at Contemporary Economic Policy. We presented it at WEAI's 101st Annual Conference in Denver in June 2026.",
      href: withBase("/portfolio#publications"),
      cta: "View publications",
    },
  ] satisfies HomeLatestItem[] as HomeLatestItem[],
  crawlLinks: [
    {
      label: "About",
      href: withBase("/bio"),
      description: "My background, how I work, and what I want to do next.",
    },
    {
      label: "Resume/CV",
      href: withBase("/resume"),
      description: "Education, experience, certifications, and skills.",
    },
    {
      label: "Portfolio",
      href: withBase("/portfolio"),
      description: "Research papers, data projects, and publications.",
    },
    {
      label: "Profiles",
      href: withBase("/profiles"),
      description: "LinkedIn, GitHub, Google Scholar, ORCID, and ResearchGate.",
    },
  ] satisfies HomeLink[],
  contact: {
    title: "Get in Touch",
    portraitSrc: withBase("/images/home-contact-portrait.webp"),
    videoSrc: withBase("/media/canva-home-contact.mp4"),
    submitLabel: "Submit",
  } satisfies HomeContact,
  contactFields: [
    { label: "First Name*", name: "first_name", slot: "first-name", required: true, autocomplete: "given-name" },
    { label: "Last Name*", name: "last_name", slot: "last-name", required: true, autocomplete: "family-name" },
    { label: "Email*", name: "email", slot: "email", type: "email", required: true, autocomplete: "email" },
    { label: "Subject", name: "subject", slot: "subject", autocomplete: "off" },
    { label: "Message*", name: "message", slot: "message", required: true, full: true },
  ] satisfies HomeField[],
} as const;

export const bioPage = {
  title: "Mark Jayson Martinez Farol",
  portraitSrc: withBase("/images/bio/mark-jayson-bio-portrait.jpeg"),
  visiblePortraitSrc: withBase("/images/mark-jayson-farol-portrait.webp"),
  sections: [
    {
      title: "Economist by training",
      paragraphs: [
        "My name is Mark Jayson Farol. I'm an economist who uses large-scale administrative data to study higher-education finance: how colleges respond to financial-aid policy, and what that means for what students pay. I earned my Master of Arts in Quantitative Business Economics at the University of Nevada, Las Vegas.",
        "I think in structural models. I test my own intuition against the evidence and check that a pattern is real before anyone acts on it.",
      ],
    },
    {
      title: "Building the data",
      paragraphs: [
        "Complex economic questions rarely come with clean data. At UNLV, I built the data infrastructure behind a 20-year IPEDS institution-year panel (141,711 rows by 1,864 columns, with all 39 QA checks passed) and a reproducible Python, DuckDB, and SQL pipeline that turned weeks of manual processing into automated builds.",
        "That work supports four working papers on aid packaging, tuition-setting, and federal cost-of-attendance policy.",
      ],
    },
    {
      title: "Research so far",
      paragraphs: [
        "I published \"Revisiting Bennett's Hypothesis\" in Spectra in 2025, and my papers on UNLV's repository have passed 1,800 downloads. With Djeto Assane, I co-presented research on Title IV aid packaging at WEAI's 101st Annual Conference. That paper is now under review at Contemporary Economic Policy.",
      ],
    },
    {
      title: "Teaching and explaining",
      paragraphs: [
        "Results only matter if the people who need them can understand them. As a graduate teaching assistant, I supported five economics courses, from principles through econometrics, and mentored 10 undergraduate researchers through their capstones.",
        "I helped establish the UNLV Undergraduate Economics Working Paper Series, built its website and publishing workflow, and now edit and organize it. UNLV also selected me as student commencement speaker for its December 2025 graduation.",
      ],
    },
    {
      title: "What's next",
      paragraphs: [
        "I'm open to economist, research analyst, data analyst, and policy or higher-ed research roles, as well as PhD programs in economics.",
        "On the side, I build Macro by Mark, a free platform for learning macroeconomics with working models, simulators, and classroom quizzes. I also made Isla, an island tycoon game on the App Store and Roblox. Outside work, I'm a musician, songwriter, and actor.",
      ],
    },
  ],
  exploreLinks: [
    { label: "Resume/CV", href: withBase("/resume") },
    { label: "Portfolio", href: withBase("/portfolio") },
    { label: "Profiles", href: withBase("/profiles") },
    { label: "Contact", href: withBase("/#contact") },
  ],
} satisfies BioPage;

export const resumePage = {
  title: "Mark Jayson M. Farol",
  jumpLinks: [
    { label: "Summary", href: "#summary" },
    { label: "Education", href: "#education" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Certifications", href: "#certifications" },
    { label: "Skills", href: "#skills" },
  ] satisfies NavLink[],
  summary: [
    "I was born in a rural area in the Philippines, where ambition often grows alongside uncertainty and where education can feel deeply personal because of what it makes possible. Moving to the United States and continuing my education here reshaped my world. It demanded adaptation, resilience, and the ability to keep building while learning a new environment, a new academic culture, and a new sense of what my future could become.",
    "Over time, that journey became the foundation of who I am today. I grew into someone who moves across disciplines with purpose: economics, statistics, research, teaching, and communication. My path through high school in the United States, undergraduate study at UNLV, and graduate training in quantitative economics gave me more than credentials. It gave me a way of thinking grounded in rigor, curiosity, communication, and a strong belief that analytical work should stay connected to human lives.",
  ],
  educationNarrative: [
    "My educational journey began in the Philippines and continued in the United States, where attending high school marked a major turning point in my life. That transition meant adjusting to a different culture, a different school system, and a different set of expectations while learning how to carry my own story with confidence. Those early experiences built the resilience, adaptability, and drive that would later define how I approached college, research, and professional life.",
    "At the University of Nevada, Las Vegas, I pursued my Bachelor of Science in Business Administration while also completing a minor in Theatre. My undergraduate years were formative because they allowed both sides of me to grow at the same time: the analytical side drawn to economics, data, and systems, and the public-facing side that found meaning in communication, performance, and expression.",
    "Graduate study in Quantitative Business Economics deepened that foundation through economic theory, statistics, applied quantitative analysis, and econometric methods. It also gave me more experience lecturing, supporting students one-on-one, collaborating with faculty, participating in conferences, and carrying research into broader academic and professional settings.",
  ],
  credentials: [
    {
      title: "Master of Arts",
      subtitle: "Quantitative Business Economics, University of Nevada, Las Vegas",
      dates: "Aug 2024 – Dec 2025",
      summary:
        "Advanced training in econometrics, macroeconomics, causal inference, and applied data analysis. Co-presented research at WEAI's 101st Annual Conference and was student commencement speaker in December 2025. Member of WEAI and the American Economic Association.",
    },
    {
      title: "Bachelor of Science in Business Administration",
      subtitle: "Economics, University of Nevada, Las Vegas",
      dates: "Aug 2019 – May 2024",
      summary:
        "Training in econometrics, research methods, and intermediate micro and macro. Published applied research on student aid and college costs in Spectra and presented at the Undergraduate Research Symposium. Member of the UNLV Economics Club.",
    },
    {
      title: "Minor in Theatre",
      subtitle: "University of Nevada, Las Vegas",
      dates: "Aug 2019 – May 2024",
      summary:
        "Theatre training strengthened public speaking, storytelling, presentation, and audience awareness.",
    },
    {
      title: "Advanced Diploma",
      subtitle: "Liberty High School",
      summary:
        "The move into U.S. schooling built the adaptability and persistence that later shaped how I approached college and work.",
    },
  ] satisfies ResumeCredential[],
  experienceNarrative: [
    "My experience spans academic research, teaching, editing, and customer-facing leadership. In each role I took something complex and made it usable, whether that meant helping students read regression output, structuring a dataset for reproducible analysis, or getting a student's paper ready to publish.",
    "As faculty began to recognize my research, I presented at symposiums, published my first article, and grew smaller analyses into larger empirical projects. I have kept researching with UNLV faculty since then, presented at two WEAI annual conferences, and now edit the department's undergraduate working-paper series.",
  ],
  roles: [
    {
      organization: "UNLV Undergraduate Economics Working Paper Series",
      role: "Editor and Series Organizer",
      dates: "Dec 2025 – Present",
      summary:
        "Helped establish this faculty-guided outlet for undergraduate economics research and built its public website and publishing workflows with economics faculty and the University Libraries team. Launched the series publicly in September 2026 with 15 working papers. Manage the editorial workflow, manuscript standardization, and submissions for student authors.",
    },
    {
      organization: "UNLV Department of Economics",
      role: "Graduate Researcher",
      dates: "Aug 2024 – Present",
      summary:
        "Faculty-supervised research on higher-education finance, tuition-setting, and college pricing, using large-scale administrative data, panel econometrics, fixed effects, instrumental variables, and causal inference. Built the data infrastructure behind a 20-year IPEDS institution-year panel (141,711 rows × 1,864 columns, all 39 QA checks passed) and co-developed the Python, DuckDB, and SQL pipeline that automated it. Produced four working papers.",
    },
    {
      organization: "University of Nevada, Las Vegas",
      role: "Graduate Teaching Assistant",
      dates: "Aug 2024 – Dec 2025",
      summary:
        "Supported five economics courses: principles of micro and macro, statistics, econometrics, and the research seminar. Delivered lectures and review sessions for 200+ students per semester, held office hours five days a week, and mentored 10 undergraduate researchers through their capstone projects.",
    },
    {
      organization: "kate spade new york",
      role: "Lead Sales Associate",
      dates: "Jul 2022 – Jul 2023",
      summary:
        "Delivered five-figure individual sales shifts and earned top-performer recognition across my tenure. Reported daily and weekly store metrics to a team of about 15, led opening and closing, and handled about $3,600 in daily cash with 100% cash-count accuracy.",
    },
    {
      organization: "kate spade new york",
      role: "Sales Associate (part-time)",
      dates: "Mar 2020 – Jul 2022",
      summary:
        "Built repeat clientele through proactive outreach and tailored recommendations, learned the product across categories, and handled escalations calmly. Promoted to Lead Sales Associate.",
    },
  ] satisfies ResumeRole[],
  certificationsIntro: "Beyond the degree, I keep adding structured training in finance.",
  certifications: [
    {
      title: "Advanced Fixed Income",
      provider: "Corporate Finance Institute (CFI)",
      track: "Finance · Feb 2026",
      summary: "Yield curve construction and bootstrapping, forward rates, and derivatives valuation.",
      href: "https://credentials.corporatefinanceinstitute.com/f22b07d8-4340-4260-bfa8-70f1c76ac1d9",
    },
  ] satisfies CertificationEntry[],
  projectsIntro:
    "My projects center on research data infrastructure, publishing systems, and apps that make economics easier to learn.",
  projectCards: [
    {
      title: "Research",
      description:
        "Working papers and empirical studies on higher-education finance, pricing, aid, and policy analysis.",
      href: withBase("/portfolio#research"),
      cta: "Open portfolio",
    },
    {
      title: "Projects",
      description:
        "Data pipelines, the working-paper series platform, and the apps I build.",
      href: withBase("/portfolio#projects"),
      cta: "Open portfolio",
    },
    {
      title: "Publications",
      description: "Published papers, a paper under review, and conference work.",
      href: withBase("/portfolio#publications"),
      cta: "Open portfolio",
    },
    {
      title: "Macro by Mark",
      description: "My free platform for learning macroeconomics with working models, simulators, and classroom quizzes.",
      href: externalLinks.macroByMark,
      cta: "Visit site",
    },
  ] satisfies ResumeProjectCard[],
  skillsIntro: "I picked these up through research, teaching, and customer-facing work.",
  skillGroups: [
    {
      title: "Economics, Finance & Policy",
      items: ["Higher-education finance", "Financial aid policy", "College pricing", "Fixed income"],
    },
    {
      title: "Statistics, Econometrics & Research",
      items: ["Panel econometrics", "Fixed effects", "Instrumental variables", "Causal inference", "Time-series forecasting", "Stata", "R"],
    },
    {
      title: "Data Science, Programming & Engineering",
      items: ["Python", "SQL", "DuckDB", "LaTeX", "Git", "TypeScript", "React and Next.js", "Docker"],
    },
    {
      title: "Communication, Teaching & Leadership",
      items: ["University lecturing", "Instructional design", "Student mentoring", "Public speaking", "Project management"],
    },
  ] satisfies SkillGroup[],
};

export const portfolioPage = {
  title: "Portfolio",
  lead: "Research papers, data pipelines, and publications on econometrics, causal inference, and higher-education finance.",
  menu: [
    { id: "research", label: "Research" },
    { id: "projects", label: "Projects" },
    { id: "publications", label: "Publications" },
    { id: "creative", label: "Creative", href: withCreativeSite("/"), external: true },
  ] satisfies PortfolioHubMenuItem[],
  sections: [
    {
      id: "research",
      label: "Research",
      intro:
        "My research uses quantitative analysis and large-scale administrative data to examine how financial aid, institutional behavior, and pricing systems work in U.S. higher education.",
      summaryLabel: "Abstract",
    },
    {
      id: "projects",
      label: "Projects",
      intro: "Data pipelines, publishing systems, and apps I've built.",
      summaryLabel: "Overview",
    },
    {
      id: "publications",
      label: "Publications",
      intro: "Published papers, work under review, and conference papers.",
      summaryLabel: "Abstract",
    },
  ] satisfies PortfolioHubSection[],
  tags: [
    { id: "econometrics-causal", label: "Econometrics & Causal Inference" },
    { id: "data-engineering", label: "Data Engineering" },
    { id: "higher-ed-policy", label: "Higher Education & Policy" },
    { id: "finance-pricing", label: "Finance & Pricing" },
    { id: "labor-social", label: "Labor & Social Policy" },
    { id: "econ-education", label: "Economics Education" },
    { id: "software", label: "Software & Apps" },
  ] satisfies PortfolioHubTag[],
  entries: [
    {
      id: "portfolio-packaging-hierarchies",
      sectionId: "research",
      year: "2025",
      eyebrow: "Working paper",
      title: "Packaging Hierarchies in U.S. Higher Education: Pell Exposure and the Composition of Aid",
      abstract:
        "Maps how U.S. colleges structure aid packages for full-time, first-time undergraduates and how those hierarchies vary with Pell exposure, using 2009–2023 IPEDS measures expressed as shares of cost of attendance. Fixed-effects models and an IV shift-share design for public four-years find higher Pell exposure is associated with more grant-heavy packages and less institutional top-off. Draft in progress with faculty collaboration.",
      tags: ["econometrics-causal", "higher-ed-policy", "finance-pricing"],
    },
    {
      id: "portfolio-costs-define-aid",
      sectionId: "research",
      year: "2025",
      eyebrow: "Working paper",
      title: "When Costs Define Aid: Responses to Federal Cost-of-Attendance Caps",
      abstract:
        "Asks whether increases in federal student aid raise colleges' published prices, with attention to cost of attendance and institutional grants. Uses a 2002–2023 IPEDS institution-year panel with high-dimensional fixed effects and Arellano-Bond difference-GMM. Findings support a two-way pricing and aid loop, with sector differences in capitalization versus grant displacement. Draft in progress for journal submission.",
      tags: ["econometrics-causal", "finance-pricing", "higher-ed-policy"],
    },
    {
      id: "portfolio-ai-gender-wage",
      sectionId: "research",
      year: "2025",
      eyebrow: "Working paper",
      title: "AI Diffusion and Gender Wage Inequality",
      abstract:
        "Uses CPS-MORG data and a quasi-experimental design to test whether the spread of AI changed gender wage gaps in tech and non-tech jobs.",
      tags: ["econometrics-causal", "labor-social"],
    },
    {
      id: "portfolio-financial-literacy-food",
      sectionId: "research",
      year: "2025",
      eyebrow: "Master's capstone",
      title: "Financial Literacy and Food Insecurity in Seniors",
      abstract:
        "Examines how financial literacy relates to food insecurity among older adults in Clark County using multiple probability-based models and locally collected survey data.",
      tags: ["econometrics-causal", "labor-social"],
    },
    {
      id: "portfolio-macro-by-mark",
      sectionId: "projects",
      year: "2026",
      eyebrow: "Learning platform",
      title: "Macro by Mark",
      abstract:
        "A free platform I designed and built for learning macroeconomics. Learners start with an everyday question, build the concept, then test it in working models (IS–LM, AD–AS, the Phillips curve, the Taylor rule) and in simulators of GDP, banking, policy rules, and growth that run without signing in. Instructors can print worksheets or host live quizzes, students join with a classroom PIN, and Plus adds Marco, a study assistant. Full-stack TypeScript on Next.js and React, with Postgres and Stripe billing.",
      tags: ["econ-education", "software"],
      href: externalLinks.macroByMark,
      ctaLabel: "Visit site",
    },
    {
      id: "portfolio-isla",
      sectionId: "projects",
      year: "2026",
      eyebrow: "Game · App Store and Roblox",
      title: "Isla: Marco’s Resort Tycoon",
      abstract:
        "A 3D island tycoon game. Players start with one juice stand, pick and price goods, hire a crew, and reinvest until the island has a ferry, an airport, and hotels, all running on a tuned in-game economy with documented balance checks. Out on the App Store for iPhone and iPad, built in TypeScript and Three.js. The Roblox version, Isla: Island Tycoon, is rebuilt in Luau, with six players to a server.",
      tags: ["software", "econ-education"],
      links: [
        { label: "App Store", href: externalLinks.islaAppStore },
        ...(externalLinks.islaRoblox ? [{ label: "Play on Roblox", href: externalLinks.islaRoblox }] : []),
      ],
    },
    {
      id: "portfolio-getriff",
      sectionId: "projects",
      year: "2026",
      eyebrow: "iOS app",
      title: "getriff: iOS Strength-Training App",
      abstract:
        "An iOS workout app that plans and guides strength sessions from a 156-exercise catalog and adjusts future targets based on logged effort and time between workouts. Built with Next.js, React, and TypeScript, wrapped for iOS with Capacitor, with offline-first storage, plus its marketing site and an admin dashboard.",
      tags: ["software"],
    },
    {
      id: "portfolio-ipeds-fsa-panel",
      sectionId: "projects",
      year: "2026",
      eyebrow: "Data engineering",
      title: "IPEDS–FSA Linked Research Panel (2004–2023)",
      abstract:
        "A reproducible Python pipeline that links Federal Student Aid Title IV volume reports to NCES IPEDS institutions, resolving OPEID-to-UNITID matches year by year, checking reporting scope, and aligning aid periods. Exports a labeled institution-year research panel with codebooks and crosswalks to Stata, Parquet, and CSV.",
      tags: ["data-engineering", "higher-ed-policy", "finance-pricing"],
      href: externalLinks.ipedsFsaPanelRepo,
      ctaLabel: "GitHub repo",
    },
    {
      id: "portfolio-econ-working-papers",
      sectionId: "projects",
      year: "2025",
      eyebrow: "Publishing platform",
      title: "UNLV Undergraduate Economics Working Paper Series",
      abstract:
        "Built the public website and the publishing workflow behind the series: submission and revision workflows, metadata checks, LaTeX standardization, and manuscript previews. The series launched in September 2026 with 15 working papers.",
      tags: ["software", "econ-education"],
    },
    {
      id: "portfolio-fsa-panel-pipeline",
      sectionId: "projects",
      year: "2025",
      eyebrow: "Data engineering",
      title: "Federal Student Aid Volume Reports Panel Pipeline (1999–2025)",
      abstract:
        "A reproducible Python pipeline that turns Federal Student Aid Title IV volume reports into institution-year panels keyed by OPEID8 and award year, with QA checks for coverage, duplicate keys, year gaps, and descriptor conflicts. Covers Pell grants and Direct Loans from 1999–00 through 2024–25, campus-based aid from 2001–02 through 2023–24, and FFEL from 1999–2000 through 2009–10.",
      tags: ["data-engineering", "higher-ed-policy", "finance-pricing"],
      href: externalLinks.fsaPanelRepo,
      ctaLabel: "GitHub repo",
    },
    {
      id: "portfolio-ipeds-panel-builder",
      sectionId: "projects",
      year: "2025",
      eyebrow: "Data engineering",
      title: "IPEDS Harmonized Panel Builder (2004–2024)",
      abstract:
        "A reproducible Python and SQL pipeline that converts NCES IPEDS cross-sections into institution-year panels with strict release checks, provenance-preserving harmonization, and auditable QC artifacts. Produces a cleaned panel for 2004–2024 and a DuckDB-backed analysis panel for 2004–2023.",
      tags: ["data-engineering", "higher-ed-policy"],
      href: externalLinks.ipedsPanelingRepo,
      ctaLabel: "GitHub repo",
    },
    {
      id: "portfolio-variable-browser",
      sectionId: "projects",
      year: "2025",
      eyebrow: "Analytical tooling",
      title: "IPEDS Variable Browser",
      abstract:
        "A browser-style utility that organizes variables, definitions, and release differences so repeated institutional-data analysis starts faster and with less manual metadata hunting.",
      tags: ["data-engineering", "higher-ed-policy"],
    },
    {
      id: "portfolio-econometric-workflows",
      sectionId: "projects",
      year: "2025",
      eyebrow: "Analytical tooling",
      title: "Econometric Workflow Utilities",
      abstract:
        "Reusable utilities for filtering, validation, and model-prep steps that make recurring econometric work easier to audit, standardize, and extend.",
      tags: ["data-engineering", "econometrics-causal"],
    },
    {
      id: "portfolio-coa-headroom",
      sectionId: "publications",
      year: "2026",
      eyebrow: "Under review · Contemporary Economic Policy",
      title: "Cost of Attendance Headroom and Institutional Grant Substitution Under Title IV Packaging",
      abstract:
        "With Djeto Assane (UNLV). Under review at Contemporary Economic Policy. Presented in the Contemporary Economic Policy session at WEAI's 101st Annual Conference in Denver, June 2026.",
      tags: ["econometrics-causal", "higher-ed-policy", "finance-pricing"],
    },
    {
      id: "portfolio-dynamic-aid-prices",
      sectionId: "publications",
      year: "2025",
      eyebrow: "Working paper · WEAI 2025",
      title: "A Dynamic Structure of the Causal Link Between Increases in Federal Student Aid and Increases in College Prices",
      abstract:
        "With Djeto Assane (UNLV). Presented in the Contemporary Economic Policy session at WEAI's 100th Annual Conference in San Francisco, June 2025.",
      tags: ["econometrics-causal", "higher-ed-policy", "finance-pricing"],
    },
    {
      id: "portfolio-bennett-publication",
      sectionId: "publications",
      year: "2025",
      eyebrow: "Published research",
      title: "Revisiting Bennett’s Hypothesis: The Unintended Effects of Student Financial Aid on the Cost of College",
      abstract:
        "Published in Spectra Undergraduate Research Journal (Vol. 4, Issue 1, 2025). Examines whether federal and institutional financial aid are associated with higher college costs across U.S. public and private nonprofit institutions, revisiting Bennett's Hypothesis with NCES data.",
      tags: ["higher-ed-policy", "finance-pricing"],
      href: externalLinks.bennettDoi,
      ctaLabel: "Read publication",
    },
    {
      id: "portfolio-race-college-costs",
      sectionId: "publications",
      year: "2024",
      eyebrow: "Research paper",
      title: "The Race for Increasing College Costs",
      abstract:
        "A cross-sectional paper on tuition growth, aid, and institutional pricing, framed around Bennett’s Hypothesis and built on National Center for Education Statistics data.",
      tags: ["higher-ed-policy", "finance-pricing"],
    },
  ] satisfies PortfolioHubEntry[],
};

export const profilesPage = {
  title: "Profiles",
  lead: "Where to find my research, code, and creative work online.",
  videoSrc: withBase("/media/canva-profiles.mp4"),
  headshot: {
    src: withBase("/images/mark-jayson-farol-headshot.jpg"),
    alt: "Studio headshot of Mark Jayson Farol in a dark suit and tie",
    width: 1024,
    height: 1536,
  },
  groups: [
    {
      title: "Research and work",
      buttons: [
        { label: "LinkedIn", icon: "linkedin", href: externalLinks.linkedIn },
        { label: "GitHub", icon: "github", href: externalLinks.github },
        { label: "ORCID", icon: "orcid", href: externalLinks.orcid },
        { label: "ResearchGate", icon: "researchgate", href: externalLinks.researchGate },
        { label: "Google Scholar", icon: "scholar", href: externalLinks.googleScholar },
      ],
    },
    {
      title: "Creative",
      buttons: [
        { label: "Instagram", icon: "instagram", href: externalLinks.instagram },
        { label: "Creative portfolio", icon: "creative", href: withCreativeSite("/") },
        { label: "Backstage", icon: "backstage", href: externalLinks.backstage },
      ],
    },
  ],
} satisfies ProfilesPage;
