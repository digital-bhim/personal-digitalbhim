"use client";

import { FormEvent, useState } from "react";

const navItems = ["About", "Services", "Work", "Process", "Insights"];

const services = [
  ["01", "AI marketing strategy", "A practical growth system built around your offer, audience, and next best action.", "Strategy"],
  ["02", "Paid social that compounds", "Full-funnel Meta campaigns designed to turn attention into qualified conversations.", "Meta Ads"],
  ["03", "Lead generation engines", "Landing pages, lead magnets, and nurture sequences that keep your pipeline moving.", "Growth"],
  ["04", "Marketing automation", "Smart workflows that remove busywork and help your team respond while intent is high.", "Systems"],
  ["05", "Conversion optimization", "Sharper messaging and cleaner journeys that help more of the right people say yes.", "CRO"],
  ["06", "AI business consulting", "Clear-eyed guidance for leaders ready to use AI as a competitive advantage, not a gimmick.", "Consulting"],
];

const work = [
  { type: "01 / Paid social", title: "The demand capture playbook", result: "+218% qualified leads", tone: "blue", text: "B2B growth campaign" },
  { type: "02 / Automation", title: "From follow-up to flywheel", result: "14 hrs saved / week", tone: "green", text: "RevOps system" },
  { type: "03 / E-commerce", title: "A launch with momentum", result: "4.7x return on spend", tone: "orange", text: "Performance creative" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <main>
      <nav className="nav shell">
        <a className="brand" href="#top" aria-label="Digital Bhim home"><span className="brand-mark">db</span><span>Digital Bhim</span></a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? "Close" : "Menu"}</button>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
          <a className="nav-cta" href="#contact">Let&apos;s talk <span>↗</span></a>
        </div>
      </nav>

      <section id="top" className="hero shell">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> Independent AI marketing consultant</div>
          <h1>Make growth<br /><em>feel inevitable.</em></h1>
          <p className="hero-lede">I help ambitious businesses turn AI, paid media, and better systems into a marketing engine that performs.</p>
          <div className="hero-actions"><a className="button primary" href="#contact">Book a free consultation <span>↗</span></a><a className="text-link" href="#work">See selected work <span>↓</span></a></div>
          <div className="hero-note"><span>Currently taking on</span><strong>2 new partnerships for Q3 2026</strong></div>
        </div>
        <div className="hero-art" aria-label="Abstract AI marketing system visualization">
          <div className="art-glow" /><div className="orb orb-one" /><div className="orb orb-two" />
          <div className="orbit orbit-a" /><div className="orbit orbit-b" />
          <div className="system-card"><span className="system-label">MARKETING SYSTEM / 01</span><div className="system-title">Your next best<br /><strong>growth move.</strong></div><div className="signal"><span className="signal-line" /><span className="signal-dot" /><small>Signal clarity</small><b>94.8%</b></div><div className="mini-bars"><i /><i /><i /><i /><i /></div></div>
          <div className="floating-tag tag-top">AI + Human insight</div><div className="floating-tag tag-bottom">Built to convert <span>✦</span></div>
        </div>
      </section>

      <section className="logo-band"><div className="shell logo-row"><span>For teams who are ready to</span><b>think sharper</b><b>move faster</b><b>grow better</b></div></section>

      <section id="about" className="section shell about-grid"><div className="section-intro"><span className="section-num">01 — About</span><h2>Clarity is a<br /><em>growth strategy.</em></h2></div><div className="about-content"><p className="large-copy">The best marketing doesn&apos;t just get more eyes on your business. It makes the right people feel understood, builds trust at every touchpoint, and gives your team a system they can scale.</p><p>I&apos;m Bhim — an AI marketing expert and consultant helping founders and teams connect strategy to execution. No mystery metrics. No bloated retainers. Just focused work that makes a measurable difference.</p><a className="text-link" href="#contact">More about my approach <span>↗</span></a><div className="stats"><div><strong>48<span>+</span></strong><small>Projects shipped</small></div><div><strong>3.4<span>×</span></strong><small>Average ROI uplift</small></div><div><strong>6<span>yr</span></strong><small>In the growth game</small></div></div></div></section>

      <section id="services" className="section shell"><div className="section-head"><div><span className="section-num">02 — What I do</span><h2>Strategy that creates<br /><em>forward motion.</em></h2></div><p>One focused partner for the ideas, campaigns, and systems that turn attention into momentum.</p></div><div className="service-grid">{services.map(([num, title, desc, tag]) => <article className="service-card" key={num}><div className="service-top"><span>{num}</span><span className="service-tag">{tag}</span></div><div><h3>{title}</h3><p>{desc}</p></div><span className="card-arrow">↗</span></article>)}</div></section>

      <section id="work" className="section shell work-section"><div className="section-head"><div><span className="section-num">03 — Selected work</span><h2>Proof over<br /><em>promises.</em></h2></div><a className="text-link" href="#contact">Start a project <span>↗</span></a></div><div className="work-grid">{work.map((item) => <article className={`work-card ${item.tone}`} key={item.title}><div className="case-visual"><div className="case-grid" /><div className="case-chart"><i /><i /><i /><i /><i /><i /></div><span className="case-pill">{item.text}</span></div><div className="case-meta"><span>{item.type}</span><strong>{item.result}</strong></div><h3>{item.title}</h3><span className="read-case">Read case study ↗</span></article>)}</div></section>

      <section id="process" className="section process shell"><div className="process-title"><span className="section-num">04 — The process</span><h2>Less guesswork.<br /><em>More signal.</em></h2><p>A lean, collaborative process that finds the signal quickly and keeps the work moving.</p></div><div className="steps">{[["01", "Discover", "Find the opportunity"], ["02", "Design", "Build the sharpest path"], ["03", "Deploy", "Put it into motion"], ["04", "Optimize", "Learn from the signal"], ["05", "Scale", "Compound what works"]].map(([num, title, desc], i) => <div className="step" key={num}><span>{num}</span><div><strong>{title}</strong><small>{desc}</small></div>{i < 4 && <b>→</b>}</div>)}</div></section>

      <section id="insights" className="section shell insights"><div className="section-head"><div><span className="section-num">05 — From the notebook</span><h2>Useful ideas for<br /><em>the next move.</em></h2></div><a className="text-link" href="#contact">View all insights <span>↗</span></a></div><div className="insight-grid"><article><div className="insight-art insight-blue"><span>AI</span><span>→</span><span>ROI</span></div><span className="article-type">AI / 6 min read</span><h3>Where AI actually belongs in your marketing stack</h3><a href="#contact">Read article ↗</a></article><article><div className="insight-art insight-green"><span>↗</span><div className="green-line" /></div><span className="article-type">Strategy / 4 min read</span><h3>The quiet power of a simpler customer journey</h3><a href="#contact">Read article ↗</a></article><article><div className="insight-art insight-orange"><span>01</span><span>02</span><span>03</span></div><span className="article-type">Growth / 8 min read</span><h3>What to measure when everything feels important</h3><a href="#contact">Read article ↗</a></article></div></section>

      <section id="contact" className="contact shell"><div className="contact-copy"><span className="section-num">06 — Your next chapter</span><h2>Let&apos;s make<br /><em>something work.</em></h2><p>Tell me a little about what you&apos;re building, where you&apos;re stuck, or where you want to go. I&apos;ll get back to you within two business days.</p><div className="contact-details"><a href="mailto:mail@digitalbhim.com">mail@digitalbhim.com</a><span>Kispang-2, Nepal · Working globally</span></div></div><form className="contact-form" onSubmit={submit}>{sent ? <div className="success"><span>✓</span><h3>Message received.</h3><p>Thanks for reaching out. I&apos;ll be in touch soon.</p><button type="button" onClick={() => setSent(false)}>Send another message</button></div> : <><label>Name<input name="name" placeholder="Your name" required /></label><label>Email<input type="email" name="email" placeholder="you@company.com" required /></label><label>What can I help with?<textarea name="message" placeholder="A sentence or two is perfect..." required rows={4} /></label><button className="button primary" type="submit">Send inquiry <span>↗</span></button><small>By sending this form, you agree to be contacted about your inquiry.</small></>}</form></section>

      <footer className="footer shell"><a className="brand" href="#top"><span className="brand-mark">db</span><span>Digital Bhim</span></a><span>AI marketing for what&apos;s next.</span><div className="footer-links"><a href="#about">About</a><a href="#work">Work</a><a href="#contact">Contact</a><a href="#top">LinkedIn ↗</a></div><small>© 2026 Digital Bhim</small></footer>
    </main>
  );
}
