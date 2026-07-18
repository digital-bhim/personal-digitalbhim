"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useForm } from "react-hook-form";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  BrainCircuit,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Briefcase,
  Camera,
  Code,
  Download,
  Gauge,
  LineChart,
  Mail,
  MapPin,
  Megaphone,
  Menu,
  MessageCircle,
  MousePointerClick,
  Phone,
  Rocket,
  Search,
  Send,
  Sparkles,
  Star,
  Target,
  Sun,
  Moon,
  Users,
  Workflow,
  X,
} from "lucide-react";

type ContactForm = {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
};

const navItems = ["About", "Expertise", "Services", "Portfolio", "Skills", "Blog", "Contact"];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const expertise = [
  { title: "AI Marketing", icon: BrainCircuit, text: "AI-assisted research, positioning, content systems, campaign ideation, and conversion workflows." },
  { title: "Marketing Automation", icon: Workflow, text: "Lead capture, follow-up, segmentation, reporting, and AI workflow automation for lean teams." },
  { title: "Lead Generation", icon: Target, text: "Offers, funnels, forms, and paid acquisition flows built to attract higher-intent prospects." },
  { title: "Meta Ads", icon: Megaphone, text: "Facebook and Instagram ad structures, creative testing, retargeting, and performance optimization." },
  { title: "SEO and Analytics", icon: Search, text: "Search-friendly content, tracking clarity, dashboards, and growth insights leaders can act on." },
  { title: "Business Consultation", icon: Users, text: "Practical strategy sessions that connect AI, marketing, sales, and business goals." },
];

const services = [
  { title: "AI Marketing Consultation", icon: Sparkles, text: "A focused advisory sprint to identify where AI can improve acquisition, conversion, and operations." },
  { title: "AI Business Automation", icon: Bot, text: "Automated workflows for lead handling, customer replies, content production, and internal reporting." },
  { title: "Marketing Strategy", icon: Rocket, text: "A clear growth roadmap covering audience, offer, channels, messaging, funnel, and metrics." },
  { title: "Meta Ads Management", icon: MousePointerClick, text: "Campaign planning, creative testing, audience strategy, conversion tracking, and weekly optimization." },
  { title: "Performance Marketing", icon: Gauge, text: "ROI-focused growth experiments across paid media, landing pages, analytics, and sales handoff." },
  { title: "SEO Optimization", icon: LineChart, text: "Technical, content, and local SEO guidance to build durable organic visibility." },
];

const differentiators = [
  "AI driven",
  "Data focused",
  "ROI oriented",
  "Fast execution",
  "Modern strategy",
  "Transparent reporting",
  "Continuous optimization",
  "Human-first messaging",
];

const projects = [
  {
    name: "AI Lead Engine",
    category: "Lead Generation",
    tech: "AI workflows, Meta Ads, CRM",
    result: "+180% qualified inquiries",
    text: "A future-ready acquisition system for a local service brand, including offer strategy, landing copy, and automated follow-up.",
  },
  {
    name: "Meta Ads Growth Sprint",
    category: "Performance Marketing",
    tech: "Facebook Ads, Instagram Ads, Analytics",
    result: "3.6x campaign ROAS",
    text: "A structured paid social testing sprint with creative angles, audience refinement, and weekly budget optimization.",
  },
  {
    name: "AI Content Workflow",
    category: "Automation",
    tech: "ChatGPT, Notion, Canva",
    result: "12 hours saved weekly",
    text: "A repeatable content production system for planning, writing, editing, designing, and publishing with less manual work.",
  },
];

const projectFilters = ["All", "Lead Generation", "Performance Marketing", "Automation"];

const blogPosts = [
  { title: "Where AI actually helps a small marketing team", date: "June 18, 2026", tag: "AI Strategy", text: "A practical guide to choosing AI workflows that save time and improve decisions." },
  { title: "The simple Meta Ads signal most teams miss", date: "May 29, 2026", tag: "Paid Growth", text: "How to turn campaign data into better creative tests, audiences, and offers." },
  { title: "Build a lead follow-up system that feels human", date: "May 08, 2026", tag: "Automation", text: "A clear framework for responding faster without losing trust or personality." },
];

const skills = [
  ["AI Marketing", 95],
  ["Meta Ads", 92],
  ["Facebook Ads", 91],
  ["Instagram Ads", 90],
  ["Google Analytics", 84],
  ["SEO", 82],
  ["Copywriting", 88],
  ["Marketing Automation", 91],
  ["ChatGPT", 96],
  ["Claude AI", 88],
  ["Gemini AI", 84],
  ["Perplexity", 86],
  ["Canva", 89],
  ["Notion", 85],
  ["Next.js Knowledge", 72],
];

const process = ["Discovery", "Strategy", "Implementation", "Optimization", "Growth"];

const testimonials = [
  { name: "Aarav Shrestha", company: "Himal Growth Lab", review: "Bhim helped us turn scattered marketing activity into a clear AI-powered system. The quality of leads improved within the first month." },
  { name: "Maya Gurung", company: "KTM Retail Co.", review: "The Meta Ads strategy was sharp, practical, and easy to understand. We finally had reporting that made business sense." },
  { name: "Nisha Rai", company: "Local Services Nepal", review: "Our follow-up process became faster and more professional. Bhim combines strategy with hands-on execution beautifully." },
];

const faqs = [
  ["What services do you offer?", "AI marketing consultation, automation, Meta Ads, lead generation, SEO, performance marketing, and digital strategy."],
  ["How can AI improve marketing?", "AI can speed up research, content planning, campaign testing, customer follow-up, reporting, and workflow automation while keeping your message human."],
  ["How do we work together?", "We start with discovery, define the highest-value growth opportunity, build the strategy, implement, measure, and keep optimizing."],
  ["How long does it take?", "Consulting can begin with a single session. Campaigns and automation projects usually need 2 to 6 weeks for a useful first version."],
];

const socialLinks = [
  { label: "LinkedIn", icon: Briefcase, href: "#" },
  { label: "Facebook", icon: Users, href: "#" },
  { label: "Instagram", icon: Camera, href: "#" },
  { label: "GitHub", icon: Code, href: "#" },
  { label: "X", icon: MessageCircle, href: "#" },
];

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightMode, setLightMode] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactForm>();

  function onSubmit(data: ContactForm) {
    const subject = encodeURIComponent(`Consultation inquiry from ${data.name}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "Not provided"}\nCompany: ${data.company || "Not provided"}\n\nMessage:\n${data.message}`,
    );
    window.open(`mailto:mail.@digitalbhim.com?subject=${subject}&body=${body}`, "_self");
    setSent(true);
    reset();
  }

  return (
    <main id="top" className={lightMode ? "light-mode" : ""}>
      <header className="site-header">
        <nav className="shell nav" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="Digital Bhim home">
            <span className="brand-mark">DB</span>
            <span>Digital Bhim</span>
          </a>
          <button className="icon-button menu-toggle" type="button" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          <button className="theme-toggle" type="button" aria-label="Toggle color theme" onClick={() => setLightMode(!lightMode)}>
            {lightMode ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
                {item}
              </a>
            ))}
            <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>
              Book Consultation <ArrowUpRight size={15} />
            </a>
          </div>
        </nav>
      </header>

      <section className="hero shell">
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="status-dot" /> AI Marketing Expert and Consultant
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.05 }}>
            Helping businesses grow faster using AI-powered marketing strategies.
          </motion.h1>
          <motion.p className="hero-lede" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.15 }}>
            Hi, I am Bhim Tamang. I help founders and teams in Nepal and beyond combine AI tools, Meta Ads, automation, analytics, and practical strategy into growth systems that can be measured and improved.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.25 }}>
            <a className="button primary" href="#contact">Hire Me <ArrowRight size={17} /></a>
            <a className="button secondary" href="#contact">Book Consultation <CalendarCheck size={17} /></a>
            <a className="button ghost" href="/Bhim-Tamang-CV.pdf">Download CV <Download size={17} /></a>
          </motion.div>
          <div className="metric-strip" aria-label="Professional highlights">
            <span><strong>AI</strong> strategy</span>
            <span><strong>Meta</strong> ads</span>
            <span><strong>Lead</strong> systems</span>
          </div>
        </div>

        <motion.div className="hero-visual" aria-label="AI marketing dashboard illustration" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.2 }}>
          <div className="aurora aurora-one" />
          <div className="aurora aurora-two" />
          <div className="particle p1" />
          <div className="particle p2" />
          <div className="particle p3" />
          <div className="ai-core">
            <span className="core-ring" />
            <BrainCircuit size={54} />
          </div>
          <div className="glass-card hero-card top-card">
            <span>Pipeline signal</span>
            <strong>94%</strong>
            <div className="mini-chart"><i /><i /><i /><i /><i /></div>
          </div>
          <div className="glass-card hero-card bottom-card">
            <span>AI workflow</span>
            <strong>Lead reply ready</strong>
            <small>Strategy &gt; Ads &gt; Follow-up &gt; Growth</small>
          </div>
        </motion.div>
      </section>

      <section className="trust-band" aria-label="Marketing capabilities">
        <div className="shell trust-row">
          <span>AI Consultation</span>
          <span>Marketing Automation</span>
          <span>Lead Generation</span>
          <span>Meta Ads</span>
          <span>Business Growth</span>
        </div>
      </section>

      <section id="about" className="section shell about-grid">
        <Reveal className="section-kicker">
          <span>01 / About Me</span>
          <h2>AI marketing with a practical business brain.</h2>
        </Reveal>
        <Reveal className="about-panel glass-card">
          <div className="profile-card">
            <div className="profile-orbit"><Sparkles size={30} /></div>
            <h3>Bhim Tamang</h3>
            <p>AI Marketing Expert and AI Marketing Consultant based in Kispang-2, Nepal.</p>
          </div>
          <div className="about-copy">
            <p>
              I help businesses use AI in the places where it actually changes outcomes: sharper strategy, faster execution, better follow-up, cleaner reporting, and campaigns that improve with every signal.
            </p>
            <p>
              My work brings together AI tools, digital strategy, lead generation, Meta Ads, marketing automation, analytics, and business consultation so your marketing feels organized, modern, and built for growth.
            </p>
          </div>
        </Reveal>
      </section>

      <section id="expertise" className="section shell">
        <Reveal className="section-head">
          <span>02 / My Expertise</span>
          <h2>Focused skills for AI-powered growth.</h2>
          <p>Each area is designed to help visitors trust the strategy, understand the value, and take the next step.</p>
        </Reveal>
        <div className="card-grid expertise-grid">
          {expertise.map((item) => (
            <Reveal className="feature-card" key={item.title}>
              <item.icon size={25} />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="services" className="section shell">
        <Reveal className="section-head">
          <span>03 / Services</span>
          <h2>Premium marketing support without the noise.</h2>
          <p>Strategy, systems, and execution for teams that want clearer marketing and faster learning.</p>
        </Reveal>
        <div className="card-grid service-grid">
          {services.map((item) => (
            <Reveal className="service-card glass-card" key={item.title}>
              <div>
                <item.icon size={26} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
              <a href="#contact">Discuss this service <ArrowUpRight size={16} /></a>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section shell why-grid">
        <Reveal className="section-kicker">
          <span>04 / Why Choose Me</span>
          <h2>Built for clarity, speed, and measurable progress.</h2>
        </Reveal>
        <div className="why-list">
          {differentiators.map((item) => (
            <Reveal className="why-item" key={item}>
              <CheckCircle2 size={19} />
              <span>{item}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="portfolio" className="section portfolio-section">
        <div className="shell">
          <Reveal className="section-head">
            <span>05 / Portfolio</span>
            <h2>Project placeholders ready for real results.</h2>
            <p>These cards are prepared so future case studies can be swapped in cleanly as client work is published.</p>
          </Reveal>
          <div className="filter-row" role="group" aria-label="Filter portfolio projects">
              {projectFilters.map((filter) => <button type="button" className={activeFilter === filter ? "active" : ""} onClick={() => setActiveFilter(filter)} key={filter}>{filter}</button>)}
          </div>
          <div className="portfolio-grid">
            {projects.filter((project) => activeFilter === "All" || project.category === activeFilter).map((project, index) => (
              <Reveal className="project-card" key={project.name}>
                <div className={`project-image project-${index + 1}`} role="img" aria-label={`${project.name} project visual`}>
                  <BarChart3 size={38} />
                  <span>{project.category}</span>
                </div>
                <div className="project-body">
                  <span>{project.category}</span>
                  <h3>{project.name}</h3>
                  <p>{project.text}</p>
                  <dl>
                    <div><dt>Technology</dt><dd>{project.tech}</dd></div>
                    <div><dt>Result</dt><dd>{project.result}</dd></div>
                  </dl>
                  <a href="#contact">View Project <ArrowUpRight size={16} /></a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="section shell">
        <Reveal className="section-head">
          <span>06 / Skills</span>
          <h2>A modern toolkit for growth work.</h2>
          <p>AI platforms, advertising channels, creative tools, analytics, and implementation knowledge working together.</p>
        </Reveal>
        <div className="skill-grid">
          {skills.map(([name, level]) => (
            <Reveal className="skill-row" key={name}>
              <div><span>{name}</span><strong>{level}%</strong></div>
              <div className="skill-track"><motion.i initial={{ width: 0 }} whileInView={{ width: `${level}%` }} viewport={{ once: true }} transition={{ duration: 1, ease: "easeOut" }} /></div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section shell process-section">
        <Reveal className="section-kicker">
          <span>07 / Process</span>
          <h2>A clean path from discovery to growth.</h2>
        </Reveal>
        <div className="process-track">
          {process.map((step, index) => (
            <Reveal className="process-step" key={step}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{step}</h3>
              <p>{index === 0 ? "Understand goals, audience, offer, and constraints." : index === 1 ? "Design the sharpest strategy and channel plan." : index === 2 ? "Launch campaigns, automations, pages, and reporting." : index === 3 ? "Read the data and improve the system." : "Scale what works and compound the gains."}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section shell testimonials-section">
        <Reveal className="section-head">
          <span>08 / Testimonials</span>
          <h2>What clients will feel working with Bhim.</h2>
          <p>Sample testimonials are included as polished placeholders until real client quotes are ready.</p>
        </Reveal>
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <Reveal className="testimonial-card glass-card" key={item.name}>
              <div className="stars" aria-label="5 star rating">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div>
              <p>{item.review}</p>
              <div className="person">
                <span>{item.name.split(" ").map((part) => part[0]).join("")}</span>
                <div><strong>{item.name}</strong><small>{item.company}</small></div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section shell faq-section">
        <Reveal className="section-kicker">
          <span>09 / FAQ</span>
          <h2>Questions before we start.</h2>
        </Reveal>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <Reveal className="faq-item" key={question}>
              <button type="button" onClick={() => setActiveFaq(activeFaq === index ? -1 : index)} aria-expanded={activeFaq === index}>
                <span>{question}</span>
                <ChevronDown size={18} />
              </button>
              {activeFaq === index && <p>{answer}</p>}
            </Reveal>
          ))}
        </div>
      </section>

      <section id="blog" className="section shell blog-section">
        <Reveal className="section-head">
          <span>10 / Blog</span>
          <h2>Notes on AI, marketing, and momentum.</h2>
          <p>Short, useful ideas for founders and teams building a more intelligent growth engine.</p>
        </Reveal>
        <div className="blog-grid">
          {blogPosts.map((post) => <Reveal className="blog-card glass-card" key={post.title}>
            <span>{post.tag}</span><small>{post.date}</small><h3>{post.title}</h3><p>{post.text}</p><a href="#contact">Read article <ArrowUpRight size={16} /></a>
          </Reveal>)}
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="shell contact-grid">
          <Reveal className="contact-copy">
            <span>10 / Contact</span>
            <h2>Ready to build a smarter growth system?</h2>
            <p>Send a message for consultation, AI marketing strategy, automation, lead generation, Meta Ads, SEO, or performance marketing support.</p>
            <div className="contact-list">
              <a href="mailto:mail.@digitalbhim.com"><Mail size={18} /> mail.@digitalbhim.com</a>
              <a href="tel:9813815784"><Phone size={18} /> 9813815784</a>
              <span><MapPin size={18} /> Kispang-2, Nepal</span>
            </div>
            <div className="socials" aria-label="Social links">
              {socialLinks.map((item) => (
                <a href={item.href} aria-label={item.label} key={item.label}><item.icon size={18} /></a>
              ))}
            </div>
          </Reveal>
          <Reveal>
            <form className="contact-form glass-card" onSubmit={handleSubmit(onSubmit)}>
              {sent && <p className="form-success"><CheckCircle2 size={18} /> Your email app is ready with the message.</p>}
              <label>Name<input {...register("name", { required: true })} placeholder="Your name" aria-invalid={Boolean(errors.name)} /></label>
              <label>Email<input type="email" {...register("email", { required: true })} placeholder="you@company.com" aria-invalid={Boolean(errors.email)} /></label>
              <label>Phone<input {...register("phone")} placeholder="+977 ..." /></label>
              <label>Company<input {...register("company")} placeholder="Company or project name" /></label>
              <label className="full">Message<textarea {...register("message", { required: true })} rows={5} placeholder="Tell me what you want to improve..." aria-invalid={Boolean(errors.message)} /></label>
              <button className="button primary full" type="submit">Send Message <Send size={17} /></button>
            </form>
          </Reveal>
        </div>
      </section>

      <footer className="footer">
        <div className="shell footer-grid">
          <div>
            <a className="brand" href="#top"><span className="brand-mark">DB</span><span>Digital Bhim</span></a>
            <p>AI marketing expertise for businesses ready to grow with sharper strategy and smarter systems.</p>
          </div>
          <div>
            <h3>Navigation</h3>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#contact">Contact</a>
          </div>
          <div>
            <h3>Services</h3>
            <a href="#services">AI Consultation</a>
            <a href="#services">Meta Ads</a>
            <a href="#services">Lead Generation</a>
            <a href="#services">SEO Optimization</a>
          </div>
          <div>
            <h3>Contact</h3>
            <a href="mailto:mail.@digitalbhim.com">mail.@digitalbhim.com</a>
            <a href="tel:9813815784">9813815784</a>
            <a href="#top" className="back-top">Back To Top <ArrowUpRight size={15} /></a>
          </div>
        </div>
        <div className="shell footer-bottom">
          <span>Copyright 2026 Bhim Tamang. All rights reserved.</span>
          <span>AI Marketing Expert and Consultant</span>
        </div>
      </footer>
    </main>
  );
}
