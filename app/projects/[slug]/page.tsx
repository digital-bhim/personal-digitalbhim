import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { projects } from "@/data/site";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return { title: `${project.title} | Bhim Tamang`, description: project.summary };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <>
      <section className="project-detail-hero shell page-top">
        <Link className="text-link" href="/projects"><ArrowLeft size={16} /> All projects</Link>
        <span className="section-label">{project.label}</span>
        <h1>{project.title}</h1>
        <p>{project.summary}</p>
        <div className="detail-visual">
          <span className="work-orb" /><span className="work-line" />
          <project.icon size={60} />
        </div>
      </section>
      <section className="section shell detail-layout">
        <div>
          <span className="section-label">System breakdown</span>
          <h2>From problem to practical growth system.</h2>
        </div>
        <div className="detail-stack">
          {project.details.map(([title, text], index) => (
            <article key={title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
      </section>
      <section className="section shell cta-section">
        <div><span className="section-label">Your turn</span><h2>Build a system around your real business goals.</h2></div>
        <Link className="button primary" href="/contact">Start a project <ArrowUpRight size={18} /></Link>
      </section>
    </>
  );
}
