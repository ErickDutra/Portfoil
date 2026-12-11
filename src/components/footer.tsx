import "../assets/css/footer.css";
import { ArrowUpIcon, GitHubIcon, LinkedInIcon } from "./icons";

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-inner container">
        <p className="footer-copy">
          © {year} Erick Dutra. Feito com React e TypeScript.
        </p>
        <div className="footer-actions">
          <a
            href="https://github.com/ErickDutra"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-icon"
            aria-label="GitHub (abre em nova aba)"
          >
            <GitHubIcon width={18} height={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/erick-dutra/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-icon"
            aria-label="LinkedIn (abre em nova aba)"
          >
            <LinkedInIcon width={18} height={18} />
          </a>
          <a href="#home" className="btn btn-icon" aria-label="Voltar ao topo">
            <ArrowUpIcon width={18} height={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
