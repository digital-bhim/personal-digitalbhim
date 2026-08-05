import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Privacy Policy | Bhim Tamang",
  description: "Privacy policy for the Bhim Tamang AI marketing portfolio website.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="section shell legal-page page-top">
      <span className="badge">Policy</span>
      <h1>Privacy Policy</h1>
      <p>
        This website collects only the information you submit through the contact form, such as your name, email address, phone number,
        company name, selected service, budget range, and message.
      </p>
      <p>
        This information is used to respond to your inquiry and discuss relevant consulting services. It is not sold to third parties.
        Do not send passwords, payment details, advertising account credentials, or other sensitive private information through the form.
      </p>
      <p>
        If you want your submitted information removed from future communication records, email {siteConfig.email}.
      </p>
    </section>
  );
}
