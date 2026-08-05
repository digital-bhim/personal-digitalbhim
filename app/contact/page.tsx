import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Contact Bhim Tamang | AI Marketing Consultation",
  description: "Contact Bhim Tamang for AI marketing strategy, social media marketing, Meta ads, automation, content strategy, and consultation.",
};

export default function ContactPage() {
  return (
    <section className="section contact-band page-top">
      <div className="shell contact-grid">
        <div className="contact-copy">
          <SectionHeading eyebrow="Contact" title="Book a conversation about smarter business growth." />
          <p className="lede">Share your goals, current marketing challenges, and the service you want help with.</p>
          <div className="contact-list">
            <a href={`mailto:${siteConfig.email}`}><Mail size={18} /> {siteConfig.email}</a>
            <a href={`tel:${siteConfig.phone}`}><Phone size={18} /> {siteConfig.phone}</a>
            <span><MapPin size={18} /> {siteConfig.location}</span>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
