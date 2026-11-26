import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/site";

export const metadata = {
  title: "AI Marketing Services | Bhim Tamang",
  description: "Explore AI marketing strategy, social media marketing, Meta advertising, content strategy, automation, and consultation services.",
};

export default function ServicesPage() {
  return (
    <section className="section shell page-top">
      <SectionHeading
        centered
        eyebrow="Services"
        title="AI-powered marketing services for practical business growth."
        text="Start with a single service or combine strategy, content, ads, and automation into one focused growth plan."
      />
      <div className="service-grid">
        {services.map((service) => (
          <article className="service-card" key={service.slug}>
            <service.icon size={30} />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <a href="/contact">Learn More <ArrowUpRight size={16} /></a>
          </article>
        ))}
      </div>
    </section>
  );
}
