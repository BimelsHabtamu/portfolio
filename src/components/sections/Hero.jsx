import { motion } from "framer-motion";
import { ArrowRight, Check, Copy, Eye } from "lucide-react";
import { useState } from "react";

import { useLanguage } from "../../context/LanguageContext";
import profile from "../../data/profile";
import socials from "../../data/socials";
import ResumeModal from "../common/ResumeModal";

const HERO_SOCIAL_IDS = ["github", "linkedin", "telegram", "email"];

function Hero() {
  const { t } = useLanguage();
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const heroSocials = socials.filter((s) => HERO_SOCIAL_IDS.includes(s.id));

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.contact.email}`;
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col justify-end overflow-hidden pt-[68px] text-white"
      style={{
        background:
          "linear-gradient(180deg, #9E9FA4 0%, #909196 25%, #828388 50%, #737479 75%, #65666B 100%)",
      }}
    >
      {/* Matching subtle studio rim-light accent on right edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 75% 88%, rgba(57, 12, 33, 0.55) 0%, rgba(83, 50, 71, 0.25) 28%, transparent 60%)",
        }}
      />

      {/* Full-Height Seamless Portrait (zero card/box, uncropped head & shoulders) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[68px] flex items-end justify-center overflow-hidden">
        <img
          src="/images/profile.png"
          alt={profile.name}
          loading="eager"
          className="h-full w-full object-cover object-top sm:w-auto sm:max-w-full sm:object-contain sm:object-bottom"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          }}
        />
      </div>

      {/* Bottom readability gradient for action buttons */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-black/85 via-black/45 to-transparent"
      />

      {/* Bottom Action Dock */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-4 pb-8 text-center sm:px-6 sm:pb-10"
      >
        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="#projects"
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/30 transition duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-xl hover:shadow-accent/40 active:scale-[0.98]"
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
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/25 bg-black/50 px-6 py-3 text-sm font-semibold text-white shadow-md backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-white/55 hover:bg-black/70 active:scale-[0.98]"
          >
            <Eye size={16} />
            <span>{t.viewResume}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/20 bg-black/50 px-4 py-3 text-sm font-medium text-zinc-100 backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-white/50 hover:bg-black/70 hover:text-white active:scale-[0.98]"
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
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
          {heroSocials.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target={social.id === "email" ? "_self" : "_blank"}
              rel="noreferrer"
              className="rounded-full border border-white/20 bg-black/50 px-3.5 py-1.5 text-xs font-medium text-zinc-100 backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-white/50 hover:bg-black/70 hover:text-white hover:shadow-md"
            >
              {social.label}
            </a>
          ))}
        </div>
      </motion.div>

      {/* Resume Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}

export default Hero;
