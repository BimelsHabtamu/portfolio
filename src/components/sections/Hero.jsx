import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { useEffect, useState } from "react";

import { useLanguage } from "../../context/LanguageContext";
import { useTheme } from "../../context/ThemeContext";
import profile from "../../data/profile";
import socials from "../../data/socials";
import ResumeModal from "../common/ResumeModal";

const AUTO_SLIDE_MS = 4500;

/**
 * Full-bleed background showcase slides (profile photos + certificates).
 * Add project screenshots here once placed under /public/images/projects/.
 */
const HERO_SLIDES = [
  {
    id: "profile",
    src: "/images/profile.png",
    position: "object-top",
    label: { en: "Developer Portrait", am: "የፕሮፋይል ፎቶ" },
  },
  {
    id: "about",
    src: "/images/about.png",
    position: "object-top",
    label: { en: "Bimels Habtamu", am: "ቢምልስ ሀብታሙ" },
  },
  {
    id: "cert-freecodecamp",
    src: "/images/certificates/freecodecamp_frontend.jpg",
    position: "object-center",
    label: {
      en: "freeCodeCamp · Front-End Libraries V8",
      am: "freeCodeCamp · Front-End Libraries V8",
    },
  },
  {
    id: "cert-infnova",
    src: "/images/certificates/infnova-data-analytics.png",
    position: "object-center",
    label: {
      en: "INFNOVA · Python Data Analytics",
      am: "INFNOVA · Python Data Analytics",
    },
  },
  {
    id: "cert-udacity",
    src: "/images/certificates/udacity-programming.png",
    position: "object-center",
    label: {
      en: "Udacity / Accenture · Programming Fundamentals",
      am: "Udacity / Accenture · Programming Fundamentals",
    },
  },
  {
    id: "cert-datacamp",
    src: "/images/certificates/datacamp-python.png",
    position: "object-center",
    label: {
      en: "DataCamp · Python for Developers",
      am: "DataCamp · Python for Developers",
    },
  },
  {
    id: "cert-udara",
    src: "/images/certificates/Udera-project.png",
    position: "object-center",
    label: {
      en: "The Udara Project · Ambassador",
      am: "The Udara Project · አምባሳደር",
    },
  },
  {
    id: "cert-ideeza",
    src: "/images/certificates/ideeza-builders.jpg",
    position: "object-center",
    label: {
      en: "IDEEZA · Builders Challenge",
      am: "IDEEZA · Builders Challenge",
    },
  },
];

const HERO_SOCIAL_IDS = ["github", "linkedin", "telegram", "email"];

function Hero() {
  const { t, language } = useLanguage();
  const { theme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const isDark = theme === "dark";

  const [resumeOpen, setResumeOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[current % total];
  const heroSocials = socials.filter((s) => HERO_SOCIAL_IDS.includes(s.id));

  useEffect(() => {
    if (total <= 1 || paused || prefersReducedMotion) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, AUTO_SLIDE_MS);

    return () => clearInterval(timer);
  }, [total, paused, prefersReducedMotion]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.contact.email}`;
    }
  };

  const goPrev = () => setCurrent((prev) => (prev - 1 + total) % total);
  const goNext = () => setCurrent((prev) => (prev + 1) % total);

  return (
    <section
      id="home"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden bg-zinc-950 px-4 pb-8 pt-28 text-white sm:px-6 sm:pb-10 sm:pt-32"
    >
      {/* ===================================================
          FULL-WIDTH AUTO-CHANGING BACKGROUND IMAGE
      ==================================================== */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.img
            key={activeSlide.id}
            src={activeSlide.src}
            alt={activeSlide.label[language] || activeSlide.label.en}
            loading={current === 0 ? "eager" : "lazy"}
            initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: {
                duration: prefersReducedMotion ? 0 : 0.9,
                ease: "easeInOut",
              },
              scale: {
                duration: prefersReducedMotion ? 0 : 5,
                ease: "easeOut",
              },
            }}
            className={`absolute inset-0 h-full w-full object-cover ${activeSlide.position}`}
          />
        </AnimatePresence>

        {/* Dark gradient overlay for consistent readability across all images */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 transition-colors duration-300 ${
            isDark ? "bg-zinc-950/65" : "bg-zinc-950/55"
          }`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/85"
        />
      </div>

      {/* Subtle left/right slide buttons on desktop */}
      {total > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label={t.galleryPrevious}
            className="absolute left-4 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition hover:border-white/40 hover:bg-black/65 md:flex lg:left-6"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label={t.galleryNext}
            className="absolute right-4 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition hover:border-white/40 hover:bg-black/65 md:flex lg:right-6"
          >
            <ChevronRight size={18} />
          </button>
        </>
      )}

      {/* Top spacer to vertically balance content between navbar & bottom dots */}
      <div className="h-2 sm:h-4" aria-hidden="true" />

      {/* ===================================================
          CENTERED OVERLAID CONTENT
      ==================================================== */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center"
      >
        {/* Availability Pill */}
        <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/20 bg-black/45 px-4 py-1.5 text-xs font-medium text-zinc-100 backdrop-blur-md sm:text-sm">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="truncate">{t.heroStatusPill}</span>
        </div>

        {/* Name */}
        <h1 className="mt-6 text-4xl font-black leading-[1.06] tracking-tight text-white drop-shadow-sm sm:text-6xl lg:text-7xl">
          {profile.name}
        </h1>

        {/* Role + Tagline */}
        <p className="mt-4 max-w-2xl text-lg font-semibold leading-snug text-zinc-100 sm:text-2xl">
          <span className="text-indigo-300">{t.role}</span>{" "}
          <span className="text-zinc-400">—</span> {t.heroTagline}
        </p>

        {/* Short Description */}
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-200 sm:text-base lg:text-lg">
          {t.heroDescription}
        </p>

        {/* University & Location */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-zinc-300 sm:text-sm">
          <span className="inline-flex items-center gap-1.5">
            <GraduationCap size={15} className="text-indigo-300" />
            {profile.education.university[language] || profile.education.university.en} ·{" "}
            {profile.education.expectedGraduation[language] ||
              profile.education.expectedGraduation.en}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={15} className="text-indigo-300" />
            {profile.location[language] || profile.location.en}
          </span>
        </div>

        {/* CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#projects"
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-xl hover:shadow-accent/35 active:scale-[0.98]"
          >
            <span>{t.viewWork}</span>
            <ArrowRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </a>

          <button
            type="button"
            onClick={() => setResumeOpen(true)}
            aria-label="View resume"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-black/20 backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/20 hover:shadow-lg active:scale-[0.98]"
          >
            <Eye size={16} />
            <span>{t.viewResume}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-black/35 px-4 py-3 text-sm font-medium text-zinc-200 backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-white/40 hover:bg-black/50 hover:text-white active:scale-[0.98]"
          >
            {copied ? (
              <>
                <Check size={15} className="text-emerald-400" />
                <span className="text-emerald-300">{t.emailCopied}</span>
              </>
            ) : (
              <>
                <Copy size={15} />
                <span>{t.copyEmail}</span>
              </>
            )}
          </button>
        </div>

        {/* Quick Social Links */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
          {heroSocials.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target={social.id === "email" ? "_self" : "_blank"}
              rel="noreferrer"
              className="rounded-full border border-white/20 bg-black/35 px-3.5 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/15 hover:text-white hover:shadow-md"
            >
              {social.label}
            </a>
          ))}
        </div>
      </motion.div>

      {/* ===================================================
          BOTTOM NAVIGATION DOTS & SLIDE INDICATOR
      ==================================================== */}
      <div className="relative z-10 mt-10 flex w-full max-w-7xl flex-col items-center justify-center gap-2.5">
        {/* Dots */}
        <div
          className="flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Hero background slides"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === current;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={slide.label[language] || slide.label.en}
                onClick={() => setCurrent(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-8 bg-white"
                    : "w-2 bg-white/40 hover:bg-white/70"
                }`}
              />
            );
          })}
        </div>

        {/* Current Slide Label */}
        <p className="font-mono text-[11px] tracking-wide text-zinc-300/90">
          {String(current + 1).padStart(2, "0")}/
          {String(total).padStart(2, "0")} ·{" "}
          {activeSlide.label[language] || activeSlide.label.en}
        </p>
      </div>

      {/* Resume Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}

export default Hero;
