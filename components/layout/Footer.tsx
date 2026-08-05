import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { navItems, services, siteConfig } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div>
          <Link className="brand" href="/">
            <span className="brand-mark">BT</span>
            <span>{siteConfig.name}</span>
          </Link>
          <p>{siteConfig.title} helping businesses grow with smarter strategy, content, automation, and advertising.</p>
        </div>
        <div>
          <h3>Quick Links</h3>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <div>
          <h3>Services</h3>
          {services.slice(0, 5).map((service) => (
            <Link key={service.slug} href="/services">
              {service.title}
            </Link>
          ))}
        </div>
        <div>
          <h3>Contact</h3>
          <a href={`mailto:${siteConfig.email}`}>
            <Mail size={15} /> {siteConfig.email}
          </a>
          <a href={`tel:${siteConfig.phone}`}>
            <Phone size={15} /> {siteConfig.phone}
          </a>
          <span>
            <MapPin size={15} /> {siteConfig.location}
          </span>
          <div className="social-row" aria-label="Social media placeholders">
            <a href="#" aria-label="LinkedIn placeholder">
              in
            </a>
            <a href="#" aria-label="Facebook placeholder">
              f
            </a>
            <a href="#" aria-label="Instagram placeholder">
              ig
            </a>
          </div>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-and-conditions">Terms and Conditions</Link>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>&copy; {year} {siteConfig.name}. All rights reserved.</span>
        <span>{siteConfig.title}</span>
      </div>
    </footer>
  );
}
