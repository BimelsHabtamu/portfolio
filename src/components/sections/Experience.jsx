import { motion } from "framer-motion";
import {
  Briefcase,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  MapPin,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";
import experienceData from "../../data/experience";
import CertificateGrid from "../common/CertificateGrid";
import SectionHeader from "../layout/SectionHeader";

function Experience() {
  const { t, language } = useLanguage();

  // Timeline renders Education + Experience entries; Certifications render in CertificateGrid below
  const timelineItems = experienceData.filter(
    (item) => item.type !== "certification"
  );

  return (
    <section
      id="experience"
      className="border-t border-border bg-bg px-4 py-24 sm:px-6 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow={t.experienceLabel}
          title={t.experienceTitle}
          subtitle={t.experienceDescription}
        />

        {/* Scannable Timeline */}
        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-4 top-2 hidden w-px bg-border md:block"
          />

          <div className="space-y-6">
            {timelineItems.map((item, index) => {
              const isEducation = item.type === "education";
              const Icon = isEducation ? GraduationCap : Briefcase;
              const typeLabel = isEducation ? t.education : t.experienceType;
              const highlights =
                item.highlights?.[language] || item.highlights?.en || [];

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="group relative md:pl-12"
                >
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-7 hidden h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-accent shadow-xs transition duration-200 group-hover:scale-110 group-hover:border-accent/50 group-hover:ring-4 group-hover:ring-accent/15 md:flex"
                  >
                    <Icon size={15} />
                  </span>

                  <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:border-accent/40 group-hover:shadow-lg group-hover:shadow-black/5 dark:group-hover:shadow-black/35 sm:p-7">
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

                    {/* Description */}
                    <p className="mt-3.5 text-sm leading-relaxed text-muted sm:text-base">
                      {item.description[language] || item.description.en}
                    </p>

                    {/* Highlights */}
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
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Verified Certificates Grid + Lightbox */}
        <CertificateGrid />
      </div>
    </section>
  );
}

export default Experience;
