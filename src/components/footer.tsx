import "../assets/css/footer.css";
import { useI18n } from "../i18n/context";
import { ArrowUpIcon, GitHubIcon, LinkedInIcon } from "./icons";

function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-inner container">
        <p className="footer-copy">
          © {year} Erick Dutra. {t.footer.madeWith}
        </p>
        <div className="footer-actions">
          <a
            href="https://github.com/ErickDutra"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-icon"
            aria-label={`GitHub ${t.common.newTab}`}
          >
            <GitHubIcon width={18} height={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/erick-dutra/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-icon"
            aria-label={`LinkedIn ${t.common.newTab}`}
          >
            <LinkedInIcon width={18} height={18} />
          </a>
          <a href="#home" className="btn btn-icon" aria-label={t.footer.backToTop}>
            <ArrowUpIcon width={18} height={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
