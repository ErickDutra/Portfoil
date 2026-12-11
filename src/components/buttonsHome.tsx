import "../assets/css/buttonsHome.css";
import curriculo from "../assets/curriculo.pdf";
import { ArrowRightIcon, DownloadIcon, GitHubIcon, LinkedInIcon } from "./icons";

function ButtonsHome() {
  return (
    <div className="home-buttons">
      <a href="#projects" className="btn btn-primary">
        Ver projetos
        <ArrowRightIcon className="icon-shift" width={18} height={18} />
      </a>

      <a href={curriculo} download="Curriculo-Erick-Dutra.pdf" className="btn btn-secondary">
        <DownloadIcon width={18} height={18} />
        Currículo
      </a>

      <div className="home-socials">
        <a
          href="https://github.com/ErickDutra"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-icon"
          aria-label="GitHub (abre em nova aba)"
          title="GitHub"
        >
          <GitHubIcon />
        </a>
        <a
          href="https://www.linkedin.com/in/erick-dutra/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-icon"
          aria-label="LinkedIn (abre em nova aba)"
          title="LinkedIn"
        >
          <LinkedInIcon />
        </a>
      </div>
    </div>
  );
}

export default ButtonsHome;
