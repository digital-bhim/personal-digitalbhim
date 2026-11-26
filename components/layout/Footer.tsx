import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { navItems, siteConfig } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="shell footer-lead">
        <div className="footer-intro">
          <span>Have a growth challenge?</span>
          <h2>Bring me the ambitious one.</h2>
        </div>
        <a className="footer-mail" href={`mailto:${siteConfig.email}`}>Start a conversation <ArrowUpRight size={22} /></a>
      </div>
      <div className="shell footer-grid">
        <div className="footer-brand-block">
          <Link className="brand" href="/">
            <span className="brand-mark"><i />BT</span>
            <span className="brand-type"><strong>BHIM</strong><small>Growth systems</small></span>
          </Link>
          <p>Intelligent marketing systems for businesses ready to move with purpose.</p>
        </div>
        <div>
          <h3>Explore</h3>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <div>
          <h3>Connect</h3>
          <a href={`mailto:${siteConfig.email}`}>
            <Mail size={15} /> {siteConfig.email}
          </a>
          <span>
            <MapPin size={15} /> {siteConfig.location}
          </span>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-and-conditions">Terms and Conditions</Link>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>&copy; {year} {siteConfig.name}. All rights reserved.</span>
        <span>Strategy · Creative · Systems</span>
      </div>
    </footer>
  );
}
