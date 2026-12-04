import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, Printer, X } from "lucide-react";
import { useEffect, useRef } from "react";

import { useLanguage } from "../../context/LanguageContext";
import { useTheme } from "../../context/ThemeContext";

function ResumeModal({ isOpen, onClose }) {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const iframeRef = useRef(null);

  const resumeUrl = `/resume.html?theme=${theme}`;

  // Close on Escape key & lock body scroll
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

  const handlePrint = () => {
    try {
      const frameWindow = iframeRef.current?.contentWindow;
      if (frameWindow) {
        frameWindow.focus();
        frameWindow.print();
        return;
      }
    } catch {
      // Fallback to opening in new tab if print fails
    }
    window.open(resumeUrl, "_blank", "noreferrer");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[105] flex items-center justify-center p-3 sm:p-6 lg:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            key="resume-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            key="resume-modal"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="relative z-10 flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-2xl"
          >
            {/* Header */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3.5 sm:px-6 sm:py-4">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                <span
                  id="resume-modal-title"
                  className="text-sm font-bold text-ink sm:text-base"
                >
                  {t.resumeModalTitle}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Print / Save PDF */}
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-accent px-4 text-xs font-semibold text-white shadow-sm shadow-accent/25 transition duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-md sm:text-sm"
                >
                  <Printer size={15} />
                  <span>{t.printPdf}</span>
                </button>

                {/* Open in new tab */}
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={t.openNewTab}
                  title={t.openNewTab}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-muted text-ink-secondary transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
                >
                  <ExternalLink size={15} />
                </a>

                {/* Download HTML */}
                <a
                  href="/resume.html"
                  download="Bimels-Habtamu-Resume.html"
                  aria-label={t.downloadResume}
                  title={t.downloadResume}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-muted text-ink-secondary transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
                >
                  <Download size={15} />
                </a>

                {/* Close */}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t.closeModal}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-muted text-ink-secondary transition duration-200 hover:border-border-strong hover:text-ink"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            {/* Resume Frame */}
            <div className="relative min-h-0 flex-1 bg-bg">
              <iframe
                ref={iframeRef}
                src={resumeUrl}
                title="Resume Preview"
                className="h-full w-full border-0"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default ResumeModal;
