import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Layers,
  UserCheck,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

import { useLanguage } from "../../context/LanguageContext";

function CaseStudyVisual({ project, language, placeholderText }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.image && !imgFailed) {
    return (
      <div className="overflow-hidden rounded-2xl border border-border bg-surface-muted">
        <img
          src={project.image}
          alt={project.title[language] || project.title.en}
          className="aspect-[16/9] w-full object-cover"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-surface-muted p-6 sm:p-8">
      {/* Subtle browser chrome */}
      <div className="mb-5 flex items-center justify-between border-b border-border pb-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
        </div>
        <span className="font-mono text-[11px] text-muted">
          github.com/BimelsHabtamu/{project.slug}
        </span>
      </div>

      {/* Architectural placeholder schematic */}
      <div className="flex flex-col items-center justify-center py-6 text-center sm:py-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-surface text-accent shadow-2xs">
          <Layers size={22} />
        </div>
        <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
          {project.category?.[language] || project.category?.en}
        </p>
        <p className="mt-1.5 text-sm font-medium text-ink-secondary">
          {project.shortTitle?.[language] || project.title[language] || project.title.en}
        </p>
        <p className="mt-1 text-xs text-muted">{placeholderText}</p>
      </div>
    </div>
  );
}

function ProjectModal({ project, isOpen, onClose }) {
  const { language, t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  const title = project ? project.title[language] || project.title.en : "";
  const category = project
    ? project.category?.[language] || project.category?.en
    : "";
  const role = project ? project.role?.[language] || project.role?.en : "";
  const period = project ? project.period?.[language] || project.period?.en : "";
  const longDescription = project
    ? project.longDescription?.[language] || project.longDescription?.en
    : "";
  const problem = project ? project.problem?.[language] || project.problem?.en : "";
  const solution = project
    ? project.solution?.[language] || project.solution?.en
    : "";
  const architecture = project
    ? project.architecture?.[language] || project.architecture?.en
    : "";
  const challenges = project
    ? project.challenges?.[language] || project.challenges?.en || []
    : [];

  return (
    <AnimatePresence>
      {isOpen && project && (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            key="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
          />

          {/* Modal Panel */}
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-border bg-surface shadow-2xl sm:rounded-3xl"
          >
            {/* Sticky Header */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-7 sm:py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                    {t.caseStudyBadge}
                  </span>
                  {category && (
                    <span className="font-mono text-xs text-muted">
                      {category}
                    </span>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-xl font-black leading-snug text-ink sm:text-2xl"
                >
                  {title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.closeModal}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface-muted text-muted transition hover:border-border-strong hover:text-ink"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable Case Study Content */}
            <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-7">
              <CaseStudyVisual
                key={project.slug}
                project={project}
                language={language}
                placeholderText={t.screenshotPlaceholder}
              />

              {/* Metadata Strip */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-surface-muted/50 px-4 py-3">
                  <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                    <UserCheck size={13} className="text-accent" />
                    {t.roleLabel}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink">{role}</p>
                </div>

                <div className="rounded-2xl border border-border bg-surface-muted/50 px-4 py-3">
                  <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                    <Calendar size={13} className="text-accent" />
                    {t.timelineLabel}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink">{period}</p>
                </div>
              </div>

              {/* Overview */}
              {longDescription && (
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    {t.overviewLabel}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {longDescription}
                  </p>
                </div>
              )}

              {/* Problem & Solution Grid */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-border bg-bg p-5">
                  <h4 className="flex items-center gap-2 text-sm font-bold text-ink">
                    <AlertTriangle size={15} className="text-amber-500" />
                    {t.problemLabel}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {problem}
                  </p>
                </div>

                <div className="rounded-2xl border border-border bg-bg p-5">
                  <h4 className="flex items-center gap-2 text-sm font-bold text-ink">
                    <Layers size={15} className="text-accent" />
                    {t.solutionLabel}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {solution}
                  </p>
                  {architecture && (
                    <p className="mt-2.5 border-t border-border pt-2.5 text-xs leading-relaxed text-ink-secondary">
                      {architecture}
                    </p>
                  )}
                </div>
              </div>

              {/* Engineering Challenges */}
              {challenges.length > 0 && (
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    {t.challengesLabel}
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {challenges.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                      >
                        <CheckCircle2
                          size={16}
                          className="mt-0.5 shrink-0 text-accent"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies */}
              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  {t.technologiesLabel}
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-border bg-surface-muted px-3 py-1.5 font-mono text-xs font-medium text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Footer */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-border bg-surface px-5 py-4 sm:px-7">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-border bg-surface-muted px-4 py-2 text-sm font-semibold text-ink transition hover:border-border-strong hover:text-accent"
                  >
                    <GitBranch size={15} />
                    <span>{t.sourceCode}</span>
                  </a>
                )}

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-hover"
                  >
                    <ExternalLink size={15} />
                    <span>{t.liveDemo}</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[40px] items-center rounded-xl border border-border px-4 py-2 text-sm font-medium text-muted transition hover:border-border-strong hover:text-ink"
              >
                {t.closeModal}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default ProjectModal;
