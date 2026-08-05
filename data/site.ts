import {
  BarChart3,
  Bot,
  BrainCircuit,
  ClipboardCheck,
  LineChart,
  Mail,
  Megaphone,
  MessageSquareText,
  PenTool,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  UsersRound,
  Workflow,
} from "lucide-react";

export const siteConfig = {
  name: "Bhim Tamang",
  title: "AI Marketing Expert and Consultant",
  email: "mail@digitalbhim.com",
  phone: "9813815784",
  location: "Kispang-2, Nepal",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://digitalbhim.com",
  description:
    "Bhim Tamang helps businesses use AI, digital marketing, content strategy, automation, and data-driven campaigns to grow smarter.",
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/projects" },
  { label: "Process", href: "/#process" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Contact", href: "/contact" },
];

export const trustIndicators = [
  { title: "AI-Powered Strategies", icon: BrainCircuit },
  { title: "Data-Driven Decisions", icon: LineChart },
  { title: "Business Growth Focus", icon: Target },
];

export const services = [
  {
    title: "AI Marketing Strategy",
    slug: "ai-marketing-strategy",
    icon: BrainCircuit,
    description:
      "Develop customized AI-powered marketing plans based on business goals, customer behavior, and market opportunities.",
  },
  {
    title: "Social Media Marketing",
    slug: "social-media-marketing",
    icon: UsersRound,
    description:
      "Create strategies that improve brand awareness, audience engagement, and customer acquisition.",
  },
  {
    title: "Meta Advertising",
    slug: "meta-advertising",
    icon: Megaphone,
    description:
      "Plan and optimize Facebook and Instagram advertising campaigns focused on leads, sales, and measurable results.",
  },
  {
    title: "Content Strategy",
    slug: "content-strategy",
    icon: PenTool,
    description:
      "Develop valuable, audience-focused content ideas for websites, social media, advertising, and email campaigns.",
  },
  {
    title: "Marketing Automation",
    slug: "marketing-automation",
    icon: Workflow,
    description:
      "Help businesses automate repetitive marketing activities, customer communication, lead management, and follow-ups.",
  },
  {
    title: "AI Marketing Consultation",
    slug: "ai-marketing-consultation",
    icon: MessageSquareText,
    description:
      "Provide one-to-one consultation to help business owners select the right AI tools, marketing channels, and growth strategies.",
  },
];

export const skills = [
  "AI Marketing",
  "Digital Marketing Strategy",
  "Meta Ads",
  "Social Media Marketing",
  "Content Marketing",
  "Copywriting",
  "Customer Research",
  "Lead Generation",
  "Marketing Automation",
  "SEO Fundamentals",
  "Email Marketing",
  "Campaign Analysis",
  "Prompt Engineering",
  "Google Analytics",
  "Canva",
  "ChatGPT",
];

export const projects = [
  {
    title: "AI-Powered Lead Generation Strategy",
    slug: "ai-powered-lead-generation-strategy",
    icon: Send,
    label: "Sample case study",
    summary:
      "An editable sample showing how an AI-supported lead generation plan can move from audience research to campaign execution.",
    details: [
      ["Client challenge", "A business needs a reliable way to attract qualified leads without relying on random posting or disconnected campaigns."],
      ["Strategy", "Map customer segments, define conversion offers, create AI-assisted campaign messaging, and align follow-up workflows."],
      ["Tools used", "ChatGPT, Google Analytics, Meta Ads Manager, Canva, email marketing tools."],
      ["Campaign process", "Research audience needs, build message angles, create campaign assets, launch controlled tests, and review response quality."],
      ["Results placeholder", "Replace this placeholder with verified leads, conversion rates, costs, or revenue once genuine results are available."],
      ["Key learning", "Lead quality improves when AI-supported content and automation are guided by clear audience research."],
    ],
  },
  {
    title: "Social Media Growth Campaign",
    slug: "social-media-growth-campaign",
    icon: Sparkles,
    label: "Sample case study",
    summary:
      "An editable sample campaign framework for improving visibility, engagement, and content consistency across social channels.",
    details: [
      ["Business objective", "Build a stronger brand presence and create a practical posting system for long-term audience engagement."],
      ["Target audience", "Business owners and potential buyers grouped by goals, problems, buying stage, and preferred content formats."],
      ["Content strategy", "Use content pillars, educational posts, proof-led posts, short-form ideas, and clear calls to action."],
      ["Campaign implementation", "Plan a weekly content calendar, prepare creative assets, publish consistently, and review engagement signals."],
      ["Results placeholder", "Replace this placeholder with genuine reach, engagement, follower, inquiry, or sales data before publishing claims."],
    ],
  },
  {
    title: "Meta Ads Campaign Optimization",
    slug: "meta-ads-campaign-optimization",
    icon: BarChart3,
    label: "Sample case study",
    summary:
      "An editable sample optimization flow for improving Meta advertising structure, creative testing, and budget allocation.",
    details: [
      ["Initial campaign problem", "Campaigns are running without clear audience structure, creative testing, or meaningful performance review."],
      ["Audience research", "Review existing customers, intent signals, objections, demographics, and message-market fit."],
      ["Creative testing", "Compare angles, offers, copy hooks, visuals, and calls to action using controlled tests."],
      ["Budget optimization", "Shift budget toward stronger signals while protecting learning budgets for fresh audiences and creative concepts."],
      ["Results placeholder", "Replace this placeholder with verified cost per lead, return on ad spend, conversion, or revenue data."],
    ],
  },
];

export const processSteps = [
  ["Discovery Call", "Clarify your business goals, current marketing, customers, offers, and practical constraints."],
  ["Business and Audience Research", "Study your audience, market, current channels, customer behavior, and opportunities for AI support."],
  ["Strategy Development", "Build a practical roadmap for campaigns, content, automation, measurement, and next actions."],
  ["Campaign Implementation", "Create and launch the agreed workflows, content systems, ads, automations, and reporting structure."],
  ["Analysis and Optimization", "Review performance, learn from real signals, and keep improving campaigns over time."],
];

export const reasons = [
  "Personalized marketing strategies",
  "AI-powered tools and modern methods",
  "Clear and honest communication",
  "Focus on measurable business goals",
  "Practical solutions for different budgets",
  "Continuous campaign improvement",
];

export const testimonials = [
  {
    name: "Client name placeholder",
    company: "Company placeholder",
    quote:
      "Sample testimonial placeholder. Replace this with genuine client feedback before publishing public proof.",
  },
  {
    name: "Client name placeholder",
    company: "Company placeholder",
    quote:
      "Sample testimonial placeholder. Replace this with a real comment from a verified client or collaborator.",
  },
  {
    name: "Client name placeholder",
    company: "Company placeholder",
    quote:
      "Sample testimonial placeholder. Add authentic project context and client approval before this goes live.",
  },
];

export const serviceOptions = services.map((service) => service.title).concat("Other");

export const featureIcons = { Bot, ClipboardCheck, Mail, Search, ShieldCheck };
