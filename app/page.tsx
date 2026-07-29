"use client";

import { FormEvent, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  BriefcaseBusiness,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  LineChart,
  Mail,
  MapPin,
  Megaphone,
  Menu,
  MessageSquareText,
  PenTool,
  Phone,
  PieChart,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  UsersRound,
  WandSparkles,
  Workflow,
  X,
} from "lucide-react";

type FormState = "idle" | "loading" | "success" | "error";

const navItems = [
  ["Home", "top"],
  ["About", "about"],
  ["Services", "services"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Process", "process"],
  ["Contact", "contact"],
];

const highlights = [
  ["AI-Powered Strategies", BrainCircuit],
  ["Business Growth Focus", Target],
  ["Data-Driven Decisions", LineChart],
  ["Personalized Consultation", MessageSquareText],
];

const services = [
  {
    title: "AI Marketing Strategy",
    icon: BrainCircuit,
    text: "Develop customized AI-powered marketing plans based on business goals, audience needs, and market opportunities.",
  },
  {
    title: "Meta Ads Management",
    icon: Megaphone,
    text: "Plan, create, manage, and optimize Facebook and Instagram advertising campaigns.",
  },
  {
    title: "Social Media Marketing",
    icon: UsersRound,
    text: "Develop content strategies that help businesses build awareness, engagement, and customer relationships.",
  },
  {
    title: "AI Content Creation",
    icon: PenTool,
    text: "Use artificial intelligence to support content research, copywriting, social media posts, advertisements, and campaign ideas.",
  },
  {
    title: "Marketing Automation",
    icon: Workflow,
    text: "Help businesses automate repetitive marketing tasks, customer follow-ups, lead nurturing, and communication.",
  },
  {
    title: "Digital Marketing Consultation",
    icon: MessageSquareText,
    text: "Provide practical marketing advice, campaign reviews, business growth strategies, and personalized recommendations.",
  },
  {
    title: "Customer Research",
    icon: Search,
    text: "Create customer profiles, identify audience pain points, understand buying behavior, and improve targeting.",
  },
  {
    title: "Campaign Analysis",
    icon: BarChart3,
    text: "Review marketing performance, identify improvement opportunities, and provide data-driven recommendations.",
  },
];

const skills = [
  "AI Marketing",
  "Digital Marketing Strategy",
  "Meta Advertising",
  "Social Media Marketing",
  "Content Marketing",
  "Copywriting",
  "Customer Research",
  "Lead Generation",
  "Marketing Automation",
  "Campaign Optimization",
  "Analytics and Reporting",
  "Prompt Engineering",
  "Brand Positioning",
  "Conversion Strategy",
];

const tools = [
  "ChatGPT",
  "Meta Ads Manager",
  "Google Analytics",
  "Canva",
  "Notion",
  "WordPress",
  "Google Search Console",
  "Email Marketing Tools",
];

const projects = [
  {
    title: "AI-Powered Social Media Strategy",
    category: "Concept Project",
    problem: "A growing business needs a consistent content system that speaks to the right audience without wasting team time.",
    strategy: "Created an AI-assisted content strategy for audience research, content pillars, weekly planning, and campaign messaging.",
    tools: "ChatGPT, Canva, Notion",
    result: "Expected result: clearer posting rhythm, better audience targeting, and easier content production.",
    icon: WandSparkles,
  },
  {
    title: "Meta Ads Campaign Plan",
    category: "Concept Project",
    problem: "A small business wants a structured advertising plan focused on lead generation and customer acquisition.",
    strategy: "Developed campaign objectives, audience groups, creative angles, budget structure, and testing recommendations.",
    tools: "Meta Ads Manager, Google Analytics",
    result: "Expected result: a cleaner campaign launch plan with measurable learning goals.",
    icon: PieChart,
  },
  {
    title: "Customer Avatar Research",
    category: "Concept Project",
    problem: "A business needs to understand customer goals, pain points, buying behavior, and preferred platforms before launching campaigns.",
    strategy: "Prepared an ideal customer profile with audience language, decision triggers, objections, and channel recommendations.",
    tools: "ChatGPT, Google Search, Notion",
    result: "Expected result: sharper messaging and more relevant campaign targeting.",
    icon: ClipboardCheck,
  },
];

const process = [
  ["Discovery Call", "Understand the business, goals, current marketing, customers, and practical constraints."],
  ["Business and Audience Research", "Study the market, customer behavior, offers, channels, and opportunities for AI support."],
  ["Strategy Development", "Create a focused plan for campaigns, content, automation, measurement, and next actions."],
  ["Campaign Implementation", "Set up the agreed marketing assets, workflows, ads, content systems, and reporting structure."],
  ["Analysis and Optimization", "Review performance, identify improvements, and keep refining based on real signals."],
];

const reasons = [
  "Personalized marketing strategies",
  "AI-supported research and content",
  "Clear and honest communication",
  "Business-focused recommendations",
  "Simple explanations",
  "Continuous learning and improvement",
  "Practical solutions for small and growing businesses",
];

const serviceOptions = [
  "AI Marketing Strategy",
  "Meta Ads Management",
  "Social Media Marketing",
  "AI Content Creation",
  "Marketing Automation",
  "Marketing Consultation",
  "Other",
];

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="section-heading">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  );
}

function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setMessage("");

    const form = event.currentTarget;
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    const data = (await response.json()) as { message?: string };

    if (!response.ok) {
      setState("error");
      setMessage(data.message || "Please check the form and try again.");
      return;
    }

    setState("success");
    setMessage(data.message || "Thank you. Your message has been received.");
    form.reset();
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <input className="honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label>
        Full name
        <input name="name" type="text" autoComplete="name" required placeholder="Your full name" />
      </label>
      <label>
        Email address
        <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
      </label>
      <label>
        Phone number
        <input name="phone" type="tel" autoComplete="tel" placeholder="9813815784" />
      </label>
      <label>
        Company name
        <input name="company" type="text" autoComplete="organization" placeholder="Company or project" />
      </label>
      <label>
        Service needed
        <select name="service" required defaultValue="">
          <option value="" disabled>
            Select a service
          </option>
          {serviceOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
      <label>
        Estimated budget
        <input name="budget" type="text" placeholder="Example: NPR 50,000" />
      </label>
      <label className="full">
        Message
        <textarea name="message" rows={5} required placeholder="Tell me about your business goals and what you want to improve." />
      </label>
      {message ? (
        <p className={`form-message ${state === "error" ? "error" : "success"}`} role="status">
          {state === "success" ? <CheckCircle2 size={18} /> : <ShieldCheck size={18} />}
          {message}
        </p>
      ) : null}
      <button className="button primary full" type="submit" disabled={state === "loading"}>
        {state === "loading" ? "Sending..." : "Submit Inquiry"} <Send size={17} />
      </button>
    </form>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const year = new Date().getFullYear();

  return (
    <main id="top">
      <header className="site-header">
        <nav className="shell nav" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="Bhim Tamang home">
            <span className="brand-mark">BT</span>
            <span>Bhim Tamang</span>
          </a>
          <button
            className="menu-button"
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>
              Book a Consultation <CalendarCheck size={16} />
            </a>
          </div>
        </nav>
      </header>

      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="availability">
            <span /> Available for Marketing Projects and Consultation
          </span>
          <h1 id="hero-title">Helping Businesses Grow Smarter with AI-Powered Marketing</h1>
          <p>
            I am Bhim Tamang, an AI Marketing Expert and Consultant. I help businesses use artificial intelligence, digital
            marketing strategies, automation, and data-driven campaigns to attract customers and achieve sustainable growth.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#services">
              View My Services <ArrowRight size={18} />
            </a>
            <a className="button secondary" href="#contact">
              Contact Me <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-label="AI marketing analytics visual">
          <div className="network-grid" />
          <div className="ai-core">
            <BrainCircuit size={58} />
          </div>
          <div className="dash-card card-a">
            <span>Audience Signal</span>
            <strong>Research ready</strong>
            <i />
          </div>
          <div className="dash-card card-b">
            <span>Campaign Flow</span>
            <strong>Strategy - Ads - Automation</strong>
          </div>
          <div className="dash-card card-c">
            <span>Growth Focus</span>
            <div className="bars">
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section shell">
        <SectionHeading eyebrow="About Me" title="Practical AI marketing for small and growing businesses." />
        <div className="about-grid">
          <div className="about-copy">
            <p>
              I am Bhim Tamang, an AI Marketing Expert and Consultant based in Kispang-2. I help businesses improve their
              digital presence by combining modern marketing strategies with artificial intelligence.
            </p>
            <p>
              My focus is on creating practical, data-driven, and results-oriented marketing solutions. I support businesses
              with AI-powered content, advertising strategies, customer targeting, automation, social media marketing, and
              digital growth planning.
            </p>
            <p>My goal is to make advanced marketing tools simple, accessible, and useful for every business.</p>
          </div>
          <div className="highlight-grid">
            {highlights.map(([title, Icon]) => (
              <article className="highlight-card" key={title as string}>
                <Icon size={24} />
                <h3>{title as string}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="section services-band">
        <div className="shell">
          <SectionHeading
            eyebrow="Services"
            title="Focused marketing support for clearer growth."
            text="Choose a focused service or start with a consultation to identify the highest-value next step."
          />
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <service.icon size={28} />
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <a href="#contact">
                  Learn More <ArrowUpRight size={16} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="section shell">
        <SectionHeading
          eyebrow="Skills and Tools"
          title="A practical toolkit for strategy, content, ads, and automation."
          text="No inflated percentages. Just the core capabilities and platforms that support modern marketing work."
        />
        <div className="skills-layout">
          <div className="badge-grid">
            {skills.map((skill) => (
              <span className="skill-badge" key={skill}>
                <Sparkles size={15} /> {skill}
              </span>
            ))}
          </div>
          <div className="tools-panel">
            <h3>Tools Area</h3>
            <div>
              {tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="section shell">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Concept project cards ready for real case studies."
          text="These are sample projects only. Real client names, testimonials, and performance results can be added when available."
        />
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className={`project-visual project-${index + 1}`}>
                <project.icon size={42} />
                <span>{project.category}</span>
              </div>
              <div className="project-body">
                <span>{project.category}</span>
                <h3>{project.title}</h3>
                <p><strong>Problem:</strong> {project.problem}</p>
                <p><strong>Strategy:</strong> {project.strategy}</p>
                <p><strong>Tools:</strong> {project.tools}</p>
                <p><strong>Result:</strong> {project.result}</p>
                <a href="#contact">
                  View Case Study <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="process" className="section process-band">
        <div className="shell">
          <SectionHeading eyebrow="Work Process" title="A simple path from first call to measurable improvement." />
          <div className="process-grid">
            {process.map(([title, text], index) => (
              <article className="process-step" key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell why-section">
        <SectionHeading eyebrow="Why Work With Me" title="Clear advice, practical systems, and marketing that stays grounded in business goals." />
        <div className="reason-grid">
          {reasons.map((reason) => (
            <div className="reason-item" key={reason}>
              <CheckCircle2 size={19} />
              <span>{reason}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section shell">
        <SectionHeading
          eyebrow="Testimonials"
          title="Client feedback placeholders."
          text="No fake testimonials are shown. These cards are ready for real quotes when they are available."
        />
        <div className="testimonial-grid">
          {[1, 2, 3].map((item) => (
            <article className="testimonial-card" key={item}>
              <BriefcaseBusiness size={24} />
              <h3>Client testimonials will be added here.</h3>
              <p>Placeholder card for a future client quote, name, role, and project context.</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section shell cta-section">
        <div>
          <span>Consultation</span>
          <h2>Ready to Grow Your Business with Smarter Marketing?</h2>
          <p>Let us discuss your business goals and explore how AI-powered marketing can help you reach the right customers.</p>
        </div>
        <div className="cta-actions">
          <a className="button primary" href="#contact">
            Book a Consultation <CalendarCheck size={18} />
          </a>
          <a className="button secondary" href="mailto:mail.@digitalbhim.com">
            Send an Email <Mail size={18} />
          </a>
        </div>
      </section>

      <section id="contact" className="section contact-band">
        <div className="shell contact-grid">
          <div className="contact-copy">
            <SectionHeading eyebrow="Contact" title="Tell Bhim what you want your marketing to achieve." />
            <div className="contact-list">
              <span><strong>Name:</strong> Bhim Tamang</span>
              <a href="mailto:mail.@digitalbhim.com"><Mail size={18} /> mail.@digitalbhim.com</a>
              <a href="tel:9813815784"><Phone size={18} /> 9813815784</a>
              <span><MapPin size={18} /> Kispang-2</span>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer className="footer">
        <div className="shell footer-grid">
          <div>
            <a className="brand" href="#top">
              <span className="brand-mark">BT</span>
              <span>Bhim Tamang</span>
            </a>
            <p>AI Marketing Expert and Consultant helping businesses grow with smarter strategy, content, automation, and advertising.</p>
          </div>
          <div>
            <h3>Quick Links</h3>
            {navItems.slice(1).map(([label, id]) => (
              <a key={id} href={`#${id}`}>{label}</a>
            ))}
          </div>
          <div>
            <h3>Contact</h3>
            <a href="mailto:mail.@digitalbhim.com">mail.@digitalbhim.com</a>
            <a href="tel:9813815784">9813815784</a>
            <span>Kispang-2</span>
          </div>
          <div>
            <h3>Social</h3>
            <div className="social-row" aria-label="Social media placeholders">
              <a href="#" aria-label="LinkedIn placeholder">in</a>
              <a href="#" aria-label="Facebook placeholder">f</a>
              <a href="#" aria-label="Instagram placeholder">ig</a>
            </div>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms and Conditions</a>
          </div>
        </div>
        <div className="shell footer-bottom">
          <span>&copy; {year} Bhim Tamang. All rights reserved.</span>
          <span>AI Marketing Expert and Consultant</span>
        </div>
      </footer>
    </main>
  );
}
