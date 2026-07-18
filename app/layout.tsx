import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://digitalbhim.com";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Bhim Tamang",
  jobTitle: "AI Marketing Expert and AI Marketing Consultant",
  email: "mail.@digitalbhim.com",
  telephone: "9813815784",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kispang-2",
    addressCountry: "NP",
  },
  url: siteUrl,
  sameAs: ["https://linkedin.com/", "https://facebook.com/", "https://instagram.com/", "https://github.com/", "https://x.com/"],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Digital Bhim",
  founder: {
    "@type": "Person",
    name: "Bhim Tamang",
  },
  url: siteUrl,
  areaServed: "Global",
  email: "mail.@digitalbhim.com",
  telephone: "9813815784",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kispang-2",
    addressCountry: "NP",
  },
  serviceType: [
    "AI Marketing Consultation",
    "AI Business Automation",
    "Meta Ads Management",
    "Lead Generation",
    "SEO Optimization",
    "Performance Marketing",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Bhim Tamang | AI Marketing Expert and Consultant",
    template: "%s | Digital Bhim",
  },
  description:
    "Premium AI marketing portfolio for Bhim Tamang, an AI Marketing Expert and Consultant helping businesses grow with AI strategy, Meta Ads, automation, SEO, and lead generation.",
  keywords: [
    "Bhim Tamang",
    "Digital Bhim",
    "AI Marketing Expert",
    "AI Marketing Consultant",
    "Meta Ads Nepal",
    "Lead Generation",
    "Marketing Automation",
    "AI Business Automation",
    "SEO Optimization",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Bhim Tamang | AI Marketing Expert and Consultant",
    description: "Helping businesses grow faster using AI-powered marketing strategies.",
    url: siteUrl,
    siteName: "Digital Bhim",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Digital Bhim social preview for Bhim Tamang, AI Marketing Expert",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhim Tamang | AI Marketing Expert and Consultant",
    description: "AI strategy, automation, Meta Ads, SEO, and lead generation for modern business growth.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify([personSchema, serviceSchema]) }}
        />
      </body>
    </html>
  );
}
