import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { useState } from "react";

import { useLanguage } from "../../context/LanguageContext";
import experienceData from "../../data/experience";
import SectionHeader from "../layout/SectionHeader";

function Experience() {
  const { t, language } = useLanguage();
  const [expandedIds, setExpandedIds] = useState({});

  const timelineItems = experienceData.filter(
    (item) => item.type !== "certification"
  );

  const toggleItem = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experience"
      className="border-t border-border bg-bg px-4 py-24 sm:px-6 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow={t.experienceLabel}
            title={t.experienceTitle}
            subtitle={t.experienceDescription}
          />

          <a
            href="#gallery"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-ink-secondary shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent hover:shadow-sm md:self-auto sm:text-sm"
          >
            <Award size={15} className="text-accent" />
            <span>{t.viewCertsInGallery}</span>
            <ArrowRight
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </a>
        </div>

        {/* Collapsible Timeline */}
        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-4 top-2 hidden w-px bg-border md:block"
          />

          <div className="space-y-5">
            {timelineItems.map((item, index) => {
              const isEducation = item.type === "education";
              const Icon = isEducation ? GraduationCap : Briefcase;
              const typeLabel = isEducation ? t.education : t.experienceType;
              const highlights =
                item.highlights?.[language] || item.highlights?.en || [];
              const description =
                item.description[language] || item.description.en;
              const isExpanded = Boolean(expandedIds[item.id]);
              const detailsId = `experience-details-${item.id}`;

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className="group relative md:pl-12"
                >
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-7 hidden h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-accent shadow-xs transition duration-200 group-hover:scale-110 group-hover:border-accent/50 group-hover:ring-4 group-hover:ring-accent/15 md:flex"
                  >
                    <Icon size={15} />
                  </span>

                  <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm transition duration-300 group-hover:-translate-y-0.5 group-hover:border-accent/40 group-hover:shadow-lg group-hover:shadow-black/5 dark:group-hover:shadow-black/35 sm:p-7">
                    {/* Top Metadata Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 font-mono text-xs font-semibold text-accent">
                          <Icon size={13} />
                          {typeLabel}
                        </span>

                        {item.location && (
                          <span className="inline-flex items-center gap-1 text-xs text-muted">
                            <MapPin size={12} />
                            {item.location[language] || item.location.en}
                          </span>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-muted px-3 py-1 font-mono text-xs font-medium text-ink-secondary">
                        <CalendarDays size={12} className="text-accent" />
                        {item.period[language] || item.period.en}
                      </span>
                    </div>

                    {/* Title & Organization */}
                    <h3 className="mt-4 text-xl font-bold text-ink sm:text-2xl">
                      {item.title[language] || item.title.en}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-accent">
                      {item.organization[language] || item.organization.en}
                    </p>

                    {/* Short Summary (1–2 lines when collapsed) */}
                    {!isExpanded && (
                      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">
                        {description}
                      </p>
                    )}

                    {/* Expanded Full Description + Bullet Points */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          id={detailsId}
                          key="details"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                            {description}
                          </p>

                          {highlights.length > 0 && (
                            <ul className="mt-4 space-y-2 border-t border-border pt-4">
                              {highlights.map((point, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                                >
                                  <CheckCircle2
                                    size={15}
                                    className="mt-0.5 shrink-0 text-accent"
                                  />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* See more / See less toggle */}
                    <div className="mt-4 flex justify-start">
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isExpanded}
                        aria-controls={detailsId}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-border bg-surface-muted px-3.5 py-1.5 text-xs font-semibold text-ink transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent active:scale-[0.98]"
                      >
                        <span>{isExpanded ? t.seeLess : t.seeMore}</span>
                        <ChevronDown
                          size={14}
                          className={`transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
