import { motion } from "framer-motion";
import { Database, Layout, Server, Sparkles, Wrench } from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";
import { skillCategories } from "../../data/skills";
import SectionHeader from "../layout/SectionHeader";

const CATEGORY_ICONS = {
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
  ai: Sparkles,
};

function Skills() {
  const { t, language } = useLanguage();

  return (
    <section
      id="skills"
      className="border-t border-border bg-bg px-4 py-24 sm:px-6 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow={t.skillsLabel}
          title={t.skillsTitle}
          subtitle={t.skillsSubtitle}
        />

        {/* Categorized Skills Matrix */}
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id] || Layout;
            const label = category.label[language] || category.label.en;
            const description =
              category.description[language] || category.description.en;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group flex flex-col rounded-3xl border border-border bg-surface p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/35"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-accent-soft text-accent transition duration-300 group-hover:scale-105 group-hover:border-accent/40">
                    <Icon size={18} />
                  </span>
                  <h3 className="text-lg font-bold text-ink transition-colors duration-200 group-hover:text-accent">
                    {label}
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
                  {category.items.map((item) => {
                    const isCore = item.level === "Core";
                    return (
                      <span
                        key={item.name}
                        className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-medium transition duration-200 hover:-translate-y-0.5 hover:shadow-xs ${
                          isCore
                            ? "border-accent/30 bg-accent-soft text-ink hover:border-accent/60"
                            : "border-border bg-surface-muted text-ink-secondary hover:border-border-strong hover:text-ink"
                        }`}
                      >
                        <span>{item.name}</span>
                        {isCore && (
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-accent"
                            title={t.skillLevelCore}
                          />
                        )}
                      </span>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
