export interface MetricStat {
  value: string;
  label: string;
  detail: string;
}

export interface SkillItem {
  name: string;
  category: 'Strategy & GTM' | 'Retail & Brand' | 'Insights & Execution';
  icon: string;
}

export interface ExperienceKPI {
  metric: string;
  label: string;
  tone: 'rose' | 'amber' | 'navy' | 'teal';
}

export interface ExperienceRole {
  id: string;
  number: string;
  company: string;
  role: string;
  roleExpansion?: string;
  period: string;
  location: string;
  highlights: string[];
  kpis: ExperienceKPI[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  organization: string;
  tag: string;
  points: string[];
  badge: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  details: string;
  type: 'degree' | 'recognition';
}

export interface AchievementItem {
  title: string;
  year?: string;
  description: string;
  highlight: string;
}

export const RESUME_DATA = {
  name: 'Babitha Palla',
  shortName: 'Babitha.',
  tagline: 'Sales & Marketing Professional · Trade Marketing · GTM Strategy · FMCG',
  company: 'Monster Energy India',
  currentRole: 'Sales Manager (AP & TS) & Trade Marketing Manager (HCCB Region)',
  contact: {
    phone: '+91 9491288636',
    phoneHref: 'tel:+919491288636',
    email: 'Babithapalla97@gmail.com',
    emailHref: 'mailto:Babithapalla97@gmail.com',
    linkedinDisplay: 'linkedin.com/in/babitha-palla/',
    linkedinHref: 'https://www.linkedin.com/in/babitha-palla/',
    location: 'Andhra Pradesh & Telangana, India',
  },
  resumePdfPath: './resume/BabithaPalla_Resume.pdf',
  summary:
    'Dynamic & result-oriented manager with 6 years of experience in commercial roles driving brand growth, GTM strategy across Andhra Pradesh and Telangana & Trade Marketing across HCCB region. Adept at crafting and executing integrated marketing campaigns, driving brand visibility, and influencing consumer behavior through impactful in-store activations and data-driven strategies. Proven track record to lead cross-functional initiatives, launch new products, and deliver exponential brand growth in competitive categories. Recognized for shaping market leadership through insight-led campaigns, retail marketing innovations, and collaborative brand building.',
  heroBlurb:
    'Driving FMCG market leadership with 6+ years across Monster Energy India — turning consumer insights, GTM strategy, and retail marketing innovations into exponential brand growth.',
  heroStats: [
    { value: '6+ Yrs', label: 'Commercial & Trade Marketing', detail: 'AP, TS & HCCB Region' },
    { value: '₹116+ Cr', label: 'Annual Turnover Supported', detail: 'Top-line sales & visibility' },
    { value: '15k+', label: 'Retail Stores Expanded', detail: 'Closing numeric distribution gap' },
    { value: '43%+', label: '4-Yr AP Zone CAGR', detail: 'Top-performing market in HCCB' },
  ] as MetricStat[],
  focusTags: [
    'Monster Energy',
    'GTM Strategy',
    'Trade Marketing',
    'HCCB Region',
    'FMCG Growth',
    'In-Store Activations',
    'Consumer Insights',
    'Coca-Cola OU Partner',
  ],
  skills: [
    { name: 'Brand Strategy', category: 'Strategy & GTM', icon: 'Target' },
    { name: 'Integrated Marketing', category: 'Strategy & GTM', icon: 'Megaphone' },
    { name: 'Trade Marketing', category: 'Strategy & GTM', icon: 'Store' },
    { name: 'Go-to-Market Execution', category: 'Strategy & GTM', icon: 'Rocket' },
    { name: 'Promotional Planning', category: 'Strategy & GTM', icon: 'CalendarRange' },
    { name: 'Product Launches', category: 'Strategy & GTM', icon: 'Sparkles' },
    { name: 'Retail Branding', category: 'Retail & Brand', icon: 'ShoppingBag' },
    { name: 'Visual Merchandising', category: 'Retail & Brand', icon: 'LayoutGrid' },
    { name: 'Consumer Insights', category: 'Insights & Execution', icon: 'Lightbulb' },
    { name: 'Market Intelligence', category: 'Insights & Execution', icon: 'Globe2' },
    { name: 'Campaign Analytics', category: 'Insights & Execution', icon: 'BarChart3' },
    { name: 'Competitive Analysis', category: 'Insights & Execution', icon: 'TrendingUp' },
    { name: 'Budget Management', category: 'Insights & Execution', icon: 'Wallet' },
    { name: 'Cross-functional Collaboration', category: 'Retail & Brand', icon: 'Users' },
    { name: 'Negotiation & Stakeholder Management', category: 'Retail & Brand', icon: 'Handshake' },
    { name: 'Attention to Detail', category: 'Retail & Brand', icon: 'SearchCheck' },
  ] as SkillItem[],
  experience: [
    {
      id: 'sales-trade-manager',
      number: '1',
      company: 'MONSTER ENERGY INDIA',
      role: 'Sales Manager / AP & TS',
      roleExpansion: 'Role Expansion: Trade Marketing Manager — HCCB Region',
      period: 'Jan 2023 – Present',
      location: 'Andhra Pradesh, Telangana & HCCB Region',
      highlights: [
        'Led regional GTM strategy with Coca-Cola OU; delivered MS Gain @46% in AP & @51.3% in TS.',
        'Drove top-line sales revenue & brand visibility through commercial activities supporting annual turnover exceeding 116+ Cr.',
        "Directed region-specific brand campaigns, retail activations, and in-store promotions achieving 72% presence across Coca-Cola's Platinum & Gold stores.",
        'Managed 1.7 Cr marketing budgets, ensuring high-impact trade marketing initiatives that improved ROI by 20–30%.',
        'Conducted competitive benchmarking, consumer research studies in 500+ stores [priority channels] resulting in 85% ROS.',
        'Expanded distribution to 15k+ stores, closing numeric distribution gap vs competition.',
        'Accomplished +28% ND growth in Telangana & ensured +80% SFI wins through commercial marketing campaigns/initiatives.',
        'Ensured execution excellence through on-ground marketing audits, promotional tracking, and visibility scorecards.',
      ],
      kpis: [
        { metric: '46% / 51.3%', label: 'Market Share Gain (AP / TS)', tone: 'rose' },
        { metric: '₹116+ Cr', label: 'Annual Turnover Supported', tone: 'amber' },
        { metric: '72%', label: 'Presence in Platinum & Gold Stores', tone: 'navy' },
        { metric: '20–30% ↑', label: 'ROI Lift on ₹1.7 Cr Budget', tone: 'teal' },
        { metric: '85% ROS', label: 'Across 500+ Priority Stores', tone: 'rose' },
        { metric: '15k+ Stores', label: '+28% TS ND & +80% SFI Wins', tone: 'amber' },
      ],
    },
    {
      id: 'area-sales-manager',
      number: '2',
      company: 'MONSTER ENERGY INDIA',
      role: 'Area Sales Manager / AP',
      period: 'March 2020 – Dec 2022',
      location: 'Andhra Pradesh',
      highlights: [
        'Played a key role in the launch of Predator Energy to penetrate the affordable energy drink segment, delivering 110k+ cases in launch phase — the highest volume nationally.',
        'Drove high-impact in-store activations and visibility campaigns, reinforcing brand recall and customer loyalty.',
        'Partnered with Coca-Cola bottlers for localized trade campaigns.',
        'Built strategic partnership with 650+ HVOs/Claw stores to promote and strengthen in-store visibility & execution for Monster Energy portfolio, delivering +85% MOM in Claw billing — the highest nationwide.',
        'Delivered a 4-yr 43%+ CAGR in Andhra Pradesh zone, making it the top-performing market in HCCB.',
        'Attained 51% market share leadership in Vizag MS towns vs competition; awarded for consistent category dominance.',
        'Applied consumer insights to strengthen share vs competitors.',
      ],
      kpis: [
        { metric: '110k+ Cases', label: 'Predator Launch — #1 Nationally', tone: 'amber' },
        { metric: '+85% MOM', label: 'Claw Billing — #1 Nationwide', tone: 'rose' },
        { metric: '650+ Stores', label: 'Strategic HVO / Claw Partnerships', tone: 'teal' },
        { metric: '43%+ CAGR', label: '4-Yr AP Zone Top HCCB Market', tone: 'navy' },
        { metric: '51% Share', label: 'Vizag MS Towns Leadership', tone: 'rose' },
      ],
    },
  ] as ExperienceRole[],
  projects: [
    {
      id: 'aditya-birla-internship',
      number: '01',
      title: 'Marketing Intern',
      organization: 'Aditya Birla Sun Life Insurance',
      tag: 'Internship · Field Sales & Market Research',
      badge: '100+ Surveys · 6 Advisors Onboarded',
      points: [
        'Supported sales and marketing initiatives by onboarding 6 new insurance advisors and assisting in product awareness campaigns across diverse market segments.',
        'Performed market research through surveys of 100+ policyholders and income earners to analyze consumer behavior and preferences.',
      ],
    },
    {
      id: 'monster-consumer-study',
      number: '02',
      title: 'Consumer Behavior Study — Monster Energy Drink',
      organization: 'Academic Research Project',
      tag: 'Academic Project · Brand & SWOT Analysis',
      badge: 'Full SWOT & Positioning Strategy',
      points: [
        'Carried out an in-depth study on consumer behavior, focusing on purchasing patterns, preferences, and brand perception of Monster Energy Drink.',
        'Executed a comprehensive SWOT analysis and derived strategic insights related to market positioning, brand visibility, and pricing perception.',
      ],
    },
  ] as ProjectItem[],
  education: [
    {
      degree: 'Master of Business Administration (MBA)',
      institution: 'GITAM University',
      period: '2018 – 2020',
      details:
        'Specialization in Marketing & Finance, Consumer Behavior & Market Research, Sales & Distribution Management.',
      type: 'degree',
    },
    {
      degree: 'Bachelor of Business Administration (BBA)',
      institution: 'GITAM University',
      period: '2015 – 2018',
      details:
        'Specialization in Marketing, Advertising & Promotions, Business Communication, Market Analysis.',
      type: 'degree',
    },
    {
      degree: 'Recognized as an All-Rounder (UG & MBA)',
      institution: 'University Fests — Marketing & Finance Head',
      period: '2015 – 2020',
      details:
        'Successfully led university fests as Marketing & Finance Head; secured ₹10 L revenue as consecutive top contributor.',
      type: 'recognition',
    },
  ] as EducationItem[],
  achievements: [
    {
      title: 'Business Manager of the Year',
      year: '2021',
      highlight: 'Annual Excellence Award',
      description: 'Recognized for outstanding commercial leadership and category execution.',
    },
    {
      title: 'Best ASM of the Year',
      year: '2022',
      highlight: 'Consistent YOY Growth',
      description:
        'Awarded for delivering consistent double-digit growth YOY and breakthrough brand visibility.',
    },
    {
      title: 'Predator Energy Launch Champion',
      highlight: '92% Market Share (AED)',
      description:
        'Instrumental in Predator Energy launch — achieved 92% market share in the AED segment and positioned the brand as a regional leader.',
    },
    {
      title: '+20% Category Growth Leader',
      highlight: 'Counter-Market Expansion',
      description:
        'Achieved +20% category growth despite a declining energy drink market through insight-led marketing interventions.',
    },
    {
      title: 'National Winner, Marico Contest',
      year: '2013',
      highlight: 'Top 6 Across India',
      description:
        'Selected as one of the six winners across India in the Parachute Jasmine Shining Moments with Anushka Sharma.',
    },
  ] as AchievementItem[],
} as const;
