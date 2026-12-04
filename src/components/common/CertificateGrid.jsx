import { AnimatePresence, motion } from "framer-motion";
import { Award, ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { useEffect, useState } from "react";

import { useLanguage } from "../../context/LanguageContext";
import certificates from "../../data/certificates";

function CertificateGrid() {
  const { language, t } = useLanguage();
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visibleCertificates = showAll
    ? certificates
    : certificates.filter((cert) => cert.featured);

  const isLightboxOpen =
    lightboxIndex !== null &&
    lightboxIndex >= 0 &&
    lightboxIndex < visibleCertificates.length;
  const activeCert = isLightboxOpen ? visibleCertificates[lightboxIndex] : null;

  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKey = (e) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleCertificates.length) % visibleCertificates.length
        );
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleCertificates.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKey);
    };
  }, [isLightboxOpen, visibleCertificates.length]);

  const showPrev = () => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + visibleCertificates.length) % visibleCertificates.length
    );
  };

  const showNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleCertificates.length
    );
  };

  return (
    <div className="mt-16 border-t border-border pt-14">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 font-mono text-xs font-semibold text-accent">
            <Award size={13} />
            <span>{t.certification}</span>
          </div>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {t.certificatesTitle}
          </h3>
          <p className="mt-1.5 text-sm text-muted sm:text-base">
            {t.certificatesSubtitle}
          </p>
        </div>

        {certificates.length > 4 && (
          <button
            type="button"
            onClick={() => {
              setShowAll((prev) => !prev);
              setLightboxIndex(null);
            }}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 self-start rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-ink shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent hover:shadow-md active:scale-[0.98] sm:self-auto sm:text-sm"
          >
            {showAll
              ? t.showFeaturedCerts
              : `${t.showAllCerts} (${certificates.length})`}
          </button>
        )}
      </div>

      {/* Certificates Grid */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visibleCertificates.map((cert, idx) => {
          const title = cert.title[language] || cert.title.en;
          const issuer = cert.issuer[language] || cert.issuer.en;
          const date = cert.date[language] || cert.date.en;

          return (
            <motion.button
              key={cert.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.2) }}
              aria-label={`${title} — open certificate`}
              className="group flex cursor-zoom-in flex-col overflow-hidden rounded-2xl border border-border bg-surface text-left shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-accent/45 hover:shadow-xl hover:shadow-black/10 dark:hover:shadow-black/45 focus:outline-none"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-border bg-white p-2.5 dark:bg-zinc-900">
                <img
                  src={cert.image}
                  alt={title}
                  loading="lazy"
                  className="h-full w-full rounded-lg object-contain transition duration-300 group-hover:scale-[1.04]"
                />
                <span className="pointer-events-none absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white opacity-0 shadow-md backdrop-blur-md transition duration-200 group-hover:scale-105 group-hover:opacity-100">
                  <ZoomIn size={13} />
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <h4 className="line-clamp-2 text-sm font-bold leading-snug text-ink transition group-hover:text-accent">
                  {title}
                </h4>
                <div className="mt-2.5 flex items-center justify-between gap-2 text-xs text-muted">
                  <span className="truncate font-medium text-ink-secondary">
                    {issuer}
                  </span>
                  <span className="shrink-0 font-mono text-[11px]">{date}</span>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen && activeCert && (
          <div
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title[language] || activeCert.title.en}
          >
            <motion.div
              key="cert-lightbox-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />

            <motion.div
              key={activeCert.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-zinc-950 text-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <span className="font-mono text-xs text-zinc-400">
                  {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                  {String(visibleCertificates.length).padStart(2, "0")}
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

              <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black/50 p-4 sm:p-6">
                <img
                  src={activeCert.image}
                  alt={activeCert.title[language] || activeCert.title.en}
                  className="max-h-[68vh] w-auto max-w-full rounded-xl object-contain"
                />

                {visibleCertificates.length > 1 && (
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

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-5 py-4">
                <div>
                  <p className="text-sm font-bold text-white sm:text-base">
                    {activeCert.title[language] || activeCert.title.en}
                  </p>
                  <p className="text-xs text-zinc-400">
                    {activeCert.issuer[language] || activeCert.issuer.en}
                  </p>
                </div>
                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-300">
                  {activeCert.date[language] || activeCert.date.en}
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default CertificateGrid;
