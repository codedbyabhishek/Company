export const stats = [
  { value: "70+", label: "Countries with global engagements" },
  { value: "4.8M+", label: "Automation hours delivered last year" },
  { value: "96%", label: "Client retention across strategic programs" },
  { value: "45", label: "Innovation labs focused on sustainability and AI" },
];

export const industries = [
  { slug: "banking", title: "Banking", description: "Digital banking transformation and financial services tech" },
  { slug: "capital-markets", title: "Capital Markets", description: "Solutions for trading, risk, and market infrastructure" },
  { slug: "cpg", title: "Consumer Packaged Goods & Distribution", description: "Supply chain visibility and intelligent retail operations" },
  { slug: "communications", title: "Communications, Media & Information Services", description: "Telecom and media platforms for subscriber experience" },
  { slug: "education", title: "Education", description: "EdTech platforms and learning engagement solutions" },
  { slug: "energy", title: "Energy, Resources & Utilities", description: "Smart grid management and sustainability programs" },
  { slug: "healthcare", title: "Healthcare", description: "Digital health and patient experience modernization" },
  { slug: "high-tech", title: "High Tech", description: "Technology industry-specific engineering and support" },
  { slug: "insurance", title: "Insurance", description: "InsurTech, claims automation, and underwriting intelligence" },
  { slug: "life-sciences", title: "Life Sciences", description: "Pharma, biotech, and clinical data solutions" },
  { slug: "manufacturing", title: "Manufacturing", description: "Industry 4.0, automation, and smart factories" },
  { slug: "public-services", title: "Public Services", description: "Digital government services and citizen journeys" },
  { slug: "retail", title: "Retail", description: "Omnichannel and AI-driven retail ecosystems" },
  { slug: "travel-logistics", title: "Travel & Logistics", description: "Digital platforms for airlines, shipping, and logistics" },
];

export const services = [
  { slug: "ai-data", title: "AI & Data Analytics", description: "AI strategy, machine learning, and data platform engineering" },
  { slug: "cloud", title: "Cloud", description: "Cloud migration, architecture, and operations management" },
  { slug: "cognitive-operations", title: "Cognitive Business Operations", description: "Intelligent automation and digital operations" },
  { slug: "consulting", title: "Consulting", description: "Business strategy and digital transformation advisory" },
  { slug: "cybersecurity", title: "Cybersecurity", description: "Threat management, compliance, and resilience services" },
  { slug: "enterprise-solutions", title: "Enterprise Solutions", description: "ERP deployments, platforms, and support" },
  { slug: "industrial-autonomy", title: "Industrial Autonomy & Engineering", description: "IoT, engineering services, and automation" },
  { slug: "network-solutions", title: "Network Solutions & Services", description: "Telecom network design, orchestration, and AIops" },
  { slug: "sustainability", title: "Sustainability Services", description: "Carbon neutrality, ESG programs, and green spend optimization" },
  { slug: "interactive", title: "Digital Experience", description: "Experience design, marketing tech, and commerce platforms" },
];

const productDetail = (slug: string, title: string, desc: string) => ({ slug, title, description: desc });
export const products = [
  productDetail("add", "ADD™", "Life sciences data and analytics foundation"),
  productDetail("bancs", "BANCS™", "Core banking platform with composable microservices"),
  productDetail("bfsi-platforms", "BFSI Platforms", "Suite of banking, finance, and insurance apps"),
  productDetail("chroma", "CHROMA™", "Supply chain, retail, and manufacturing visibility"),
  productDetail("customer-intelligence", "Customer Intelligence & Insights™", "AI-driven customer analytics"),
  productDetail("erp-on-cloud", "ERP on Cloud", "SAP modernization and cloud-native ERP"),
  productDetail("ignio", "ignio™", "AI-driven IT operations automation"),
  productDetail("ion", "iON™", "Digital learning and assessment platform"),
  productDetail("hobs", "HOBS™", "Order and billing for communications providers"),
  productDetail("urban-exchange", "Intelligent Urban Exchange™", "Smart city platform"),
  productDetail("omnistore", "OmniStore™", "Unified commerce and retail platform"),
  productDetail("optumera", "Optumera™", "AI merchandising and pricing"),
  productDetail("tap", "Tap™", "Digital banking engagement platform"),
  productDetail("quartz", "Quartz™", "Distributed ledger and blockchain solutions"),
  productDetail("twinx", "TwinX™", "Digital twin for engineering and operations"),
  productDetail("mastercraft", "MasterCraft™", "DevOps, modernization, and automation toolkit"),
  productDetail("jile", "Jile™", "Agile project management platform"),
  productDetail("digibolt", "DigiBOLT™", "Digital transformation accelerator for SMBs"),
  productDetail("ai-wisdomnext", "AI WisdomNext™", "Enterprise generative AI adoption platform"),
];

export const research = [
  { title: "Research", summary: "Scientific and innovation research programs" },
  { title: "Innovation Ecosystem", summary: "Connect startups, academia, and enterprises" },
];

export const whoWeAre = [
  { title: "About Us", summary: "Vision, mission, and aspirations" },
  { title: "Brand", summary: "Identity, positioning, and story" },
  { title: "Leadership", summary: "Executive team and board profiles" },
  { title: "Community", summary: "CSR programs and global impact" },
  { title: "Sustainability", summary: "Carbon neutrality and green initiatives" },
  { title: "Inclusion", summary: "Diversity, equity, and inclusion programs" },
  { title: "Values", summary: "Core principles guiding the team" },
  { title: "Alliances", summary: "Strategic partners and integrations" },
];

export const insightsHub = [
  { title: "Insights Hub", summary: "All thought leadership" },
  { title: "Customer Stories", summary: "Transformation case studies" },
  { title: "Events", summary: "Upcoming and past conferences" },
  { title: "Analyst Recognition", summary: "Industry analyst rankings" },
  { title: "Global Studies", summary: "Research reports on trends" },
];

export const careersHub = [
  { title: "Global Careers", summary: "Overview with regional links" },
  { title: "India Careers", summary: "Local programs and job listings" },
  { title: "Country-specific", summary: "Portals for Americas, Europe, Asia-Pacific, Middle East & Africa" },
];

export const newsroom = [
  { title: "Press Releases", summary: "Official announcements and milestones" },
  { title: "News Alerts", summary: "Media coverage and updates" },
  { title: "Media Kit", summary: "Logos, bios, and brand assets" },
];

export const investors = [
  { title: "Investor Relations", summary: "Financial and governance hub" },
  { title: "Management Commentary", summary: "Quarterly and annual statements" },
  { title: "Financial Statements", summary: "Earnings and data" },
  { title: "Corporate Actions", summary: "Dividends, buybacks, shareholder events" },
  { title: "ESG Environment", summary: "Sustainability performance" },
  { title: "ESG Social", summary: "Social impact reporting" },
  { title: "Corporate Governance", summary: "Board and policy details" },
  { title: "Stock Information", summary: "Listing details" },
  { title: "Subsidiaries", summary: "Group companies overview" },
  { title: "Investor FAQs", summary: "Common shareholder questions" },
  { title: "eTDS Portal", summary: "Tax deduction at source tool" },
];

export const contactChannels = [
  { title: "Request Services", summary: "Business inquiry form" },
  { title: "Investor Information", summary: "Investor relations contacts" },
  { title: "Media Contacts", summary: "Press and PR line" },
  { title: "Analyst Relations", summary: "Industry analyst outreach" },
  { title: "CSR Contact", summary: "Social responsibility queries" },
  { title: "Partnerships", summary: "Business or technology partnerships" },
  { title: "Website Feedback", summary: "Report issues or suggestions" },
];

export const legalPages = [
  { title: "Privacy Notice", summary: "How data is collected and managed" },
  { title: "Cookie Policy", summary: "Tracking cookies used" },
  { title: "Accessibility", summary: "Commitment to accessibility" },
  { title: "Disclaimer", summary: "Legal limitations" },
  { title: "Security Policy", summary: "Information security practices" },
  { title: "California Notice", summary: "State-specific privacy rights" },
];
