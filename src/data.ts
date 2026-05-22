import { Service, CaseStudy, BlogPost, TeamMember, Testimonial, FaqItem, Office } from "./types";

export const servicesData: Service[] = [
  {
    id: "social-media",
    title: "Social Media Blitz",
    shortDesc: "Hyper-targeted campaigns that spark virality, drive engagement, and convert casual scrollers into cult-followers.",
    longDesc: "We go beyond standard posting calendars. IndoAge Hub designs full-funnel organic and paid social strategies across Instagram, TikTok, YouTube, LinkedIN, and X. We leverage viral hooks, dynamic video creatives, and real-time community engagement to scale brand reach by up to 10x.",
    icon: "Share2",
    metrics: "+420% Avg. ROI",
    pillars: ["Paid Social Acquisition", "Influencer Seedings", "Slick Vertical Video Creatives", "Community Cultivation"],
    category: "advertiser"
  },
  {
    id: "affiliate-marketing",
    title: "Performance Affiliate Networks",
    shortDesc: "Risk-free scaling via results-first partnerships. Connect directly with high-volume publishers on a CPA/CPS model.",
    longDesc: "Leverage our proprietary network of elite publishers, influencers, and review platforms. Pay only for confirmed customer acquisitions. We administer, audit, and coordinate full-scale tracking on a cost-per-action architecture, optimizing payouts based on lifetime customer values.",
    icon: "Network",
    metrics: "CPA Reduction of 35%",
    pillars: ["Cost-Per-Action (CPA) Scaling", "Direct Publisher Partnerships", "Dynamic Coupon & Deal Tracking", "Slick RevShare Optimization"],
    category: "publisher"
  },
  {
    id: "precision-seo",
    title: "Precision SEO & Content Engines",
    shortDesc: "Dominate search rankings natively. Turn search engines into predictable high-intent customer acquisition streams.",
    longDesc: "We construct self-reinforcing organic loops. We combine ultra-detailed keyword research, schema markup, technical site performance audits, and high-quality editorial link acquisition to secure top-tier organic real estate that compiles continuous compounds of traffic.",
    icon: "Search",
    metrics: "+1.2M Organic Visitors/Mo",
    pillars: ["Algorithmic Content Engineering", "Technical Core Web Vitals SEO", "Domain Authority Link Building", "Voice & Semantics Search Alignment"],
    category: "publisher"
  },
  {
    id: "display-programmatic",
    title: "Programmatic Display & Native Ads",
    shortDesc: "Reach prospects exactly when they have purchase intent with sleek native placements and AI-optimized ad bids.",
    longDesc: "Your brand deserves premium visual real estate. Utilizing high-end programmatic bidding, we place custom-tailored static, rich-media, and native display units on top-tier global publishing channels, guaranteeing high visibility, zero ad fraud, and highly relevant retargeting grids.",
    icon: "Tv",
    metrics: "12.4B Ad Impressions Delivered",
    pillars: ["Dynamic Retargeting Funnels", "Contextual Native Integration", "Real-Time Ad Bidding (RTB)", "Contextual Brand Safety Audits"],
    category: "advertiser"
  },
  {
    id: "conversion-leads",
    title: "High-Yield Lead Generation",
    shortDesc: "High-intent lead routing for high-ticket services. Tailor-manufactured funnels that align with automated sales streams.",
    longDesc: "We construct conversion pipelines that capture target demographics directly. From custom visual interactive surveys, responsive landing pages, lead qualification filters, and instant CRM API route forwarding, we supply pre-qualified prospects that reduce raw sales friction.",
    icon: "TrendingUp",
    metrics: "94% MQL-to-SQL Conversion",
    pillars: ["Slick Interactive Quiz Landers", "CRM Dynamic Pipeline Ingress", "AISTUDIO Grounded Qualification Filters", "Premium Zero-Party Surveys"],
    category: "advertiser"
  },
  {
    id: "email-marketing",
    title: "Direct email Lifecycle Automations",
    shortDesc: "High-touch hyper-personalized customer nurtures that drive repeat purchases and maximize customer lifetime values (LTV).",
    longDesc: "We craft segmented behavioral pipelines. From instantly-triggered welcome sequences and post-purchase follow-ups to dynamic abandoned cart triggers and exclusive loyalty digests, we keep your subscriber network active, converting static databases into high-rate revenue channels.",
    icon: "MailCheck",
    metrics: "+38% Revenue Sourced from Email",
    pillars: ["Behavioral Automation Flows", "Premium Responsive Multi-Device HTML Templates", "Predictive List Cohort Segmentation", "Direct Inbox Deliverability Audits"],
    category: "both"
  }
];

export const caseStudiesData: CaseStudy[] = [
  {
    id: "redbull-scaling",
    title: "How We Optimized Red Bull's Regional Distribution Ads",
    client: "Century RedBull Regional",
    category: "Paid Acquisition",
    metricLabel: "Conversion Surge",
    metricValue: "+248%",
    image: "/src/assets/images/case_energy_brand_1779444904698.png",
    summary: "Utilized contextual native display and geographic vertical short-videos to drive young adult event signups across European universities, crushing targets by over 3x.",
    challenge: "Friction from traditional media banners that failed to connect with the target demographic. Static landing pages were registering higher bounce rates.",
    solution: "Re-built full-funnel responsive quiz landers containing interactive mini-tests on alertness levels. Embedded customized CTA videos recorded by prominent local campus reps.",
    results: [
      "248% increase in overall signup completions within 4 weeks",
      "Cost-Per-Lead reduced by exactly 41%",
      "Average user interactive page-dwell exceeded 1m 45s",
      "Achieved 14.5M organic social brand impressions during the launch week"
    ]
  },
  {
    id: "saas-launch",
    title: "Scaling SaaS Enterprise Cloud Signups to $12M ARR",
    client: "ApexCloud Platform",
    category: "SEO & Lead Gen",
    metricLabel: "ARR Generated",
    metricValue: "$12M+",
    image: "/src/assets/images/case_saas_cloud_1779444926108.png",
    summary: "Created programmatic semantic hubs and enterprise search engines to target key C-Suite cloud search intent globally.",
    challenge: "Competing in an incredibly saturated enterprise software sector with astronomical CPC rates ($45/click) that were quickly burning through VC capital.",
    solution: "Constructed deep technical content comparisons comparing direct hosting alternatives. Supported pages with schema structure and high-authority publisher backlinks.",
    results: [
      "Secured top-3 rankings on 80+ high-value transactional enterprise keywords",
      "Onboarded over 450+ qualified Fortune 500 demos natively without paid ads",
      "Organic traffic multiplied by 7.5x in less than 9 months",
      "Generated predictable inbound pipelines delivering continuous customer lifetime values"
    ]
  },
  {
    id: "ecom-conversion",
    title: "18.4x Paid Spend ROI for Luxury Watch Reseller",
    client: "Chronos Elite",
    category: "Paid Social",
    metricLabel: "Ad Spend ROI",
    metricValue: "18.4x",
    image: "/src/assets/images/case_luxury_watch_1779444943905.png",
    summary: "Engineered ultra-refined luxury cohort bidding models paired with interactive virtual wrist-try-on ads on vertical mobile videos.",
    challenge: "Extremely long sales cycles and high abandonment. Shoppers were hesitant to complete high-ticket checkouts ($8,000+ average order values) on mobile devices.",
    solution: "Deployed a behavioral multi-step Facebook/Instagram retargeting sequence. Offered personalized personal shopper consultations in custom responsive floating direct messaging widgets.",
    results: [
      "Attained a record 18.4x ROI on spent ad budget across 90 days",
      "94% reduction in VIP shopper cart abandonment rates",
      "Conducted 1,200+ personal text-consults resulting in direct closures",
      "Secured long-term retention contracts worth over $4.2M in annual replenishment value"
    ]
  }
];

export const blogPostsData: BlogPost[] = [
  {
    id: "blog-1",
    title: "Top Social Media Marketing Strategies to Double Your Brand Value in 2026",
    category: "Social Media",
    date: "2026-05-18",
    readTime: "5 min read",
    summary: "As algorithmic vertical feeds undergo complete neural re-indexing, standing out requires programmatic dynamic story structures instead of static copy grids.",
    image: "https://picsum.photos/seed/social/600/400",
    authorName: "Ananya Roy",
    authorRole: "Head of Social Scale",
    authorAvatar: "https://picsum.photos/seed/ananya/100/100",
    likes: 342
  },
  {
    id: "blog-2",
    title: "Digital Marketing vs. Traditional Media: The Ultimate Budget Optimization",
    category: "Ad-Spend",
    date: "2026-05-08",
    readTime: "8 min read",
    summary: "Uncover which platforms truly justify their cost-per-impression. We map modern omnichannel models directly against traditional outdoor/TV networks.",
    image: "https://picsum.photos/seed/vintage/600/400",
    authorName: "Rajeev Singhania",
    authorRole: "Chief Performance Officer",
    authorAvatar: "https://picsum.photos/seed/rajeev/100/100",
    likes: 219
  },
  {
    id: "blog-3",
    title: "Top Digital Marketing Trends to Safeguard Your Inbound Funnels Safely",
    category: "SEO & AI",
    date: "2026-04-17",
    readTime: "6 min read",
    summary: "Generative engines are re-shaping user discovery paths. Learn how to optimize your digital assets for semantic AI scrapers and search indexing pipelines.",
    image: "https://picsum.photos/seed/future/600/400",
    authorName: "Preeti Mehra",
    authorRole: "SEO Director",
    authorAvatar: "https://picsum.photos/seed/preeti/100/100",
    likes: 411
  }
];

export const teamMembersData: TeamMember[] = [
  {
    name: "Ganga Ram Das",
    role: "Founder & Creative Director",
    avatar: "/src/assets/images/Ganga-Ram-Das.jpeg",
    bio: "Ex-Omnicom creative lead. Deeply obsessed with building iconic brands by unifying bold, provocative visual aesthetics with state-of-the-art analytical data.",
    specialty: "Brand Narratives & Disruptive Campaigns",
    linkedin: "https://linkedin.com/in/indoage-hub",
    twitter: "https://twitter.com/indoage"
  },
  {
    name: "Ganga Ram Das",
    role: "Director of Performance Marketing",
    avatar: "/src/assets/images/Ganga-Ram-Das.jpeg",
    bio: "Data-driven scale expert who has successfully optimized over $80M in programmatic media spend across major tech, lifestyle, and quick-commerce brands.",
    specialty: "CPA Reduction & Dynamic Remarketing",
    linkedin: "https://linkedin.com/in/indoage-hub",
    twitter: "https://twitter.com/indoage"
  },
  {
    name: "Ganga Ram Das",
    role: "Head of Publisher Relations & Affiliates",
   avatar: "/src/assets/images/Ganga-Ram-Das.jpeg",
    bio: "Nurtures IndoAge Hub's proprietary network of 12,000+ elite publishers, delivering risk-free acquisition at global scales on the CPA model.",
    specialty: "Strategic Partnerships & High-Volume Syndicating",
    linkedin: "https://linkedin.com/in/indoage-hub",
    twitter: "https://twitter.com/indoage"
  }
];

export const testimonialsData: Testimonial[] = [
  {
    name: "Kabir Mittal",
    role: "VP of Global Growth",
    company: "Zeta Quick-Commerce",
    avatar: "https://picsum.photos/seed/kabir/100/100",
    quote: "IndoAge Hub is not simply an agency; they are absolute growth acceleration partners. They overhauled our social media display ads and scaled our user registrations by over 400% inside 90 days. Their performance models are incredibly clean and highly return-focused.",
    rating: 5
  },
  {
    name: "Meera Sen",
    role: "Chief Executive Officer",
    company: "Veda Organics",
    avatar: "https://picsum.photos/seed/meera/100/100",
    quote: "The direct-to-consumer space represents a brutal battlefield of climbing CACs. Sunita & Vikram developed a gorgeous brand direction paired with programmatic display. Our link acquisitions transformed organic traffic from a slow trickle, into our primary high-margin sales engine.",
    rating: 5
  },
  {
    name: "Steven Vance",
    role: "APAC Regional Marketing Lead",
    company: "Redwood Retail Systems",
    avatar: "https://picsum.photos/seed/steven/100/100",
    quote: "We partnered with Rohan for our Southeast Asia market expansion. IndoAge Hub's lead qualification pipelines delivered highly active enterprise sales prospects. Zero waste, zero vanity metrics. Just absolute transactional velocity.",
    rating: 5
  }
];

export const faqsData: FaqItem[] = [
  {
    question: "What exactly makes IndoAge Hub different from legacy agencies?",
    answer: "We merge stellar, award-style creative brand engineering (Syne typography, cinematic video) with predictive outcome structures (direct CPA targets, programmatic retargeting). Most agency models charge based on flat administrative hours; we orient our structures directly around incremental scale thresholds, and lower lead generation metrics.",
    category: "Onboarding"
  },
  {
    question: "Do you offer risk-free performance and affiliate pricing models?",
    answer: "Yes. For select pre-vetted brands possessing compatible conversion parameters, we can structure performance frameworks on a strict cost-per-action (CPA) structure. This guarantees you are paying specifically for verified conversions, fully aligning our incentives with your ARR and revenue goals.",
    category: "Pricing"
  },
  {
    question: "How do you ensure brand safety and prevent ad click fraud?",
    answer: "We employ deep enterprise-grade diagnostic tools to audit every programmatic impression. We execute dynamic ad placement blocklists, limit contextual listings to tier-1 vetted publisher channels, and cross-examine user action logs to prevent automated bot clicks, preserving your media budgets completely.",
    category: "Technical"
  },
  {
    question: "What is your onboarding timeline to launch our first campaigns?",
    answer: "Our standard sprint-to-launch cycle requires exactly 14 to 21 business days. This involves deep structural brand audits, creative concept design, pixel integration, dashboard assembly, and cohort funnel modeling before pushing live to minimize operational friction.",
    category: "Onboarding"
  }
];

export const officesData: Office[] = [
  {
    city: "Delhi",
    country: "India (HQ)",
    address: "Le Meridien, Windsor Pl, Connaught Place, New Delhi, Delhi 110001, India",
    phone: "+91 98 7654 3210",
    email: "indoage@hub.com",
    hours: "09:00 AM - 06:30 PM (IST)",
    mapEmbedUrl: "Delhi Office"
  },
  {
    city: "London",
    country: "United Kingdom",
    address: "39 Fort Evans Road NE, Slough SL1 1QE, London, UK",
    phone: "+44 738 689 9960",
    email: "london@indoagehub.com",
    hours: "08:30 AM - 05:30 PM (GMT)",
    mapEmbedUrl: "London Creative Studio"
  },
  {
    city: "New York",
    country: "United States",
    address: "Level 16, 250 Greenwich St, World Trade Center, New York, NY 10007",
    phone: "+1 906 232 9023",
    email: "ny@indoagehub.com",
    hours: "09:00 AM - 06:00 PM (EST)",
    mapEmbedUrl: "US Business Center"
  }
];
