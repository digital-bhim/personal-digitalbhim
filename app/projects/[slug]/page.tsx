import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/site";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} | Sample Case Study`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <section className="section shell page-top case-page">
      <Link className="text-link" href="/projects"><ArrowLeft size={16} /> Back to projects</Link>
      <span className="badge">{project.label}</span>
      <h1>{project.title}</h1>
      <p className="lede">{project.summary}</p>
      <div className="detail-grid">
        {project.details.map(([label, value]) => (
          <article className="detail-card" key={label}>
            <h2>{label}</h2>
            <p>{value}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
