import "../assets/css/buttonsHome.css";
import { DEFAULT_LOCALE, format, useI18n, type Locale } from "../i18n/context";
import { ArrowRightIcon, DownloadIcon, GitHubIcon, LinkedInIcon } from "./icons";

// One file per locale: src/assets/curriculo/curriculo-<locale>.pdf
// (curriculo-pt-BR.pdf, curriculo-it.pdf, curriculo-en.pdf…).
// A locale without its own file falls back to the pt-BR resume.
const resumeModules = import.meta.glob<string>("../assets/curriculo/curriculo-*.pdf", {
  eager: true,
  import: "default",
});

const resumePath = (locale: Locale) => `../assets/curriculo/curriculo-${locale}.pdf`;

function resumeFor(locale: Locale): { url: string; lang: Locale } {
  const own = resumeModules[resumePath(locale)];
  if (own) return { url: own, lang: locale };
  return { url: resumeModules[resumePath(DEFAULT_LOCALE)], lang: DEFAULT_LOCALE };
}

function ButtonsHome() {
  const { locale, t } = useI18n();
  const resume = resumeFor(locale);
  // Tell the visitor when they'll get the Portuguese file instead of their language.
  const resumeLabel =
    resume.lang === locale
      ? t.home.resume
      : format(t.home.resumeFallback, { label: t.home.resume });

  return (
    <div className="home-buttons">
      <a href="#projects" className="btn btn-primary">
        {t.home.viewProjects}
        <ArrowRightIcon className="icon-shift" width={18} height={18} />
      </a>

      <a
        href={resume.url}
        hrefLang={resume.lang}
        download={t.home.resumeFile}
        className="btn btn-secondary"
      >
        <DownloadIcon width={18} height={18} />
        {resumeLabel}
      </a>

      <div className="home-socials">
        <a
          href="https://github.com/ErickDutra"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-icon"
          aria-label={`GitHub ${t.common.newTab}`}
          title="GitHub"
        >
          <GitHubIcon />
        </a>
        <a
          href="https://www.linkedin.com/in/erick-dutra/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-icon"
          aria-label={`LinkedIn ${t.common.newTab}`}
          title="LinkedIn"
        >
          <LinkedInIcon />
        </a>
      </div>
    </div>
  );
}

export default ButtonsHome;
