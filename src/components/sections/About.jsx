import { motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Code2,
  GraduationCap,
  Languages,
  Layers,
  MapPin,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";
import profile from "../../data/profile";
import SectionHeader from "../layout/SectionHeader";

const STAT_ICONS = {
  projects: Layers,
  experience: GraduationCap,
  certificates: Award,
  stack: Code2,
};

function About() {
  const { t, language } = useLanguage();

  return (
    <section
      id="about"
      className="border-t border-border bg-bg px-4 py-24 sm:px-6 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow={t.aboutLabel} title={t.aboutTitle} />

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-14">
          {/* Left: Clean Portrait + Key Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="space-y-4"
          >
            <div className="group overflow-hidden rounded-3xl border border-border bg-surface p-3 shadow-sm transition duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/35">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface-muted sm:aspect-[5/4]">
                <img
                  src="/images/about.png"
                  alt={profile.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>

            {/* Key Highlights Card */}
            <div className="space-y-3 rounded-3xl border border-border bg-surface p-5 shadow-sm transition duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/35">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                {t.aboutHighlightsTitle}
              </p>

              <div className="flex items-start gap-3 border-b border-border pb-3">
                <GraduationCap size={17} className="mt-0.5 shrink-0 text-accent" />
                <div>
                  <p className="text-sm font-semibold text-ink">
                    {profile.education.degree[language] ||
                      profile.education.degree.en}
                  </p>
                  <p className="text-xs text-muted">
                    {profile.education.university[language] ||
                      profile.education.university.en}{" "}
                    ·{" "}
                    {profile.education.expectedGraduation[language] ||
                      profile.education.expectedGraduation.en}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-b border-border pb-3">
                <Briefcase size={17} className="mt-0.5 shrink-0 text-accent" />
                <div>
                  <p className="text-sm font-semibold text-ink">
                    {language === "am"
                      ? "Software Development Intern — DocuVault"
                      : "Software Development Intern — DocuVault"}
                  </p>
                  <p className="text-xs text-muted">
                    {language === "am"
                      ? "አውቶሜትድ የPDF ሪፖርት እና E-Sign ስርዓት (v1.0)"
                      : "Automated Dynamic PDF Engine & E-Sign (v1.0)"}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-0.5">
                <span className="inline-flex items-center gap-2 text-xs text-muted">
                  <MapPin size={14} className="text-accent" />
                  {profile.location[language] || profile.location.en}
                </span>

                <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                  <Languages size={14} className="text-accent" />
                  {profile.languages
                    .map((l) => l.name[language] || l.name.en)
                    .join(" · ")}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Story, Engineering Approach & Stats */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="space-y-6"
          >
            <div className="space-y-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
              <p>{t.aboutText}</p>
              <p className="text-muted">{t.aboutSecondText}</p>
            </div>

            {/* Engineering Approach */}
            <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md hover:shadow-black/5 dark:hover:shadow-black/30 sm:p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                {t.howIBuild}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {t.howIBuildText}
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
              {profile.stats.map((stat) => {
                const Icon = STAT_ICONS[stat.id] || Layers;
                return (
                  <div
                    key={stat.id}
                    className="group rounded-2xl border border-border bg-surface p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/35"
                  >
                    <Icon
                      size={18}
                      className="text-accent transition-transform duration-300 group-hover:scale-110"
                    />
                    <p className="mt-3 font-mono text-2xl font-black tracking-tight text-ink sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs font-medium text-muted sm:text-sm">
                      {stat.label[language] || stat.label.en}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
