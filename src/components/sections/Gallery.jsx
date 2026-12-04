import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { useLanguage } from "../../context/LanguageContext";
import certificates from "../../data/certificates";
import profile from "../../data/profile";
import SectionHeader from "../layout/SectionHeader";

const PHOTO_ITEMS = [
  {
    id: "photo-profile",
    filterKey: "photos",
    isPhoto: true,
    title: { en: profile.name, am: "ቢምልስ ሀብታሙ" },
    subtitle: {
      en: `${profile.role.en} · ${profile.education.university.en}`,
      am: `${profile.role.am} · ${profile.education.university.am}`,
    },
    date: { en: "2026", am: "2026" },
    image: "/images/profile.png",
  },
  {
    id: "photo-about",
    filterKey: "photos",
    isPhoto: true,
    title: { en: "Full Stack Developer Portrait", am: "የFull Stack Developer ፎቶ" },
    subtitle: { en: profile.location.en, am: profile.location.am },
    date: { en: "2026", am: "2026" },
    image: "/images/about.png",
  },
];

function mapCertCategory(category) {
  if (category === "web") return "web";
  if (category === "python") return "python";
  return "ai";
}

function Gallery() {
  const { t, language } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const allItems = useMemo(() => {
    const certItems = certificates.map((cert) => ({
      id: `cert-${cert.id}`,
      filterKey: mapCertCategory(cert.category),
      isPhoto: false,
      title: cert.title,
      subtitle: cert.issuer,
      date: cert.date,
      image: cert.image,
    }));
    return [...PHOTO_ITEMS, ...certItems];
  }, []);

  const filteredItems = useMemo(() => {
    if (activeFilter === "all") return allItems;
    return allItems.filter((item) => item.filterKey === activeFilter);
  }, [allItems, activeFilter]);

  const filters = [
    { key: "all", label: t.galleryAll },
    { key: "photos", label: t.galleryPhotos },
    { key: "web", label: t.galleryWeb },
    { key: "python", label: t.galleryPython },
    { key: "ai", label: t.galleryAI },
  ];

  const isLightboxOpen =
    lightboxIndex !== null && lightboxIndex >= 0 && lightboxIndex < filteredItems.length;
  const activeItem = isLightboxOpen ? filteredItems[lightboxIndex] : null;

  useEffect(() => {
    if (!isLightboxOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isLightboxOpen, filteredItems.length]);

  const handleFilterChange = (key) => {
    setActiveFilter(key);
    setLightboxIndex(null);
  };

  const showPrev = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  };

  const showNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  };

  return (
    <section
      id="gallery"
      className="border-t border-border bg-bg px-4 py-24 sm:px-6 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={t.galleryLabel}
            title={t.galleryTitle}
            subtitle={t.gallerySubtitle}
          />

          {/* Filter Pills */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Gallery category filters"
          >
            {filters.map((filter) => {
              const isSelected = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleFilterChange(filter.key)}
                  className={`min-h-[38px] rounded-full border px-4 py-1.5 text-xs font-semibold transition duration-200 sm:text-sm ${
                    isSelected
                      ? "border-accent bg-accent text-white shadow-sm shadow-accent/25"
                      : "border-border bg-surface text-muted hover:-translate-y-0.5 hover:border-accent/50 hover:text-ink hover:shadow-xs"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Masonry Gallery */}
        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {filteredItems.map((item, idx) => {
            const title = item.title[language] || item.title.en;
            const subtitle = item.subtitle[language] || item.subtitle.en;
            const date = item.date?.[language] || item.date?.en;

            return (
              <motion.figure
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                className="mb-5 break-inside-avoid overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent/45 hover:shadow-xl hover:shadow-black/10 dark:hover:shadow-black/45"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`${title} — open larger preview`}
                  className="group relative block w-full cursor-zoom-in text-left focus:outline-none"
                >
                  <div
                    className={`relative overflow-hidden ${
                      item.isPhoto
                        ? "bg-surface-muted"
                        : "bg-white p-2.5 dark:bg-zinc-900"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={title}
                      loading="lazy"
                      className={`w-full transition duration-500 group-hover:scale-[1.03] ${
                        item.isPhoto
                          ? "h-auto object-cover object-top"
                          : "h-auto rounded-lg object-contain"
                      }`}
                    />

                    {/* Hover zoom badge */}
                    <span className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white opacity-0 backdrop-blur-md transition duration-200 group-hover:opacity-100">
                      <ZoomIn size={15} />
                    </span>
                  </div>

                  <figcaption className="border-t border-border px-4 py-3.5">
                    <p className="text-sm font-bold leading-snug text-ink transition group-hover:text-accent">
                      {title}
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-2 text-xs text-muted">
                      <span className="truncate">{subtitle}</span>
                      {date && <span className="shrink-0 font-mono">{date}</span>}
                    </div>
                  </figcaption>
                </button>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* ===================================================
          LIGHTBOX MODAL
      ==================================================== */}
      <AnimatePresence>
        {isLightboxOpen && activeItem && (
          <div
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title[language] || activeItem.title.en}
          >
            {/* Backdrop */}
            <motion.div
              key="lightbox-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Content */}
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-zinc-950 text-white shadow-2xl"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
                <span className="font-mono text-xs text-zinc-400">
                  {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                  {String(filteredItems.length).padStart(2, "0")}
                </span>

                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label={t.closeModal}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Image Stage */}
              <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black/50 p-4 sm:p-6">
                <img
                  src={activeItem.image}
                  alt={activeItem.title[language] || activeItem.title.en}
                  className="max-h-[68vh] w-auto max-w-full rounded-xl object-contain"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label={t.galleryPrevious}
                      className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur-md transition hover:bg-black/90 sm:left-5"
                    >
                      <ChevronLeft size={20} />
                    </button>

                    <button
                      type="button"
                      onClick={showNext}
                      aria-label={t.galleryNext}
                      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur-md transition hover:bg-black/90 sm:right-5"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              {/* Caption Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-5 py-4">
                <div>
                  <p className="text-sm font-bold text-white sm:text-base">
                    {activeItem.title[language] || activeItem.title.en}
                  </p>
                  <p className="text-xs text-zinc-400">
                    {activeItem.subtitle[language] || activeItem.subtitle.en}
                  </p>
                </div>
                {activeItem.date && (
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-300">
                    {activeItem.date[language] || activeItem.date.en}
                  </span>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Gallery;
