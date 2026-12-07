export interface PayloadSample {
  id: 'spoofed' | 'verified';
  label: string;
  threatScore: string;
  riskLevel: 'HIGH RISK' | 'SAFE';
  isHighRisk: boolean;
  spfDkim: string;
  extractedVector: string;
  senderHeader: string;
  returnPath: string;
  analysisNote: string;
}

export interface AttackNode {
  id: string;
  step: string;
  title: string;
  shortLabel: string;
  signalType: string;
  riskWeight: string;
  correlation: string;
  actionTaken: string;
  latency: string;
}

export interface PodiumRecord {
  prize: string;
  event: string;
  institution: string;
  year: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  track: string;
  verifyUrl?: string;
}

export type DomainCategoryFilter = 'All' | 'AI' | 'Cybersecurity' | 'FinTech';

export interface CaseStudyItem {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  trackBadge: string;
  period: string;
  organization: string;
  categories: Exclude<DomainCategoryFilter, 'All'>[];
  overview: string;
  architecture: string[];
  metrics: { label: string; value: string }[];
  stack: string[];
  doorId: 'door-01' | 'door-02' | 'door-03';
  externalUrl: string;
  externalLabel: string;
}

export const PROFILE = {
  name: 'VIJAY B',
  brandHandle: 'VIJAY.B // AI & FINSEC',
  statusLabel: 'OPEN FOR ROLES & HACKATHONS',
  availability: 'Available for AI / Data Science Internships & Hackathons · Chennai, India',
  headline: 'AI & data engineering for security, risk & scale.',
  subheadline:
    '3rd-Year B.Tech in Artificial Intelligence & Data Science @ SRM (2028) & BS in Data Science @ IIT Madras.',
  linkedinUrl: 'https://www.linkedin.com/in/vijay-b-053747333/',
  githubUrl: 'https://github.com/vijay07-srm',
  resumePath: '/assets/aistudio/Vijay__SRM__Resume_f4023649.pdf',
  avatarPath: '/assets/aistudio/20260219_110048_aa0eb2f9.jpg',
  location: 'West Tambaram, Chennai — 600048',
};

export interface SkillCategory {
  id: 'frontend' | 'backend' | 'languages' | 'databases' | 'tools';
  index: string;
  label: string;
  focusNote: string;
  items: string[];
}

export const CORE_STACK = [
  'Python',
  'Machine Learning',
  'NLP',
  'FastAPI',
  'Next.js',
  'Microsoft Azure',
  'Git/GitHub',
  'UiPath',
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    index: '01',
    label: 'Frontend',
    focusNote: 'Interactive telemetry UIs, responsive layouts & motion interfaces',
    items: ['React', 'Next.js', 'TailwindCSS', 'HTML', 'CSS'],
  },
  {
    id: 'backend',
    index: '02',
    label: 'Backend',
    focusNote: 'Low-latency APIs, AI/ML inference services & real-time streams',
    items: ['Node.js', 'Express.js', 'Python', 'Java Springboot', 'Firebase', 'WebSocket'],
  },
  {
    id: 'languages',
    index: '03',
    label: 'Languages',
    focusNote: 'Typed application logic, systems programming & data querying',
    items: ['JavaScript', 'TypeScript', 'Java', 'SQL', 'C++'],
  },
  {
    id: 'databases',
    index: '04',
    label: 'Databases',
    focusNote: 'Relational schemas, document stores, ORMs & managed cloud infra',
    items: ['PostgreSQL', 'MongoDB', 'Prisma', 'Aiven', 'AWS'],
  },
  {
    id: 'tools',
    index: '05',
    label: 'Tools',
    focusNote: 'Version control, caching, containerization, edge & CI/CD pipelines',
    items: ['Git', 'Redis', 'Docker', 'Postman', 'Cloudflare', 'CI/CD', 'Kubernetes', 'WebRTC'],
  },
];

export const PODIUM_RECORDS: PodiumRecord[] = [
  {
    prize: '2nd Prize',
    event: 'Hackathon 2K25',
    institution: 'M.A.M. College of Engineering & Technology, Trichy',
    year: '2025',
  },
  {
    prize: '2nd Prize',
    event: 'GENESIS Mini Hack 2025',
    institution: 'The Product House, SRM Group of Institutions',
    year: '2025',
  },
  {
    prize: '2nd Prize',
    event: 'EDXTRA Ideathon 2026',
    institution: 'Sri Sairam Engineering College IEEE',
    year: '2026',
  },
  {
    prize: '3rd Prize',
    event: 'Code & Conquer 2026',
    institution: 'VIT Chennai',
    year: '2026',
  },
];

export const MAILSENTRY_PAYLOADS: Record<'spoofed' | 'verified', PayloadSample> = {
  spoofed: {
    id: 'spoofed',
    label: 'Test 1: Spoofed Bank Header',
    threatScore: '94/100 HIGH RISK',
    riskLevel: 'HIGH RISK',
    isHighRisk: true,
    spfDkim: 'FAIL - Mismatch',
    extractedVector: 'Credential Harvester URL',
    senderHeader: 'alerts@hdfc-verify-kyc[.]com (Display: HDFC Security)',
    returnPath: 'bounce-relay@198.51.100.44.unknown-host.net',
    analysisNote:
      'Homoglyph domain divergence detected between Return-Path and Reply-To headers with urgent KYC credential-capture payload.',
  },
  verified: {
    id: 'verified',
    label: 'Test 2: Verified Domain Email',
    threatScore: '04/100 SAFE',
    riskLevel: 'SAFE',
    isHighRisk: false,
    spfDkim: 'PASS',
    extractedVector: 'None Detected',
    senderHeader: 'statements@hdfcbank.net (Signed DKIM v=1)',
    returnPath: 'bounce@hdfcbank.net (SPF Aligned)',
    analysisNote:
      'Strict DMARC alignment verified, cryptographic DKIM signature intact, and zero anomalous redirect vectors in message body.',
  },
};

export const SCAMTRACE_CHAIN: AttackNode[] = [
  {
    id: 'phishing-sms',
    step: '01',
    title: 'Phishing SMS/URL',
    shortLabel: '1. Phishing SMS/URL',
    signalType: 'NLP Urgency & Shortlink Entropy',
    riskWeight: '0.86 / 1.00',
    correlation: 'Newly registered lookalike domain linked to 14 prior fraud reports',
    actionTaken: 'URL sandboxed & flagged in real-time risk graph',
    latency: '18 ms',
  },
  {
    id: 'mule-recipient',
    step: '02',
    title: 'Mule Recipient Link',
    shortLabel: '2. Mule Recipient Link',
    signalType: 'Recipient Graph Centrality',
    riskWeight: '0.92 / 1.00',
    correlation: 'Beneficiary VPA shares device fingerprint with high-velocity mule cluster',
    actionTaken: 'Attack chain reconstructed across 3 linked transaction hops',
    latency: '24 ms',
  },
  {
    id: 'pre-transfer-block',
    step: '03',
    title: 'Pre-Transfer Block Alert',
    shortLabel: '3. Pre-Transfer Block Alert',
    signalType: 'Composite FinSec Policy Trigger',
    riskWeight: '0.97 / 1.00',
    correlation: 'Chain threshold exceeded prior to UPI/IMPS settlement authorization',
    actionTaken: 'High-severity intervention modal triggered before funds leave account',
    latency: '11 ms',
  },
];

export const LEADERSHIP_ROLES = [
  {
    role: 'Campus Mantri',
    organization: 'GeeksforGeeks',
    description:
      'Serving as campus representative to drive technical learning circles, algorithmic practice, and student developer engagement.',
  },
  {
    role: 'College Ambassador',
    organization: 'Techfest, IIT Bombay',
    description:
      'Led campus outreach, technical competition participation, and cross-institution networking initiatives.',
  },
  {
    role: 'Student Participant',
    organization: 'Google Student Ambassador Program',
    description:
      'Explored student-led technology initiatives, developer community workshops, and collaborative engineering events.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Azure Cosmos DB Fundamentals',
    issuer: 'Microsoft Learn',
    track: 'Cloud Data',
    verifyUrl: 'https://learn.microsoft.com/en-us/users/vijayb-1755/achievements/print/vtc7q5em?tab=tab-plans',
  },
  {
    title: 'Monitoring Java Applications on Azure',
    issuer: 'Microsoft Learn',
    track: 'Cloud Observability',
    verifyUrl: 'https://learn.microsoft.com/en-us/users/vijayb-1755/achievements/print/pg92ymw4?tab=tab-modules',
  },
  {
    title: 'Microsoft 365 Copilot — Communications Use Case',
    issuer: 'Microsoft Learn',
    track: 'Enterprise AI',
    verifyUrl: 'https://learn.microsoft.com/en-us/users/vijayb-1755/achievements/print/zddr6nm2?tab=tab-modules',
  },
  {
    title: 'Career Essentials in GitHub',
    issuer: 'LinkedIn Learning & GitHub',
    track: 'DevOps & VCS',
    verifyUrl:
      'https://www.linkedin.com/learning/certificates/d9a21ea14648a7687f6840296161651869296da36638d38fef559edd14d14ce1?trk=share_certificate',
  },
  {
    title: 'Linux & Git Workshop',
    issuer: 'ACM Student Chapter, VIT Chennai',
    track: 'Systems & Tooling',
    verifyUrl: 'https://vitchennai.acm.org/certificate/',
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'mailsentry-ai',
    indexLabel: '01',
    title: 'MAILSENTRY AI',
    subtitle: 'Email Threat Detection & Forensic Intelligence',
    trackBadge: 'SIH PROTOTYPE · NOV 2026',
    period: 'Nov 2026',
    organization: 'SRM Valliammai Engineering College',
    categories: ['AI', 'Cybersecurity'],
    overview:
      'Real-time email security and forensic inspection platform built for Smart India Hackathon to detect spoofed headers, homoglyph sender domains, and high-urgency phishing payloads before inbox delivery.',
    architecture: [
      'Raw SMTP header parser auditing Return-Path, Reply-To, SPF, and DKIM alignment deltas.',
      'NLP transformer classifier scoring social-engineering urgency and credential-harvest intent.',
      'FastAPI low-latency inference endpoint paired with a Next.js forensic analyst dashboard.',
    ],
    metrics: [
      { label: 'THREAT SCORE', value: '94 / 100 HIGH RISK' },
      { label: 'INFERENCE LATENCY', value: '18 ms · FASTAPI' },
      { label: 'HEADER VERIFICATION', value: 'SPF / DKIM / DMARC' },
    ],
    stack: ['Python', 'Machine Learning', 'NLP', 'FastAPI', 'Next.js', 'Cybersecurity'],
    doorId: 'door-01',
    externalUrl: PROFILE.githubUrl,
    externalLabel: 'View GitHub (@vijay07-srm)',
  },
  {
    id: 'scamtrace-ai',
    indexLabel: '02',
    title: 'SCAMTRACE AI',
    subtitle: 'Scam Detection & Transaction Risk Intelligence',
    trackBadge: 'CSI-VIT CHENNAI ORIGINS 2026',
    period: 'Oct 2026',
    organization: 'FinSec Track · VIT Chennai',
    categories: ['AI', 'Cybersecurity', 'FinTech'],
    overview:
      'FinTech security prototype correlating suspicious SMS/URL lures, payee VPAs, and velocity anomalies into multi-hop attack chain graphs to trigger pre-settlement warnings before funds leave user accounts.',
    architecture: [
      'Signal ingestion layer linking NLP shortlink entropy with newly registered lookalike domains.',
      'Recipient graph centrality scoring exposing shared device fingerprints across mule clusters.',
      'Pre-transfer risk policy gate triggering real-time settlement hold alerts in 11–24 ms.',
    ],
    metrics: [
      { label: 'CHAIN CORRELATION', value: '3-HOP ATTACK GRAPH' },
      { label: 'COMPOSITE SCORE', value: '0.97 / 1.00 RISK' },
      { label: 'EDGE INTERVENTION', value: '11–24 ms' },
    ],
    stack: ['Python', 'Machine Learning', 'FinSec', 'Graph Risk Scoring'],
    doorId: 'door-01',
    externalUrl: PROFILE.githubUrl,
    externalLabel: 'View GitHub (@vijay07-srm)',
  },
  {
    id: 'bofa-global-markets',
    indexLabel: '03',
    title: 'Bank of America Global Markets Simulation',
    subtitle: 'Sales & Trading Analyst Quantitative Workflow',
    trackBadge: 'FINTECH & MARKETS · MARCH 2026',
    period: 'March 2026',
    organization: 'Bank of America (Forage)',
    categories: ['FinTech'],
    overview:
      'Completed institutional global markets analyst simulation covering macroeconomic regime synthesis, cross-asset trade ideation, risk-reward framing, and structured desk communication standards.',
    architecture: [
      'Macroeconomic rate and volatility synthesis across fixed income, equities, and FX desks.',
      'Client trade ideation framing downside risk limits alongside catalyst timelines.',
      'Concise institutional desk briefing formats aligned with live trading workflows.',
    ],
    metrics: [
      { label: 'TRACK', value: 'SALES & TRADING' },
      { label: 'FOCUS', value: 'CROSS-ASSET RISK' },
      { label: 'STATUS', value: 'VERIFIED CERTIFICATE' },
    ],
    stack: ['Quantitative Analysis', 'Macro Synthesis', 'Risk Framing', 'FinTech'],
    doorId: 'door-02',
    externalUrl:
      'https://www.theforage.com/completion-certificates/fMCqmt8qR4G85Puue/rKCBL7y5yKgzDGZmR_fMCqmt8qR4G85Puue_6ae3701b7e089b57255ba81e_1794970161631_completion_certificate.pdf',
    externalLabel: 'Verify Certificate',
  },
  {
    id: 'roasted-media-ops',
    indexLabel: '04',
    title: 'Roasted Media Group Internship',
    subtitle: 'Digital Operations & Cross-Functional Execution',
    trackBadge: 'INDUSTRY EXPERIENCE · MARCH 2026',
    period: 'March 2026',
    organization: 'Roasted Media Group',
    categories: ['AI'],
    overview:
      'Worked across fast-paced digital media operations, owning structured deliverable execution, cross-team communication, and applied operational problem-solving in a live industry environment.',
    architecture: [
      'Structured deliverable tracking across concurrent client and media workflows.',
      'Cross-functional alignment between creative, operations, and technical checkpoints.',
      'Applied process improvements for turnaround speed and execution reliability.',
    ],
    metrics: [
      { label: 'ROLE', value: 'INTERN' },
      { label: 'ENVIRONMENT', value: 'LIVE DIGITAL OPS' },
      { label: 'PERIOD', value: 'MARCH 2026' },
    ],
    stack: ['Workflow Automation', 'Operations', 'Cross-Functional Delivery'],
    doorId: 'door-03',
    externalUrl: PROFILE.linkedinUrl,
    externalLabel: 'View LinkedIn Profile',
  },
];
