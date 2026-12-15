export type PageRoute = '/' | '/about' | '/services' | '/portfolio' | '/contact' | '/events';

export interface NavItem {
  path: PageRoute;
  label: string;
}

/** Public navigation intentionally omits /events until the January launch */
export const PUBLIC_NAV_ITEMS: NavItem[] = [
  { path: '/', label: 'HOME' },
  { path: '/about', label: 'ABOUT US' },
  { path: '/services', label: 'SERVICES' },
  { path: '/portfolio', label: 'PORTFOLIO' },
  { path: '/contact', label: 'CONTACT' },
];

export interface PipelineStage {
  key: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export const THESIS_PIPELINE: PipelineStage[] = [
  {
    key: 'IDEA',
    title: 'IDEA',
    summary: 'Distilling raw founder vision into a clear market thesis and positioning angle.',
    deliverables: ['Positioning Workshop', 'Category Audit', 'Core Narrative'],
  },
  {
    key: 'BRAND',
    title: 'BRAND',
    summary: 'Codifying identity systems, visual language, and typography that stay unmistakable.',
    deliverables: ['Logo Grid', 'Type & Color System', 'Brand Manual'],
  },
  {
    key: 'CONTENT',
    title: 'CONTENT',
    summary: 'Turning brand voice into editorial calendars, social authority, and publications.',
    deliverables: ['Editorial Calendar', 'Copy Systems', 'Magazines & Blogs'],
  },
  {
    key: 'SEARCH',
    title: 'SEARCH',
    summary: 'Mapping intent clusters and technical architecture so buyers discover you organically.',
    deliverables: ['Keyword Clusters', 'Technical SEO', 'Entity Schema'],
  },
  {
    key: 'AI',
    title: 'AI',
    summary: 'Structuring answer cards and machine-readable authority for AI answer engines.',
    deliverables: ['Answer Engine Optimization', 'Structured Knowledge', 'Prompt Visibility'],
  },
  {
    key: 'CONVERSION',
    title: 'CONVERSION',
    summary: 'Frictionless landing systems, WhatsApp journeys, and instant lead qualification.',
    deliverables: ['Dynamic Web UX', 'WhatsApp Flows', 'Lead Scoring'],
  },
  {
    key: 'DATA',
    title: 'DATA',
    summary: 'Connecting CRM events, attribution signals, and pipeline telemetry in real time.',
    deliverables: ['CRM Sync', 'Attribution Dashboards', 'Funnel Diagnostics'],
  },
  {
    key: 'GROWTH',
    title: 'GROWTH',
    summary: 'Compounding distribution loops across paid media, PR, creators, and retention.',
    deliverables: ['Performance Media', 'PR Placements', 'Retention Loops'],
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    code: 'I',
    title: 'SYSTEMS OVER RANDOM ACTS',
    body: 'Most agencies sell isolated deliverables. We build connected operating manuals where brand, content, search, and code reinforce one another.',
  },
  {
    code: 'II',
    title: 'DISCOVERABILITY BY DESIGN',
    body: 'Great work fails in silence. Every identity and web build ships structured for search engines, AI answer engines, and social distribution.',
  },
  {
    code: 'III',
    title: 'IN-HOUSE CRAFT + AUTOMATION',
    body: 'From pixel-precise Web Lab builds to automated WhatsApp and CRM response flows, execution stays under one roof.',
  },
];

export interface ForceItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  outputs: string[];
}

export const FOUR_FORCES: ForceItem[] = [
  {
    id: 'THINK',
    name: 'THINK',
    subtitle: 'STRATEGY & BRAND DIRECTION',
    description:
      'Market positioning, narrative architecture, audience diagnostics, and operational roadmaps before a single pixel ships.',
    outputs: ['Brand Thesis', 'GTM Architecture', 'Channel Strategy'],
  },
  {
    id: 'BUILD',
    name: 'BUILD',
    subtitle: 'CREATIVE, WEB & DIGITAL PRODUCTS',
    description:
      'Visual identity systems, custom websites, interactive web apps, and modular creative assets engineered in-house.',
    outputs: ['Identity Systems', 'Custom Web Builds', 'Editorial Design'],
  },
  {
    id: 'DISTRIBUTE',
    name: 'DISTRIBUTE',
    subtitle: 'MEDIA, PR & INFLUENCERS',
    description:
      'Precision placement across paid performance, creator partnerships, editorial PR, and local search ecosystems.',
    outputs: ['Paid Acquisition', 'Creator Networks', 'Press & GMB'],
  },
  {
    id: 'SCALE',
    name: 'SCALE',
    subtitle: 'AUTOMATION, SEO & GROWTH SYSTEMS',
    description:
      'Always-on WhatsApp conversion journeys, CRM triggers, and search/AI visibility engines built to compound.',
    outputs: ['WhatsApp Automation', 'CRM Workflows', 'Search & Answer SEO'],
  },
];

export const AGENCY_PRINCIPLES = [
  {
    title: 'NOT A VENDOR — A GROWTH ENGINE',
    detail: 'We embed alongside founders and teams to replace fragmented freelancers with one unified creative-tech system.',
  },
  {
    title: 'BUILT FOR FOUNDERS & MODERN BRANDS',
    detail: 'Designed for ambitious startups, studios, and personal brands ready to own their category narrative.',
  },
  {
    title: 'CULTURE + CODE UNDER ONE ROOF',
    detail: 'Editorial taste paired with browser-native engineering, SEO precision, and live conversion tooling.',
  },
  {
    title: 'MEASURABLE OUTCOMES ONLY',
    detail: 'Every campaign, publication, and interface ties back to discoverability, qualified pipeline, and retention.',
  },
];

export interface ServiceDetail {
  key: string;
  tag: string;
  title: string;
  scope: string;
  summary: string;
  deliverables: string[];
  outcomes: string[];
}

export const SERVICE_CATALOG: ServiceDetail[] = [
  {
    key: 'BRAND',
    tag: 'PILLAR — IDENTITY',
    title: 'BRAND + PERSONAL BRANDING',
    scope: 'IDENTITY, SYSTEMS, PERSONAL BRANDING, PORTFOLIOS',
    summary:
      'Identity systems, logo architecture, typography hierarchies, founder positioning, and curated portfolios engineered to make you unmistakable.',
    deliverables: [
      'Logo Grids & Visual Marks',
      'Color & Type Token Systems',
      'Founder Personal Brand Architecture',
      'Curated Case Study Portfolios',
      'Digital, Print & Spatial Rollout Kits',
    ],
    outcomes: ['Cohesive Multi-Channel Presence', 'Category-Distinctive Identity', 'Ready-to-Scale Brand Manual'],
  },
  {
    key: 'CONTENT',
    tag: 'PILLAR — PUBLISHING',
    title: 'CONTENT + SOCIAL PUBLISHING',
    scope: 'SOCIAL, COPY, EDITORIAL, MAGAZINES',
    summary:
      'Social media handling, persuasive copywriting, long-form blogs, and corporate magazines built as a repeatable publishing engine.',
    deliverables: [
      'Monthly Editorial Calendars',
      'Modular Social Feed Stacks',
      'Conversion & Brand Copywriting',
      'Long-Form Articles & Thought Leadership',
      'Corporate Digital & Print Magazines',
    ],
    outcomes: ['Consistent Authority Cadence', 'Higher Organic Engagement', 'Editorial-Grade Brand Voice'],
  },
  {
    key: 'REACH',
    tag: 'PILLAR — DISTRIBUTION',
    title: 'REACH + DISTRIBUTION ENGINE',
    scope: 'MARKETING, PR, INFLUENCERS, GOOGLE PRESENCE',
    summary:
      'Putting your brand in front of the right buyers across paid performance, creator networks, press placements, and local Google discovery.',
    deliverables: [
      'Paid Media & Performance Testing',
      'Influencer & Creator Network Seeding',
      'PR & Editorial Press Placements',
      'Google Business Profile & Map Dominance',
      'Local Citation & Review Systems',
    ],
    outcomes: ['Compounding Brand Recall', 'Disciplined Acquisition Costs', 'High-Intent Local & Press Discovery'],
  },
  {
    key: 'DIGITAL',
    tag: 'PILLAR — WEB LAB & SEARCH',
    title: 'WEB LAB + SEARCH & AI DISCOVERY',
    scope: 'DYNAMIC WEBSITES, APPS, TECHNICAL SEO, ANSWER CARDS',
    summary:
      'In-house interactive websites engineered from wireframe to live code, paired with keyword cluster architecture and AI answer optimization.',
    deliverables: [
      'Custom Static & Interactive Web Builds',
      'Mobile-First UI & Motion Systems',
      'Keyword Cluster & Intent Mapping',
      'Structured Schema & Answer Cards',
      'Core Web Vitals & Speed Optimization',
    ],
    outcomes: ['Sub-Second Page Loads', 'Search + LLM Citation Visibility', 'Higher Landing Conversion'],
  },
  {
    key: 'AUTOMATION',
    tag: 'PILLAR — CONVERSION',
    title: 'AUTOMATION + WHATSAPP FLOWS',
    scope: 'LEAD CAPTURE, WHATSAPP JOURNEYS, CRM TRIGGERS',
    summary:
      'Always-on conversion pipelines connecting lead capture forms, automated WhatsApp journeys, conditional routing, and CRM webhooks.',
    deliverables: [
      'Multi-Step Lead Capture Systems',
      'Automated WhatsApp Journey Maps',
      'Conditional Trigger Logic',
      'Bi-Directional CRM Node Sync',
      '24/7 Nurture & Follow-Up Sequences',
    ],
    outcomes: ['Instant Lead Qualification', 'Zero Manual Follow-Up Leakage', 'Closed-Loop Attribution'],
  },
  {
    key: 'EXPERIENCES',
    tag: 'PILLAR — LIVE CULTURE',
    title: 'EXPERIENCES + COMMUNITY EVENTS',
    scope: 'EVENTS, WORKSHOPS, PRODUCTION, MANAGEMENT',
    summary:
      'End-to-end experiential production, founder workshops, community mixers, and live brand activations designed to turn audiences into advocates.',
    deliverables: [
      'Community Event Curation & Hosting',
      'Founder & Creative Workshops',
      'Stage, Visual & Media Production',
      'Ticketing, Guest Flow & Follow-Up',
      'Post-Event Content Repurposing',
    ],
    outcomes: ['High-Trust Community Gravity', 'Real-World Brand Affinity', 'Multi-Channel Event Content'],
  },
];

export const PUBLISHING_MODES = [
  {
    id: 'feed',
    label: 'FEED STACKS',
    headline: 'HIGH-SIGNAL SOCIAL ARCHITECTURE',
    detail:
      'Modular visual templates, carousel narratives, and hook-tested copy designed for daily consistency without creative fatigue.',
    cadence: '5x Weekly Formats · Narrative + Proof + Culture',
  },
  {
    id: 'calendar',
    label: 'EDITORIAL CALENDARS',
    headline: 'SYNCHRONIZED PUBLISHING CADENCE',
    detail:
      'Campaign sprints mapped across launches, cultural moments, founder commentary, and search-driven evergreen pillars.',
    cadence: 'Monthly Sprint Cycles · Cross-Channel Alignment',
  },
  {
    id: 'magazines',
    label: 'CORPORATE MAGAZINES',
    headline: 'LONG-FORM AUTHORITY PUBLICATIONS',
    detail:
      'Editorial-grade print and digital magazines, founder essays, and deep-dive industry reports that position your brand as the category standard.',
    cadence: 'Quarterly Issues · Print + Interactive Web Editions',
  },
];

export const SEARCH_NODES = [
  {
    top: 'QUERY',
    bottom: 'KEYWORD CLUSTERS',
    summary:
      'Capture real commercial and informational intent across high-value topic clusters rather than isolated keywords.',
    artifact: 'Topic Matrix · Search Intent Map · Competitor Gap Index',
  },
  {
    top: 'INDEX',
    bottom: 'RANKING LADDER',
    summary:
      'Clean semantic HTML, crawlable architecture, fast Core Web Vitals, and internal link equity built into every page.',
    artifact: 'Technical Audit · Schema Graph · Speed Budget < 1s',
  },
  {
    top: 'RANK',
    bottom: 'ANSWER CARDS',
    summary:
      'Structured knowledge blocks engineered to win featured snippets, zero-click panels, and AI answer engine citations.',
    artifact: 'Entity Authority · FAQ Schema · LLM Citation Readiness',
  },
  {
    top: 'CONVERT',
    bottom: 'CONTENT → DISCOVERY',
    summary:
      'Every organic entry point routes seamlessly into contextual offers, interactive tools, and instant capture flows.',
    artifact: 'Intent-Matched CTAs · Lead Routing · Revenue Attribution',
  },
];

export const AUTOMATION_NODES = [
  {
    title: 'LEAD CAPTURE FORMS',
    stage: 'ENTRY NODE',
    description:
      'Adaptive multi-step forms and embedded web triggers that capture intent, budget, and project scope with zero friction.',
    flow: 'Web Touchpoint → Validation → Instant Enrichment',
  },
  {
    title: 'WHATSAPP JOURNEY MAPS',
    stage: 'CONVERSATION NODE',
    description:
      'Branded, automated WhatsApp conversations that greet leads in seconds, share portfolio decks, and book discovery calls.',
    flow: 'Instant Greeting → Qualification Prompts → Calendar Link',
  },
  {
    title: 'TRIGGER LOGIC DIAGRAMS',
    stage: 'ROUTING NODE',
    description:
      'Conditional branching based on service pillar, deal size, response behavior, and urgency tags.',
    flow: 'If High-Intent → Priority Alert | Else → Nurture Sequence',
  },
  {
    title: 'CRM NODE CONNECTIONS',
    stage: 'SYNC NODE',
    description:
      'Bi-directional webhooks syncing every form, chat transcript, and stage change straight into your CRM pipeline.',
    flow: 'Webhook Event → Deal Creation → Owner Assignment',
  },
  {
    title: 'RESPONSE FLOW SYSTEMS',
    stage: 'CONVERSION NODE',
    description:
      'Automated follow-ups, proposal reminders, and status updates that nurture prospects from first click to closed deal.',
    flow: '24/7 Follow-Up → Objection Handling → Closed Deal',
  },
];

export interface PortfolioProject {
  id: string;
  category: 'BRAND' | 'WEB LAB' | 'CONTENT' | 'REACH' | 'AUTOMATION';
  client: string;
  title: string;
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  metrics: string[];
  accent: 'cream' | 'dark' | 'white';
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'kinetix-identity',
    category: 'BRAND',
    client: 'KINETIX LABS',
    title: 'MODULAR IDENTITY & FOUNDER SYSTEM',
    year: '2026',
    summary: 'Complete visual language, geometric logotype grid, and executive personal brand architecture for a hardware-AI studio.',
    challenge: 'Kinetix looked like a generic SaaS template despite shipping proprietary robotics hardware.',
    solution: 'Built a tactile editorial brand manual pairing brutalist typography with hardware blueprint grids and founder profile kits.',
    deliverables: ['Logo Grid & Guidelines', 'Type & Token System', 'Founder Profile Deck', 'Packaging Rollout'],
    metrics: ['3.1x Inbound Press Mentions', 'Unified 14 Product Touchpoints'],
    accent: 'cream',
  },
  {
    id: 'monolith-weblab',
    category: 'WEB LAB',
    client: 'MONOLITH ARCHITECTURE',
    title: 'INTERACTIVE ARCHIVE & STUDIO PLATFORM',
    year: '2026',
    summary: 'Multi-page static web platform with fluid page transitions, filterable spatial index, and sub-second mobile load times.',
    challenge: 'Their legacy portfolio took 6+ seconds to load on mobile and buried project inquiries.',
    solution: 'Engineered a crisp static multi-page architecture with custom SVG diagrams, instant category filtering, and streamlined brief capture.',
    deliverables: ['Static Multi-Page Web App', 'Mobile-First UI System', 'Technical SEO Schema', 'Interactive Project Index'],
    metrics: ['0.7s First Contentful Paint', '+64% Qualified Studio Inquiries'],
    accent: 'dark',
  },
  {
    id: 'forma-magazine',
    category: 'CONTENT',
    client: 'FORMA COLLECTIVE',
    title: 'QUARTERLY CULTURE & COMMERCE MAGAZINE',
    year: '2026',
    summary: 'Editorial publishing engine spanning corporate print magazines, founder essays, and synchronized social feed stacks.',
    challenge: 'Social channels felt disconnected from the depth of Forma’s craft and retail partnerships.',
    solution: 'Designed a single flagship editorial calendar feeding quarterly print issues, SEO pillar articles, and modular carousel templates.',
    deliverables: ['Quarterly Magazine Design', 'Editorial Calendar', '5-Format Social Feed Stack', 'Brand Copy Playbook'],
    metrics: ['42K Organic Monthly Readers', '5x Weekly Publishing Consistency'],
    accent: 'white',
  },
  {
    id: 'verve-reach',
    category: 'REACH',
    client: 'VERVE ROASTERY',
    title: 'LOCAL DISCOVERY + CREATOR LAUNCH ENGINE',
    year: '2026',
    summary: 'Full-funnel distribution combining Google Business Profile dominance, 28 local creators, and performance media.',
    challenge: 'High foot-traffic neighborhoods had zero search visibility for their new flagship locations.',
    solution: 'Synced GMB local optimization with creator tasting drops and geo-targeted paid creative sprints.',
    deliverables: ['GMB & Local SEO Overhaul', '28-Creator Seeding Sprint', 'PR Launch Placements', 'Meta + Search Ads'],
    metrics: ['Top-3 Map Pack Across 4 Zones', '2.8x Launch Month Footfall'],
    accent: 'cream',
  },
  {
    id: 'solis-whatsapp',
    category: 'AUTOMATION',
    client: 'SOLIS CLINIC GROUP',
    title: '24/7 WHATSAPP TRIAGE & CRM PIPELINE',
    year: '2026',
    summary: 'Automated WhatsApp qualification journey wired into CRM nodes and instant appointment routing.',
    challenge: 'Over 40% of ad-driven leads went cold waiting 6+ hours for manual front-desk replies.',
    solution: 'Deployed an automated WhatsApp conversation map with conditional lead scoring and live CRM webhook synchronization.',
    deliverables: ['WhatsApp Journey Map', 'Trigger Logic Engine', 'CRM Webhook Integration', 'Response Flow Templates'],
    metrics: ['<12s First Response Time', '+48% Lead-to-Booking Rate'],
    accent: 'dark',
  },
  {
    id: 'atelier-personal',
    category: 'BRAND',
    client: 'RAO & PARTNERS',
    title: 'EXECUTIVE PERSONAL BRAND & CASE DECKS',
    year: '2026',
    summary: 'Distinctive advisory brand identity, thought-leadership templates, and private deal-room portfolio experience.',
    challenge: 'Senior partners needed cohesive authority across LinkedIn, speaking engagements, and client pitch materials.',
    solution: 'Crafted individual visual signatures inside one unified firm manual with modular case-study builders.',
    deliverables: ['Partner Bio Architecture', 'Pitch & Case Study System', 'Social Authority Templates'],
    metrics: ['100% Partner Adoption', '2.4x Speaking Invitations'],
    accent: 'white',
  },
];

export interface CommunityEvent {
  id: string;
  date: string;
  time: string;
  format: string;
  title: string;
  subtitle: string;
  capacity: string;
  topics: string[];
  status: string;
}

export const JAN_EVENTS: CommunityEvent[] = [
  {
    id: 'jan-mixer',
    date: 'JAN 11, 2027',
    time: '6:30 PM – 9:30 PM',
    format: 'IN-PERSON · COMMUNITY MIXER',
    title: 'NO-MANUAL NIGHTS: FOUNDERS & CREATIVES',
    subtitle: 'An unfiltered evening for founders, designers, writers, and builders tearing down how modern brands actually grow.',
    capacity: '60 SEATS · CURATED RSVP',
    topics: ['Brand Positioning Critiques', 'Live Portfolio Reviews', 'Community Networking'],
    status: 'OPENING JANUARY',
  },
  {
    id: 'jan-weblab',
    date: 'JAN 18, 2027',
    time: '11:00 AM – 2:00 PM',
    format: 'HANDS-ON WORKSHOP · WEB LAB',
    title: 'SYSTEMS STUDIO: BRAND TO LIVE CODE',
    subtitle: 'Build a sharp personal brand architecture, structure it for AI & search discovery, and ship a fast interactive web page in one session.',
    capacity: '35 SEATS · HANDS-ON',
    topics: ['Identity Grids', 'AI Answer Engine Structure', 'Interactive Static Web'],
    status: 'OPENING JANUARY',
  },
  {
    id: 'jan-automation',
    date: 'JAN 25, 2027',
    time: '5:00 PM – 7:30 PM',
    format: 'LIVE DEMO + Q&A · GROWTH',
    title: 'WHATSAPP + AUTOMATION FOR SMALL TEAMS',
    subtitle: 'Practical walkthrough of automated lead capture, WhatsApp conversion flows, and zero-leakage CRM triggers without bloated tools.',
    capacity: '80 SEATS · HYBRID',
    topics: ['WhatsApp Journey Maps', 'CRM Trigger Logic', '24/7 Conversion Flows'],
    status: 'OPENING JANUARY',
  },
];

export const CONTACT_CHANNELS = [
  {
    label: 'NEW BUSINESS & BRIEFS',
    value: 'HELLO@LEVEL21.AGENCY',
    note: 'DIRECT FOUNDER & STRATEGY DESK · 24H RESPONSE',
  },
  {
    label: 'WHATSAPP AUTOMATION DESK',
    value: '+1 (000) LEVEL-21',
    note: 'INSTANT PROJECT QUALIFICATION & DECK DISPATCH',
  },
  {
    label: 'STUDIO PRESENCE',
    value: 'GLOBAL / REMOTE + ON-SITE PRODUCTION',
    note: 'BRAND · CONTENT · REACH · WEB LAB · AUTOMATION',
  },
];
