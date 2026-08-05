import { UserRound } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig, trustIndicators } from "@/data/site";

export const metadata = {
  title: "About Bhim Tamang | AI Marketing Expert and Consultant",
  description: "Learn about Bhim Tamang's practical approach to AI marketing, audience research, content strategy, automation, and campaign analysis.",
};

export default function AboutPage() {
  return (
    <section className="section shell page-top">
      <SectionHeading eyebrow="About Me" title="Helping businesses make modern marketing easier to understand and act on." />
      <div className="about-grid">
        <div className="profile-card">
          <UserRound size={86} />
          <strong>{siteConfig.name}</strong>
          <span>{siteConfig.title}</span>
        </div>
        <div className="about-copy">
          <p>
            My name is Bhim Tamang, and I am an AI Marketing Expert and Consultant. I help businesses understand and use modern marketing technology
            to improve their online presence, connect with customers, and grow more effectively.
          </p>
          <p>
            My approach combines artificial intelligence, creative marketing, audience research, content strategy, automation, and performance analysis.
            I focus on creating practical solutions based on each business&apos;s goals, challenges, and target audience.
          </p>
          <div className="highlight-grid compact">
            {trustIndicators.map((item) => (
              <article className="highlight-card" key={item.title}>
                <item.icon size={24} />
                <h3>{item.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
