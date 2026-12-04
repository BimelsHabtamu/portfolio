import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import { useState } from "react";

import { useLanguage } from "../../context/LanguageContext";
import profile from "../../data/profile";
import { primarySocials, secondarySocials } from "../../data/socials";
import SectionHeader from "../layout/SectionHeader";

const TOPICS = {
  en: [
    "Job / Internship",
    "Project Inquiry",
    "Collaboration",
    "General Message",
  ],
  am: [
    "የስራ / Internship እድል",
    "የፕሮጀክት ጥያቄ",
    "ትብብር",
    "አጠቃላይ መልዕክት",
  ],
};

const EMPTY_FORM = {
  name: "",
  email: "",
  topic: "",
  message: "",
};

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function FieldError({ msg }) {
  return (
    <AnimatePresence>
      {msg && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-500 dark:text-red-400"
          role="alert"
        >
          <AlertCircle size={13} className="shrink-0" />
          <span>{msg}</span>
        </motion.p>
      )}
    </AnimatePresence>
  );
}

function Contact() {
  const { t, language } = useLanguage();

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [serverError, setServerError] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const topics = TOPICS[language] || TOPICS.en;
  const isLoading = status === "loading";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    if (status === "error") setStatus("idle");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.contact.email}`;
    }
  };

  const validate = () => {
    const nextErrors = {};
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName) nextErrors.name = t.errRequired;
    else if (trimmedName.length < 2) nextErrors.name = t.errNameMin;

    if (!trimmedEmail) nextErrors.email = t.errRequired;
    else if (!isValidEmail(trimmedEmail)) nextErrors.email = t.errEmail;

    if (!trimmedMessage) nextErrors.message = t.errRequired;
    else if (trimmedMessage.length < 10) nextErrors.message = t.errDetailsMin;

    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("loading");
    setServerError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          projectType: form.topic || "Portfolio Inquiry",
          message: form.message.trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setStatus("error");
        setServerError(data.error || t.messageError);
        return;
      }

      setStatus("success");
      setForm(EMPTY_FORM);
      setErrors({});
    } catch {
      setStatus("error");
      setServerError(t.networkError);
    }
  };

  const inputBase =
    "w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-ink placeholder:text-muted/70 outline-none transition duration-200 focus:border-accent focus:ring-2 focus:ring-accent/20 disabled:opacity-50";
  const errorBorder =
    "border-red-500/70 focus:border-red-500 focus:ring-red-500/20";

  return (
    <section
      id="contact"
      className="border-t border-border bg-bg px-4 py-24 sm:px-6 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow={t.contactLabel}
          title={t.contactTitle}
          subtitle={t.contactDescription}
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.95fr_1.25fr] lg:items-start lg:gap-10">
          {/* ===================================================
              LEFT: QUICK CONTACT INFO & PRIMARY LINKS
          ==================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="space-y-5"
          >
            {/* Friendly Intro + Direct Email Copy Card */}
            <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm transition duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/35 sm:p-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 font-mono text-xs font-semibold text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {t.availability}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {t.contactSideText}
              </p>

              {/* Direct Email Box */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface-muted/70 p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-accent">
                    <Mail size={17} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      {t.email}
                    </p>
                    <a
                      href={`mailto:${profile.contact.email}`}
                      className="block truncate text-sm font-semibold text-ink transition hover:text-accent"
                    >
                      {profile.contact.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-ink shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={13} className="text-emerald-500" />
                      <span className="text-emerald-600 dark:text-emerald-400">
                        {t.emailCopied}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>{t.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Primary Channels Grid */}
            <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                {t.quickLinksLabel}
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {primarySocials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target={social.id === "email" ? "_self" : "_blank"}
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface-muted/50 px-4 py-3.5 transition duration-200 hover:-translate-y-0.5 hover:border-accent/45 hover:bg-surface hover:shadow-md hover:shadow-black/5 dark:hover:shadow-black/30"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-ink transition group-hover:text-accent">
                        {social.label}
                      </p>
                      <p className="truncate font-mono text-xs text-muted">
                        {social.handle}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="shrink-0 text-muted transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    />
                  </a>
                ))}
              </div>

              {/* Compact Secondary Socials */}
              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4">
                <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-muted">
                  {t.moreSocialsLabel}:
                </span>
                {secondarySocials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-border bg-surface-muted/60 px-3 py-1 text-xs font-medium text-ink-secondary transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ===================================================
              RIGHT: CLEAN CONTACT FORM
          ==================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.06, ease: "easeOut" }}
          >
            {status === "success" ? (
              <div className="flex flex-col items-center gap-4 rounded-3xl border border-border bg-surface px-6 py-16 text-center shadow-sm sm:px-10">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                  <CheckCircle2 size={34} />
                </span>
                <h3 className="text-2xl font-black text-ink">
                  {t.messageSuccessTitle}
                </h3>
                <p className="max-w-sm text-sm leading-relaxed text-muted">
                  {t.messageSuccess}
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-2 inline-flex min-h-[42px] items-center rounded-xl border border-border bg-surface-muted px-5 py-2 text-sm font-semibold text-ink transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
                >
                  {t.sendAnother}
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-8"
              >
                {/* Name & Email */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-sm font-semibold text-ink"
                    >
                      {t.name} <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder={t.namePlaceholder}
                      disabled={isLoading}
                      autoComplete="name"
                      className={`${inputBase} ${errors.name ? errorBorder : ""}`}
                    />
                    <FieldError msg={errors.name} />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-sm font-semibold text-ink"
                    >
                      {t.email} <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder={t.emailPlaceholder}
                      disabled={isLoading}
                      autoComplete="email"
                      className={`${inputBase} ${errors.email ? errorBorder : ""}`}
                    />
                    <FieldError msg={errors.email} />
                  </div>
                </div>

                {/* Optional Topic Pills */}
                <div className="mt-5">
                  <p className="mb-2 text-sm font-semibold text-ink">
                    {t.topicLabel}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {topics.map((topicOption) => {
                      const active = form.topic === topicOption;
                      return (
                        <button
                          key={topicOption}
                          type="button"
                          disabled={isLoading}
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              topic: active ? "" : topicOption,
                            }))
                          }
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition duration-200 ${
                            active
                              ? "border-accent bg-accent text-white shadow-xs"
                              : "border-border bg-surface-muted text-ink-secondary hover:-translate-y-0.5 hover:border-accent/50 hover:text-ink"
                          }`}
                        >
                          {topicOption}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Message */}
                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-sm font-semibold text-ink"
                  >
                    {t.message} <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder={t.messagePlaceholder}
                    rows={5}
                    maxLength={1000}
                    disabled={isLoading}
                    className={`${inputBase} resize-none ${
                      errors.message ? errorBorder : ""
                    }`}
                  />
                  <div className="mt-1.5 flex items-start justify-between gap-2">
                    <FieldError msg={errors.message} />
                    <span className="ml-auto font-mono text-[11px] text-muted">
                      {form.message.length}/1000
                    </span>
                  </div>
                </div>

                {/* Server Error Banner */}
                {status === "error" && serverError && (
                  <div
                    role="alert"
                    className="mt-5 flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500 dark:text-red-400"
                  >
                    <AlertCircle size={16} className="shrink-0" />
                    <span>{serverError}</span>
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-accent px-8 py-3 text-sm font-semibold text-white shadow-md shadow-accent/20 transition duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-lg hover:shadow-accent/30 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {isLoading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>{t.sendingMessage}</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>{t.sendMessage}</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
