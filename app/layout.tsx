import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Digital Bhim — AI Marketing for What’s Next",
  description: "Bhim Tamang is an AI marketing expert and consultant helping ambitious businesses build predictable growth systems.",
  keywords: ["AI marketing consultant", "Meta Ads", "lead generation", "Bhim Tamang"],
  openGraph: { title: "Digital Bhim — AI Marketing for What’s Next", description: "Make growth feel inevitable.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
