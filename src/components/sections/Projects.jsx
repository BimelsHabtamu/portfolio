import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, FileText, GitBranch, Layers } from "lucide-react";
import { useState } from "react";

import { useLanguage } from "../../context/LanguageContext";
import profile from "../../data/profile";
import { featuredProjects } from "../../data/projects";
import ProjectModal from "../common/ProjectModal";
import SectionHeader from "../layout/SectionHeader";

function ProjectCardPreview({ project, index, language }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.image && !imgFailed) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-surface-muted">
        <img
          src={project.image}
          alt={project.shortTitle?.[language] || project.title[language] || project.title.en}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          loading="lazy"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface-muted/70 p-4 transition duration-300 group-hover:border-accent/40">
      {/* Subtle architectural dot pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.18] dark:opacity-[0.14]"
        style={{
          backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      />

      {/* Top chrome row */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[11px] font-semibold text-accent">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-surface text-muted transition group-hover:text-accent">
          <Layers size={14} />
        </span>
      </div>

      {/* Bottom schematic title */}
      <div className="relative z-10 rounded-xl border border-border bg-surface/90 px-3 py-2.5 backdrop-blur-xs">
        <p className="truncate font-mono text-xs font-semibold text-ink">
          {project.shortTitle?.[language] || project.title[language] || project.title.en}
        </p>
        <p className="mt-0.5 truncate text-[11px] text-muted">
          {project.role?.[language] || project.role?.en}
        </p>
      </div>
    </div>
  );
}

function Projects() {
  const { t, language } = useLanguage();
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="border-t border-border bg-bg px-4 py-24 sm:px-6 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow={t.projectsLabel}
            title={t.projectsTitle}
            subtitle={t.projectsSubtitle}
          />

          <a
            href={profile.contact.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-ink-secondary shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent hover:shadow-sm md:self-auto sm:text-sm"
          >
            <span>{t.viewAllGithub}</span>
            <ArrowUpRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        {/* Featured Case Studies Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => {
            const title =
              project.shortTitle?.[language] ||
              project.title[language] ||
              project.title.en;
            const description =
              project.shortDescription[language] || project.shortDescription.en;
            const category =
              project.category?.[language] || project.category?.en;
            const extraTechCount = Math.max(0, project.technologies.length - 4);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group flex flex-col rounded-3xl border border-border bg-surface p-5 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-accent/45 hover:shadow-xl hover:shadow-black/10 dark:hover:shadow-black/45 sm:p-6"
              >
                {/* Interactive preview */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`${t.viewCaseStudy}: ${title}`}
                  className="text-left focus:outline-none"
                >
                  <ProjectCardPreview
                    project={project}
                    index={index}
                    language={language}
                  />
                </button>

                {/* Category & Period */}
                <div className="mt-5 flex items-center justify-between gap-2 font-mono text-[11px] text-muted">
                  <span className="truncate text-accent">{category}</span>
                  <span className="shrink-0">{project.period?.[language]}</span>
                </div>

                {/* Title */}
                <h3 className="mt-2 text-lg font-bold leading-snug text-ink transition group-hover:text-accent sm:text-xl">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-left focus:outline-none"
                  >
                    {title}
                  </button>
                </h3>

                {/* Short description */}
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                  {description}
                </p>

                {/* Tech pills */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-border bg-surface-muted px-2.5 py-1 font-mono text-[11px] font-medium text-ink-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                  {extraTechCount > 0 && (
                    <span className="rounded-lg border border-border bg-surface-muted px-2 py-1 font-mono text-[11px] text-muted">
                      +{extraTechCount}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="mt-6 flex items-center justify-between gap-2 border-t border-border pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-accent/20 transition duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-md hover:shadow-accent/30 active:scale-[0.98] sm:text-sm"
                  >
                    <FileText size={14} />
                    <span>{t.viewCaseStudy}</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${title} GitHub`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-border bg-surface-muted px-3 py-2 text-xs font-semibold text-ink transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent hover:shadow-xs active:scale-[0.98]"
                    >
                      <GitBranch size={14} />
                      <span>{t.sourceCode}</span>
                    </a>

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${title} Live Demo`}
                        className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-border bg-surface-muted px-2.5 py-2 text-ink transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent hover:shadow-xs active:scale-[0.98]"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

export default Projects;
