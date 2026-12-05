import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../context/LanguageContext";
import profile from "../../data/profile";

function UsaFlag({ className = "h-3.5 w-5" }) {
  return (
    <svg
      viewBox="0 0 28 20"
      className={`${className} shrink-0 rounded-[2px] shadow-2xs`}
      aria-hidden="true"
    >
      <rect width="28" height="20" fill="#ffffff" />
      <rect y="0" width="28" height="1.54" fill="#b22234" />
      <rect y="3.08" width="28" height="1.54" fill="#b22234" />
      <rect y="6.16" width="28" height="1.54" fill="#b22234" />
      <rect y="9.24" width="28" height="1.54" fill="#b22234" />
      <rect y="12.32" width="28" height="1.54" fill="#b22234" />
      <rect y="15.4" width="28" height="1.54" fill="#b22234" />
      <rect y="18.46" width="28" height="1.54" fill="#b22234" />
      <rect width="12.5" height="10.78" fill="#3c3b6e" />
      <g fill="#ffffff">
        <circle cx="2.2" cy="2" r="0.6" />
        <circle cx="4.8" cy="2" r="0.6" />
        <circle cx="7.4" cy="2" r="0.6" />
        <circle cx="10" cy="2" r="0.6" />
        <circle cx="3.5" cy="3.8" r="0.6" />
        <circle cx="6.1" cy="3.8" r="0.6" />
        <circle cx="8.7" cy="3.8" r="0.6" />
        <circle cx="2.2" cy="5.6" r="0.6" />
        <circle cx="4.8" cy="5.6" r="0.6" />
        <circle cx="7.4" cy="5.6" r="0.6" />
        <circle cx="10" cy="5.6" r="0.6" />
        <circle cx="3.5" cy="7.4" r="0.6" />
        <circle cx="6.1" cy="7.4" r="0.6" />
        <circle cx="8.7" cy="7.4" r="0.6" />
        <circle cx="2.2" cy="9.2" r="0.6" />
        <circle cx="4.8" cy="9.2" r="0.6" />
        <circle cx="7.4" cy="9.2" r="0.6" />
        <circle cx="10" cy="9.2" r="0.6" />
      </g>
    </svg>
  );
}

function EthiopiaFlag({ className = "h-3.5 w-5" }) {
  return (
    <svg
      viewBox="0 0 28 20"
      className={`${className} shrink-0 rounded-[2px] shadow-2xs`}
      aria-hidden="true"
    >
      <rect width="28" height="6.67" y="0" fill="#078930" />
      <rect width="28" height="6.67" y="6.67" fill="#fcdd09" />
      <rect width="28" height="6.67" y="13.33" fill="#da121a" />
      <circle cx="14" cy="10" r="4.3" fill="#0f47af" />
      <polygon
        points="14,6.4 14.9,9.1 17.7,9.1 15.4,10.7 16.3,13.4 14,11.8 11.7,13.4 12.6,10.7 10.3,9.1 13.1,9.1"
        fill="none"
        stroke="#fcdd09"
        strokeWidth="0.7"
      />
      <g stroke="#fcdd09" strokeWidth="0.55" strokeLinecap="round">
        <line x1="14" y1="6.1" x2="14" y2="7.2" />
        <line x1="17.7" y1="8.8" x2="16.7" y2="9.1" />
        <line x1="16.3" y1="13.2" x2="15.7" y2="12.3" />
        <line x1="11.7" y1="13.2" x2="12.3" y2="12.3" />
        <line x1="10.3" y1="8.8" x2="11.3" y2="9.1" />
      </g>
    </svg>
  );
}

const LANGUAGE_OPTIONS = [
  { code: "en", shortLabel: "EN", label: "English", Flag: UsaFlag },
  { code: "am", shortLabel: "አማ", label: "አማርኛ", Flag: EthiopiaFlag },
];

function LanguageDropdown({ language, changeLanguage, align = "right" }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const active =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language) || LANGUAGE_OPTIONS[0];
  const ActiveFlag = active.Flag;

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <div ref={dropdownRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select language"
        className="inline-flex h-9 items-center gap-2 rounded-full border border-border bg-surface px-3 text-xs font-semibold text-ink shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-sm"
      >
        <ActiveFlag />
        <span>{active.shortLabel}</span>
        <ChevronDown
          size={14}
          className={`text-muted transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            role="listbox"
            aria-label="Language options"
            className={`absolute top-full z-50 mt-2 w-40 overflow-hidden rounded-2xl border border-border bg-surface p-1.5 shadow-xl ${
              align === "left" ? "left-0" : "right-0"
            }`}
          >
            {LANGUAGE_OPTIONS.map((option) => {
              const OptionFlag = option.Flag;
              const isSelected = option.code === language;
              return (
                <button
                  key={option.code}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    changeLanguage(option.code);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold transition ${
                    isSelected
                      ? "bg-accent-soft text-accent"
                      : "text-ink-secondary hover:bg-surface-muted hover:text-ink"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <OptionFlag />
                    <span>{option.label}</span>
                  </span>
                  {isSelected && <Check size={14} className="shrink-0" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { language, changeLanguage, t } = useLanguage();

  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navItems = [
    { id: "home", label: t.home, href: "#home" },
    { id: "about", label: t.about, href: "#about" },
    { id: "skills", label: t.skills, href: "#skills" },
    { id: "experience", label: t.experience, href: "#experience" },
    { id: "projects", label: t.projects, href: "#projects" },
    { id: "gallery", label: t.gallery, href: "#gallery" },
    { id: "contact", label: t.contact, href: "#contact" },
  ];

  // Track scroll depth for subtle header elevation
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section in viewport
  useEffect(() => {
    const sectionIds = ["home", "about", "skills", "experience", "projects", "gallery", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close mobile drawer on Escape and lock background scroll while open
  useEffect(() => {
    if (!mobileMenu) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileMenu(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenu]);

  const handleNavigation = () => {
    setMobileMenu(false);
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 border-b border-border bg-nav backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? "shadow-md shadow-black/8 dark:shadow-black/40"
            : "shadow-xs shadow-black/5 dark:shadow-black/20"
        }`}
      >
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 sm:py-4"
          aria-label="Main navigation"
        >
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={handleNavigation}
            className="group flex items-center gap-2.5 rounded-xl text-ink"
          >
            <span className="h-8 w-8 overflow-hidden rounded-full border border-border bg-surface-muted transition group-hover:border-accent">
              <img
                src="/images/profile.png"
                alt={profile.name}
                className="h-full w-full object-cover object-top"
              />
            </span>
            <span className="text-base font-bold tracking-tight sm:text-lg">
              {profile.firstName}
              <span className="text-accent">.</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 rounded-full border border-border bg-surface/70 p-1 shadow-2xs lg:flex">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition duration-200 ${
                    isActive
                      ? "bg-surface-muted text-ink shadow-xs"
                      : "text-muted hover:bg-surface-muted/60 hover:text-ink"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Desktop Controls */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <LanguageDropdown
              language={language}
              changeLanguage={changeLanguage}
              align="right"
            />

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-ink shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent hover:shadow-sm active:scale-95"
              aria-label="Toggle dark and light theme"
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>

          {/* Mobile & Tablet Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <LanguageDropdown
              language={language}
              changeLanguage={changeLanguage}
              align="right"
            />

            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-ink transition hover:border-border-strong"
              aria-label="Toggle dark and light theme"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenu((open) => !open)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-ink transition hover:border-border-strong"
              aria-label={mobileMenu ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenu}
            >
              {mobileMenu ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenu && (
          <>
            <motion.div
              key="nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenu(false)}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden"
            />

            <motion.aside
              key="nav-drawer"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              aria-label="Mobile navigation"
              className="fixed left-4 right-4 top-[72px] z-50 rounded-2xl border border-border bg-surface p-5 shadow-2xl lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={handleNavigation}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition ${
                        isActive
                          ? "bg-accent-soft text-accent"
                          : "text-ink hover:bg-surface-muted"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      )}
                    </a>
                  );
                })}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
