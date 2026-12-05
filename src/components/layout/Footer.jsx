import { useLanguage } from "../../context/LanguageContext";
import profile from "../../data/profile";
import { SocialRow } from "../common/SocialLinks";

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border bg-footer px-4 py-10 transition-colors duration-300 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold text-ink">{profile.name}</p>
          <p className="mt-0.5 text-xs text-muted">
            © {new Date().getFullYear()} {profile.name}. {t.footerRights}
          </p>
        </div>

        <SocialRow />

        <p className="font-mono text-xs text-muted">{t.builtWith}</p>
      </div>
    </footer>
  );
}

export default Footer;
