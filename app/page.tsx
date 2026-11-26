import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { ImmersiveHero } from "@/components/sections/ImmersiveHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps, projects, siteConfig, skills } from "@/data/site";

export default function Home() {
  return (
    <>
      <ImmersiveHero />

      <Reveal>
        <section id="about" className="section shell intro-section">
          <div className="intro-index">01</div>
          <div>
            <span className="section-label">The perspective</span>
            <h2 className="statement">Marketing should feel less like a collection of tactics—and more like <em>one intelligent system.</em></h2>
          </div>
          <div className="intro-note">
            <p>Bhim Tamang brings audience insight, AI workflows, content, media, and measurement together into a focused growth engine.</p>
            <Link className="text-link" href="/about">Meet Bhim <ArrowUpRight size={16} /></Link>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section capability-band" id="skills">
          <div className="shell capability-layout">
            <div className="capability-title">
              <span className="section-label">Connected capability</span>
              <h2>One partner.<br /><em>Every growth lever.</em></h2>
              <p>No bloated team. No disconnected handoffs. Just a focused combination of strategic thinking and modern execution.</p>
            </div>
            <div className="capability-orbit" aria-hidden="true">
              <div className="capability-core"><Sparkles size={28} /><span>AI</span></div>
              <div className="cap-ring ring-a" /><div className="cap-ring ring-b" />
              <span className="cap-node node-a">Insight</span><span className="cap-node node-b">Creative</span><span className="cap-node node-c">Media</span><span className="cap-node node-d">Automation</span>
            </div>
            <div className="skill-cloud">
              {skills.map((skill) => <span key={skill}>{skill}</span>)}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section id="work" className="section shell">
          <SectionHeading eyebrow="Selected thinking" title="Ideas designed for real-world momentum." text="Concept work demonstrating how audience research, messaging, media, and automation can operate as a single system." />
          <div className="work-grid">
            {projects.map((project, index) => (
              <Link className={`work-card work-card-${index + 1}`} href={`/projects/${project.slug}`} key={project.slug}>
                <div className="work-art">
                  <span className="work-orb" /><span className="work-line" />
                  <project.icon size={38} />
                  <small>0{index + 1} / Concept system</small>
                </div>
                <div className="work-body">
                  <span>{project.label}</span>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <span className="work-link">Explore system <ArrowUpRight size={16} /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section id="process" className="section shell process-section">
          <SectionHeading centered eyebrow="The process" title="Clarity at every step." text="A compact, collaborative path from the first conversation to a system that keeps learning." />
          <div className="process-list">
            {processSteps.map(([title, text], index) => (
              <article key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{title}</h3><p>{text}</p></div>
                <Check size={20} />
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section shell manifesto">
          <span className="manifesto-label">The working principles</span>
          <p>Clear thinking over noise.</p><p>Useful AI over empty hype.</p><p>Momentum over vanity metrics.</p>
          <Link className="button secondary" href="/about">How I work <ArrowRight size={18} /></Link>
        </section>
      </Reveal>

      <Reveal>
        <section className="section contact-band" id="contact">
          <div className="shell contact-grid">
            <div className="contact-copy">
              <span className="section-label">Start a conversation</span>
              <h2>Let&apos;s build what your growth needs next.</h2>
              <p>Tell me where the business is now, where you want it to go, and what is getting in the way.</p>
              <div className="contact-list">
                <a href={`mailto:${siteConfig.email}`}><Mail size={17} /> {siteConfig.email}</a>
                <a href={`tel:${siteConfig.phone}`}><Phone size={17} /> {siteConfig.phone}</a>
                <span><MapPin size={17} /> {siteConfig.location}</span>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </Reveal>
    </>
  );
}
