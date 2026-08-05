import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { siteConfig } from "@/data/site";
import "./globals.css";

const professionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: `${siteConfig.name} AI Marketing Consultation`,
  url: siteConfig.url,
  image: `${siteConfig.url}/og.png`,
  founder: {
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.title,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location,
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
  metadataBase: new URL(siteConfig.url),
  title: "Bhim Tamang | AI Marketing Expert and Consultant",
  description: siteConfig.description,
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
    url: siteConfig.url,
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
    description: siteConfig.description,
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
        <Header />
        <main>{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceSchema) }}
        />
      </body>
    </html>
  );
}
