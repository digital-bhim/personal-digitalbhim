import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bot, CalendarCheck, CheckCircle2, Mail, MapPin, Phone, UserRound } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps, projects, reasons, services, siteConfig, skills, testimonials, trustIndicators } from "@/data/site";

export default function Home() {
  return (
    <>
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="badge">AI Marketing Expert and Consultant</span>
          <span className="availability"><span /> Available for selected projects</span>
          <h1 id="hero-title">Grow Your Business Smarter with AI-Powered Marketing</h1>
          <p>
            I help businesses use artificial intelligence, digital marketing, content strategy, and data-driven campaigns to reach the right audience,
            generate quality leads, and achieve sustainable growth.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="/contact">Book a Free Consultation <CalendarCheck size={18} /></a>
            <Link className="button secondary" href="/projects">View My Work <ArrowRight size={18} /></Link>
          </div>
          <div className="trust-row" aria-label="Trust indicators">
            {trustIndicators.map((item) => (
              <div key={item.title}>
                <item.icon size={18} />
                <span>{item.title}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-visual" aria-label="Abstract AI marketing dashboard graphic">
          <div className="orb-grid" />
          <div className="ai-core"><Bot size={64} /></div>
          <div className="dash-card card-a"><span>Audience Signal</span><strong>Research ready</strong><i /></div>
          <div className="dash-card card-b"><span>Campaign Flow</span><strong>Strategy, content, ads</strong></div>
          <div className="dash-card card-c"><span>Lead Quality</span><div className="bars"><i /><i /><i /><i /></div></div>
        </div>
      </section>

      <Reveal>
      <section id="about" className="section shell">
        <SectionHeading eyebrow="About Me" title="Marketing strategy made practical, modern, and easier to act on." />
        <div className="about-grid">
          <div className="profile-card" aria-label="Professional profile image placeholder">
            <UserRound size={82} />
            <strong>{siteConfig.name}</strong>
            <span>{siteConfig.title}</span>
          </div>
          <div className="about-copy">
            <p>
              My name is Bhim Tamang, and I am an AI Marketing Expert and Consultant. I help businesses understand and use modern marketing
              technology to improve their online presence, connect with customers, and grow more effectively.
            </p>
            <p>
              My approach combines artificial intelligence, creative marketing, audience research, content strategy, automation, and performance
              analysis. I focus on creating practical solutions based on each business&apos;s goals, challenges, and target audience.
            </p>
          </div>
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section id="services" className="section services-band">
        <div className="shell">
          <SectionHeading
            eyebrow="Services"
            title="Clear marketing support for businesses that want smarter growth."
            text="Each service is designed to help business owners choose better channels, stronger messages, and more useful AI workflows."
          />
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.slug}>
                <service.icon size={30} />
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="/services">Learn More <ArrowUpRight size={16} /></a>
              </article>
            ))}
          </div>
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section id="skills" className="section shell">
        <SectionHeading
          eyebrow="Skills and Tools"
          title="A practical toolkit for strategy, campaigns, content, and automation."
          text="No fake percentages. These editable badges show the skills and tools used to support modern marketing work."
        />
        <div className="badge-grid">
          {skills.map((skill) => <span className="skill-badge" key={skill}>{skill}</span>)}
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section id="projects" className="section shell">
        <SectionHeading
          eyebrow="Projects and Case Studies"
          title="Editable sample case studies, clearly marked before real results are added."
          text="Sample results are placeholders and should be replaced only with genuine, verified client outcomes."
        />
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.slug}>
              <div className={`project-visual project-${index + 1}`}>
                <project.icon size={42} />
                <span>{project.label}</span>
              </div>
              <div className="project-body">
                <span>{project.label}</span>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <a href={`/projects/${project.slug}`}>View Details <ArrowUpRight size={16} /></a>
              </div>
            </article>
          ))}
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section id="process" className="section process-band">
        <div className="shell">
          <SectionHeading eyebrow="Work Process" title="A focused five-step path from first call to better decisions." />
          <div className="process-grid">
            {processSteps.map(([title, text], index) => (
              <article className="process-step" key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className="section shell">
        <SectionHeading eyebrow="Why Work With Me" title="A grounded consulting approach built around clarity, honesty, and useful action." />
        <div className="reason-grid">
          {reasons.map((reason) => (
            <div className="reason-item" key={reason}><CheckCircle2 size={19} /><span>{reason}</span></div>
          ))}
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section id="testimonials" className="section shell">
        <SectionHeading
          eyebrow="Testimonials"
          title="Sample testimonial placeholders."
          text="These must be replaced with genuine client feedback before publishing them as social proof."
        />
        <div className="testimonial-grid">
          {testimonials.map((testimonial, index) => (
            <article className="testimonial-card" key={index}>
              <div className="avatar-placeholder" aria-label="Client photo placeholder" />
              <p>{testimonial.quote}</p>
              <h3>{testimonial.name}</h3>
              <span>{testimonial.company}</span>
            </article>
          ))}
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className="section shell cta-section">
        <div>
          <span>Consultation</span>
          <h2>Ready to Grow Your Business with AI Marketing?</h2>
          <p>Let&apos;s discuss your business goals, current marketing challenges, and the opportunities AI can create for your brand.</p>
        </div>
        <div className="cta-actions">
          <a className="button primary" href="/contact">Book a Consultation <CalendarCheck size={18} /></a>
          <a className="button secondary" href={`mailto:${siteConfig.email}`}>Send an Email <Mail size={18} /></a>
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section id="contact" className="section contact-band">
        <div className="shell contact-grid">
          <div className="contact-copy">
            <SectionHeading eyebrow="Contact" title="Tell Bhim what you want your marketing to achieve." />
            <div className="contact-list">
              <a href={`mailto:${siteConfig.email}`}><Mail size={18} /> {siteConfig.email}</a>
              <a href={`tel:${siteConfig.phone}`}><Phone size={18} /> {siteConfig.phone}</a>
              <span><MapPin size={18} /> {siteConfig.location}</span>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
      </Reveal>
    </>
  );
}
