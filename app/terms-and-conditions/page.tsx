import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Terms and Conditions | Bhim Tamang",
  description: "Terms and conditions for the Bhim Tamang AI marketing portfolio website.",
};

export default function TermsPage() {
  return (
    <section className="section shell legal-page page-top">
      <span className="badge">Terms</span>
      <h1>Terms and Conditions</h1>
      <p>
        The content on this website is provided for general information about AI marketing consultation services. It does not guarantee specific
        marketing, advertising, revenue, or business outcomes.
      </p>
      <p>
        Sample projects, results, and testimonials are placeholders until replaced with genuine client-approved information. Any future engagement
        should be confirmed through a written agreement covering scope, timeline, fees, responsibilities, and expected deliverables.
      </p>
      <p>
        For questions about these terms, contact {siteConfig.email}.
      </p>
    </section>
  );
}
