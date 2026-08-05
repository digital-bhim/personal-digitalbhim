import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/site";

export const metadata = {
  title: "Projects and Case Studies | Bhim Tamang",
  description: "Review editable sample AI marketing case-study cards with placeholder results clearly labeled before genuine outcomes are added.",
};

export default function ProjectsPage() {
  return (
    <section className="section shell page-top">
      <SectionHeading
        eyebrow="Projects"
        title="Sample case studies ready to become real client stories."
        text="All results shown here are placeholders and must be replaced with verified outcomes before publishing claims."
      />
      <div className="project-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.slug}>
            <div className={`project-visual project-${index + 1}`}>
              <project.icon size={42} />
              <span>{project.label}</span>
            </div>
            <div className="project-body">
              <span>{project.label}</span>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <a href={`/projects/${project.slug}`}>View Details <ArrowUpRight size={16} /></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
