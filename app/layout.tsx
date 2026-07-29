import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://digitalbhim.com";

const professionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Bhim Tamang AI Marketing Consultation",
  url: siteUrl,
  image: `${siteUrl}/og.png`,
  founder: {
    "@type": "Person",
    name: "Bhim Tamang",
    jobTitle: "AI Marketing Expert and Consultant",
    email: "mail.@digitalbhim.com",
    telephone: "9813815784",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kispang-2",
    },
  },
  areaServed: "Global",
  serviceType: [
    "AI Marketing Strategy",
    "Meta Ads Management",
    "Social Media Marketing",
    "AI Content Creation",
    "Marketing Automation",
    "Digital Marketing Consultation",
    "Customer Research",
    "Campaign Analysis",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Bhim Tamang | AI Marketing Expert and Consultant",
  description:
    "Bhim Tamang helps businesses grow through AI-powered marketing, Meta advertising, content strategy, automation, and digital marketing consultation.",
  keywords: [
    "Bhim Tamang",
    "AI Marketing Expert",
    "AI Marketing Consultant",
    "Meta Ads Management",
    "Marketing Automation",
    "Digital Marketing Consultation",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Bhim Tamang | AI Marketing Expert and Consultant",
    description:
      "AI-powered marketing, Meta advertising, content strategy, automation, and digital marketing consultation for business growth.",
    url: siteUrl,
    siteName: "Bhim Tamang",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Bhim Tamang AI Marketing Expert and Consultant portfolio preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhim Tamang | AI Marketing Expert and Consultant",
    description:
      "Bhim Tamang helps businesses grow through AI-powered marketing, Meta advertising, content strategy, automation, and consultation.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceSchema) }}
        />
      </body>
    </html>
  );
}
