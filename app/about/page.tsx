import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig, trustIndicators } from "@/data/site";

export const metadata = {
  title: "About Bhim Tamang | AI Marketing Expert and Consultant",
  description: "Learn about Bhim Tamang's practical approach to AI marketing, audience research, content strategy, automation, and campaign analysis.",
};

export default function AboutPage() {
  return (
    <section className="section shell page-top about-page">
      <div className="about-grid">
        <div className="profile-card">
          <div className="profile-portrait-frame">
            <Image
              className="profile-portrait"
              src="/images/bhim-hero-3d.png"
              alt="Bhim Tamang"
              width={1257}
              height={1257}
              unoptimized
              priority
            />
          </div>
          <div className="profile-identity">
            <strong>{siteConfig.name}</strong>
            <span>{siteConfig.title}</span>
          </div>
        </div>
        <div className="about-copy">
          <SectionHeading eyebrow="About Me" title="Helping businesses make modern marketing easier to understand and act on." />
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
