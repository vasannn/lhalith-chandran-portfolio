import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, X } from "lucide-react";
import { useEffect, useState } from "react";
import { projects, type Project } from "../data/site";
import Section, { fadeUp, stagger } from "./Section";

type ProjectModalProps = {
  project: Project;
  onClose: () => void;
};

function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] grid place-items-center bg-graphite-950/82 px-4 py-8 backdrop-blur"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={onClose}
    >
      <motion.article
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="max-h-[88vh] w-full max-w-2xl overflow-auto border border-cleanroom-blue/30 bg-graphite-900 p-6 shadow-glow"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-cleanroom-teal">
              {project.subtitle}
            </p>
            <h3 id="project-modal-title" className="mt-2 font-display text-2xl font-semibold text-white">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center border border-white/15 text-white transition hover:border-cleanroom-blue hover:text-cleanroom-blue focus:outline-none focus:ring-2 focus:ring-cleanroom-blue"
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
        </div>
        <p className="mt-5 leading-8 text-cleanroom-steel">{project.summary}</p>
        <ul className="mt-5 space-y-3 text-sm leading-7 text-cleanroom-silver">
          {project.details.map((detail) => (
            <li key={detail} className="border-l border-cleanroom-blue/35 pl-4">
              {detail}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="border border-white/10 px-3 py-1 font-mono text-xs text-cleanroom-steel">
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-8 flex justify-end">
          <a
            href={project.pdf}
            download
            className="inline-flex items-center gap-2 rounded-lg border border-cleanroom-blue bg-cleanroom-blue/10 px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-cleanroom-blue transition hover:bg-cleanroom-blue hover:text-white"
          >
            <Download size={16} />
            Download Report
          </a>
        </div>
      </motion.article>
    </motion.div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <Section
      id="projects"
      eyebrow="05 / Projects"
      title="Projects"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.18 }}
        variants={stagger}
        className="grid gap-5 lg:grid-cols-2"
      >
        {projects.map((project) => (
          <motion.button
            key={project.title}
            type="button"
            variants={fadeUp}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setSelectedProject(project)}
            className="group min-h-[360px] border border-white/10 bg-graphite-900/70 p-6 text-left transition hover:border-cleanroom-blue/70 hover:bg-graphite-850 focus:outline-none focus:ring-2 focus:ring-cleanroom-blue focus:ring-offset-2 focus:ring-offset-graphite-950"
          >
            <div className="flex h-full flex-col">
              <div className="mb-8 h-32 border border-white/10 bg-graphite-950/70 p-4">
                <div className="relative h-full overflow-hidden">
                  <span className="absolute left-3 top-1/2 h-px w-[85%] bg-cleanroom-blue/45" />
                  <span className="absolute left-1/2 top-2 h-[85%] w-px bg-cleanroom-teal/35" />
                  <span className="absolute left-[18%] top-[22%] h-5 w-5 border border-cleanroom-blue/60" />
                  <span className="absolute left-[45%] top-[52%] h-5 w-5 border border-cleanroom-teal/60" />
                  <span className="absolute left-[70%] top-[30%] h-5 w-5 border border-cleanroom-blue/60" />
                  <span className="absolute bottom-1 right-1 font-mono text-[10px] uppercase tracking-[0.18em] text-cleanroom-steel">
                    {project.subtitle}
                  </span>
                </div>
              </div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-cleanroom-teal">
                {project.metric}
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold text-white">{project.title}</h3>
              <p className="mt-4 flex-1 leading-8 text-cleanroom-steel">{project.summary}</p>
              <div className="mt-6 flex items-center justify-between">

              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-cleanroom-blue">

                Open details
                <ExternalLink size={15} />
              </span>
              <a
                href={project.pdf}
                download
                onClick={(e) => e.stopPropagation()}
                className="rounded-lg border border-white/10 p-2 transition hover:border-cleanroom-blue hover:text-cleanroom-blue"
                aria-label="Download Report"
              >
                <Download size={16} />
              </a>

            </div>
            </div>
          </motion.button>
        ))}
      </motion.div>

      <AnimatePresence>
        {selectedProject ? (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        ) : null}
      </AnimatePresence>
    </Section>
  );
}
