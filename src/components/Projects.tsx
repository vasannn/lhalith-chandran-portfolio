import { Download, FileText } from "lucide-react";
import { projects } from "../data/site";
import Section from "./Section";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="05 / Projects" title="Projects">
      <div className="grid items-start gap-5 lg:grid-cols-2">
        {projects.map((project) => (
          <article className="panel overflow-hidden" key={project.title}>
            <div className="project-header p-5 sm:p-7">
              <FileText size={24} aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold">{project.subtitle}</p>
              <h3 className="mt-2 font-display text-2xl font-semibold">{project.title}</h3>
            </div>
            <div className="p-5 sm:p-7">
              <p className="text-sm font-semibold text-cleanroom-teal">{project.metric}</p>
              <p className="mt-3 leading-7 text-cleanroom-steel">{project.summary}</p>
              <details className="project-details mt-5">
                <summary>Project details</summary>
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-cleanroom-steel">
                  {project.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                </div>
              </details>
              <a href={project.pdf} download className="secondary-button mt-5">
                <Download size={16} aria-hidden="true" /> Download Report
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
