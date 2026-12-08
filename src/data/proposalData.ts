export const proposalOverviewCards = [
  {
    label: "One-Time Development",
    value: "₹33,000",
    note: "Special offered project fee (50% advance, 50% on launch)",
  },
  {
    label: "Monthly Maintenance",
    value: "₹6,000",
    note: "Monitoring, updates & up to 8 support hrs/month",
  },
  {
    label: "Est. Monthly Infrastructure",
    value: "₹8,101",
    note: "Direct third-party hosting, DB, video & live tools",
  },
  {
    label: "Est. First-Year Investment",
    value: "₹2,23,455",
    note: "Planning estimate for ~100 active students incl. contingency",
  },
];

export const developmentScopeModules = [
  "Custom responsive website",
  "Student registration and authentication",
  "Student dashboard",
  "Teacher dashboard",
  "Admin dashboard",
  "Course management",
  "Batch management",
  "Recorded lecture integration",
  "Live class integration",
  "Online test series",
  "Study material management",
  "Payment gateway integration",
  "Notifications",
  "Learning progress tracking",
  "Basic video access protection",
  "Security configuration",
  "Testing and deployment",
];

export interface InfraCostRow {
  service: string;
  provider: string;
  estimatedCost: string;
  billing: string;
}

export const infrastructureTableRows: InfraCostRow[] = [
  { service: "Domain", provider: "Domain registrar", estimatedCost: "₹1,500", billing: "Yearly" },
  { service: "Website hosting", provider: "Vercel Pro", estimatedCost: "₹1,860", billing: "Monthly" },
  { service: "Database and authentication", provider: "Supabase Pro", estimatedCost: "₹2,325", billing: "Monthly" },
  { service: "Video storage", provider: "Bunny Stream", estimatedCost: "₹93", billing: "Monthly estimate" },
  { service: "Video streaming bandwidth", provider: "Bunny Stream", estimatedCost: "₹2,093", billing: "Monthly estimate" },
  { service: "Live class hosting", provider: "Zoom Pro", estimatedCost: "₹1,580", billing: "Monthly" },
  { service: "Business email", provider: "Zoho Mail", estimatedCost: "₹150", billing: "Monthly" },
  { service: "Additional tools allowance", provider: "Various", estimatedCost: "Included in contingency", billing: "Variable" },
  { service: "SSL certificate", provider: "Vercel", estimatedCost: "Free", billing: "Included" },
  { service: "DNS and basic security", provider: "Cloudflare", estimatedCost: "Free", billing: "Included" },
  { service: "Transactional emails", provider: "Resend", estimatedCost: "Free initially", billing: "Usage-based" },
  { service: "Error monitoring", provider: "Sentry", estimatedCost: "Free initially", billing: "Usage-based" },
  { service: "Analytics", provider: "Google Analytics", estimatedCost: "Free", billing: "Included" },
  { service: "Payment gateway", provider: "Razorpay", estimatedCost: "2% + applicable GST", billing: "Per transaction" },
];

export const maintenanceInclusions = [
  "Website monitoring",
  "Technical troubleshooting",
  "Bug fixes",
  "Security updates",
  "Database monitoring",
  "Backup verification",
  "Third-party integration maintenance",
  "Minor content and UI modifications",
  "Website performance checks",
  "Up to eight developer support hours per month",
];

export const roadmapPhases = [
  {
    phase: "Phase 1",
    title: "Planning and UI/UX Design",
    window: "Weeks 1 – 2",
    items: [
      "Requirement finalization",
      "Branding & visual identity setup",
      "Website structure & user flow sign-off",
    ],
  },
  {
    phase: "Phase 2",
    title: "Core Platform Development",
    window: "Weeks 2 – 5",
    items: [
      "Authentication & role access",
      "Student dashboard",
      "Teacher and admin dashboards",
      "Course and batch management",
    ],
  },
  {
    phase: "Phase 3",
    title: "Learning and Payment Integrations",
    window: "Weeks 5 – 6",
    items: [
      "Recorded lectures (Bunny Stream)",
      "Live classes (Zoom / streaming provider)",
      "Online test series engine",
      "Razorpay payment gateway integration",
    ],
  },
  {
    phase: "Phase 4",
    title: "Testing and Launch",
    window: "Weeks 6 – 8",
    items: [
      "Security testing",
      "Responsive cross-device testing",
      "Client review & UAT",
      "Production deployment & admin training",
    ],
  },
];

export const futureExpansionItems = [
  { title: "Android application", category: "Mobile Apps" },
  { title: "iOS application", category: "Mobile Apps" },
  { title: "Advanced digital rights management", category: "Security" },
  { title: "AI doubt-solving assistant", category: "AI Learning" },
  { title: "Parent dashboard", category: "Engagement" },
  { title: "Advanced attendance tracking", category: "Operations" },
  { title: "Automated certificates", category: "Engagement" },
  { title: "Referral system", category: "Growth" },
  { title: "Advanced analytics", category: "Intelligence" },
  { title: "Multi-branch coaching management", category: "Scale" },
];

export const commercialTermsList = [
  "Development fee: ₹33,000 (offered project fee for the agreed initial scope).",
  "Advance payment: ₹16,500 (50% due at project kickoff).",
  "Final deployment payment: ₹16,500 (50% due upon successful production deployment).",
  "Monthly maintenance: ₹6,000 per month commencing after production deployment.",
  "All third-party subscriptions are registered under the client's ownership and paid directly by the client.",
  "Domain ownership is retained 100% by the client.",
  "Source code handover occurs after full development payment, subject to agreed terms.",
  "Major feature additions, redesigns, or new applications require separate approval and quotation.",
  "Applicable taxes (such as GST) are excluded unless expressly stated.",
  "Video storage and streaming bandwidth are billed by the provider according to actual usage.",
  "Teaching equipment, studio hardware, faculty salaries, and marketing expenses are excluded.",
  "Uploading videos/files/documents and live-class or post-class admin/technical support are handled by the client (or via separate staff/negotiated engagement) and are excluded from monthly maintenance.",
  "Final functionality and delivery schedule are subject to written scope approval.",
];
