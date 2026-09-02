import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";
import { useTheme } from "../../context/ThemeContext";
import { SocialGrid } from "../common/SocialLinks";

/* ─────────────────────────────────────────────────────────────
   Static option lists (bilingual)
───────────────────────────────────────────────────────────── */
const PROJECT_TYPES = {
  en: [
    "Web Application",
    "Mobile Application",
    "UI/UX Design",
    "API / Backend",
    "Full Stack Project",
    "Consulting / Code Review",
    "Other",
  ],
  am: [
    "Web Application",
    "Mobile Application",
    "UI/UX Design",
    "API / Backend",
    "Full Stack Project",
    "ምክር / Code Review",
    "ሌላ",
  ],
};

const BUDGET_RANGES = {
  en: ["< $500", "$500 – $1,000", "$1,000 – $5,000", "$5,000 – $10,000", "$10,000+", "To be discussed"],
  am: ["< $500", "$500 – $1,000", "$1,000 – $5,000", "$5,000 – $10,000", "$10,000+", "ለሚወያዩበት"],
};

const TIMELINES = {
  en: ["< 1 week", "1 – 2 weeks", "1 month", "2 – 3 months", "3 – 6 months", "Flexible"],
  am: ["< 1 ሳምንት", "1 – 2 ሳምንት", "1 ወር", "2 – 3 ወር", "3 – 6 ወር", "ተለዋዋጭ"],
};

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  company: "",
  projectType: "",
  budget: "",
  timeline: "",
  details: "",
  consent: false,
};

function isValidEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

/* ─────────────────────────────────────────────────────────────
   Inline error message component
───────────────────────────────────────────────────────────── */
function FieldError({ msg }) {
  return (
    <AnimatePresence>
      {msg && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
          role="alert"
        >
          <AlertCircle size={13} className="shrink-0" />
          {msg}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

/* ─────────────────────────────────────────────────────────────
   Main component
───────────────────────────────────────────────────────────── */
function Contact() {
  const { t, language } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [serverError, setServerError] = useState("");
  const [charCount, setCharCount] = useState(0);

  /* ── Shared style strings ── */
  const inputBase = `w-full rounded-xl border px-4 py-3 text-sm outline-none transition
    focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20
    disabled:opacity-50
    ${isDark
      ? "border-white/10 bg-[#0d0d18] text-white placeholder:text-gray-600"
      : "border-gray-300 bg-white text-gray-900 placeholder:text-gray-400"}`;

  const errBorder = "border-red-400 focus:border-red-400 focus:ring-red-400/20";
  const labelClass = `mb-1.5 block text-sm font-semibold ${isDark ? "text-gray-200" : "text-gray-700"}`;
  const requiredStar = <span className="ml-0.5 text-red-400">*</span>;

  /* ── Field change handlers ── */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let val = type === "checkbox" ? checked : value;

    // Name & company: block digits
    if (name === "name" || name === "company") {
      val = val.replace(/[0-9]/g, "");
    }

    // Phone: only allow digits, +, -, (, ), spaces
    if (name === "phone") {
      val = val.replace(/[^0-9+()\-\s]/g, "");
    }

    setForm((p) => ({ ...p, [name]: val }));
    if (name === "details") setCharCount(val.length);
    setErrors((p) => ({ ...p, [name]: "" }));
    if (status === "error") setStatus("idle");
  };

  /* ── Validate all fields, return errors object ── */
  /* ── Validate all fields, return errors object ── */
  const validate = () => {
    const e = {};

    // Name: required, letters only (no digits), min 2 chars
    if (!form.name.trim())                      e.name = t.errRequired;
    else if (form.name.trim().length < 2)       e.name = t.errNameMin;

    // Email: required + format
    if (!form.email.trim())                     e.email = t.errRequired;
    else if (!isValidEmail(form.email))         e.email = t.errEmail;

    // Company: optional, but if filled must be ≥4 chars
    if (form.company.trim() && form.company.trim().length < 4)
                                                e.company = t.errCompanyMin;

    // Project type: required
    if (!form.projectType)                      e.projectType = t.errRequired;

    // Details: required, min 10 chars
    if (!form.details.trim())                   e.details = t.errRequired;
    else if (form.details.trim().length < 10)   e.details = t.errDetailsMin;

    // Consent: required
    if (!form.consent)                          e.consent = t.errConsent;

    return e;
  };
  /* ── Submit ── */
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setStatus("loading");
    setServerError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name:        form.name.trim(),
          email:       form.email.trim(),
          phone:       form.phone.trim(),
          company:     form.company.trim(),
          projectType: form.projectType,
          budget:      form.budget,
          timeline:    form.timeline,
          message:     form.details.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setServerError(data.error || t.messageError);
        return;
      }

      setStatus("success");
      setForm(EMPTY_FORM);
      setCharCount(0);
      setErrors({});
    } catch {
      setStatus("error");
      setServerError("Network error — please try again.");
    }
  };

  const isLoading = status === "loading";

  /* ── Card wrapper ── */
  const card = `rounded-2xl border p-7 sm:p-10 ${
    isDark ? "border-white/10 bg-white/[0.025]" : "border-gray-200 bg-white shadow-sm"
  }`;

  return (
    <section
      id="contact"
      className={`border-t px-4 py-28 sm:px-6 ${isDark ? "border-white/10" : "border-gray-200"}`}
    >
      <div className="mx-auto max-w-6xl">

        {/* ── Section header ── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-violet-500">
            {t.contactLabel}
          </p>
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
            {t.workTogether}
          </h2>
          <p className={`mt-4 text-base leading-7 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            {t.workTogetherSub}
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:items-start">

          {/* ── Left: info + social links ── */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className={`rounded-2xl border p-7 ${
              isDark
                ? "border-white/10 bg-white/[0.025]"
                : "border-gray-200 bg-white shadow-sm"
            }`}
          >
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-violet-500">
              {t.letsConnect}
            </p>
            <h3 className="mt-5 text-2xl font-black leading-snug">
              {t.contactTitle}
            </h3>
            <p className={`mt-4 text-sm leading-7 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
              {t.contactSideText}
            </p>

            <div className="mt-8">
              <p className={`mb-5 text-xs font-bold uppercase tracking-[0.25em] ${
                isDark ? "text-gray-500" : "text-gray-400"
              }`}>
                {language === "am" ? "ሶሻል ሚዲያ" : "Find me on"}
              </p>
              <SocialGrid />
            </div>
          </motion.div>

          {/* ── Right: form or success ── */}
          <div>

        {/* ── Success screen ── */}
          {status === "success" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`${card} flex flex-col items-center gap-5 py-16 text-center`}
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10">
              <CheckCircle2 size={34} className="text-emerald-400" />
            </span>
            <h3 className="text-2xl font-black">{t.messageSuccess.split("!")[0]}!</h3>
            <p className={`max-w-sm text-sm leading-7 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
              {t.messageSuccess.split("!")[1]?.trim()}
            </p>
            <button
              onClick={() => setStatus("idle")}
              className="mt-2 rounded-full border border-violet-500/40 px-6 py-2 text-sm font-semibold text-violet-400 transition hover:bg-violet-500/10"
            >
              {language === "am" ? "ሌላ መልዕክት ላክ" : "Send another message"}
            </button>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            onSubmit={handleSubmit}
            noValidate
            className={card}
          >

            {/* ── Row 1: Full Name + Email ── */}
            <div className="grid gap-5 sm:grid-cols-2">
              {/* Full Name */}
              <div>
                <label className={labelClass}>
                  {t.name}{requiredStar}
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder={t.namePlaceholder}
                  disabled={isLoading}
                  autoComplete="name"
                  className={`${inputBase} ${errors.name ? errBorder : ""}`}
                />
                <FieldError msg={errors.name} />
              </div>

              {/* Email */}
              <div>
                <label className={labelClass}>
                  {t.email}{requiredStar}
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder={t.emailPlaceholder}
                  disabled={isLoading}
                  autoComplete="email"
                  className={`${inputBase} ${errors.email ? errBorder : ""}`}
                />
                <FieldError msg={errors.email} />
              </div>
            </div>

            {/* ── Row 2: Phone + Company ── */}
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {/* Phone */}
              <div>
                <label className={labelClass}>{t.phoneNumber}</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder={t.phonePlaceholder}
                  disabled={isLoading}
                  autoComplete="tel"
                  className={inputBase}
                />
              </div>

              {/* Company */}
              <div>
                <label className={labelClass}>{t.company}</label>
                <input
                  type="text"
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder={t.companyPlaceholder}
                  disabled={isLoading}
                  autoComplete="organization"
                  className={inputBase}
                />
              </div>
            </div>

            {/* ── Project Type (full width) ── */}
            <div className="mt-5">
              <label className={labelClass}>
                {t.projectType}{requiredStar}
              </label>
              <select
                name="projectType"
                value={form.projectType}
                onChange={handleChange}
                disabled={isLoading}
                className={`${inputBase} ${errors.projectType ? errBorder : ""} ${
                  !form.projectType ? (isDark ? "text-gray-600" : "text-gray-400") : ""
                }`}
              >
                <option value="">{t.selectProjectType}</option>
                {PROJECT_TYPES[language].map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <FieldError msg={errors.projectType} />
            </div>

            {/* ── Row 3: Budget + Timeline ── */}
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {/* Budget */}
              <div>
                <label className={labelClass}>{t.budgetRange}</label>
                <select
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                  disabled={isLoading}
                  className={`${inputBase} ${
                    !form.budget ? (isDark ? "text-gray-600" : "text-gray-400") : ""
                  }`}
                >
                  <option value="">{t.selectBudget}</option>
                  {BUDGET_RANGES[language].map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Timeline */}
              <div>
                <label className={labelClass}>{t.timeline}</label>
                <select
                  name="timeline"
                  value={form.timeline}
                  onChange={handleChange}
                  disabled={isLoading}
                  className={`${inputBase} ${
                    !form.timeline ? (isDark ? "text-gray-600" : "text-gray-400") : ""
                  }`}
                >
                  <option value="">{t.selectTimeline}</option>
                  {TIMELINES[language].map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* ── Project Details (full width) ── */}
            <div className="mt-5">
              <label className={labelClass}>
                {t.message}{requiredStar}
              </label>
              <textarea
                name="details"
                value={form.details}
                onChange={handleChange}
                placeholder={t.messagePlaceholder}
                rows={6}
                maxLength={1000}
                disabled={isLoading}
                className={`${inputBase} resize-none ${errors.details ? errBorder : ""}`}
              />
              <div className="mt-1 flex items-start justify-between">
                <FieldError msg={errors.details} />
                <span className={`ml-auto text-xs ${isDark ? "text-gray-600" : "text-gray-400"}`}>
                  {charCount}/1000
                </span>
              </div>
            </div>

            {/* ── Consent checkbox ── */}
            <div className="mt-6">
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  name="consent"
                  checked={form.consent}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-violet-500"
                />
                <span className={`text-sm leading-6 ${
                  errors.consent
                    ? "text-red-400"
                    : isDark ? "text-gray-400" : "text-gray-600"
                }`}>
                  {t.consentText}{" "}
                  <span className="text-red-400">*</span>
                </span>
              </label>
              <FieldError msg={errors.consent} />
            </div>

            {/* ── Server-level error banner ── */}
            {status === "error" && serverError && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
              >
                <AlertCircle size={16} className="shrink-0" />
                {serverError}
              </motion.div>
            )}

            {/* ── Submit button ── */}
            <button
              type="submit"
              disabled={isLoading}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-3.5 text-sm font-bold text-white transition hover:bg-violet-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-10"
            >
              {isLoading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  {language === "am" ? "እየተላከ ነው…" : "Sending…"}
                </>
              ) : (
                <>
                  <Send size={17} />
                  {t.sendMessage}
                </>
              )}
            </button>
          </motion.form>
        )}
        </div>{/* end right column */}
        </div>{/* end grid */}
      </div>
    </section>
  );
}

export default Contact;
