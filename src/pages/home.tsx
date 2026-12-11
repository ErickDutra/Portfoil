import "../assets/css/home.css";
import img from "../assets/imgs/img-duck.gif";
import ButtonsHome from "../components/buttonsHome";
import { revealDelay } from "../hooks/useReveal";
import { useI18n } from "../i18n/context";

const stack = ["TypeScript", "Node.js", "PostgreSQL", "Java", "React"];

function HomePage() {
  const { t } = useI18n();

  return (
    <section id="home" className="home">
      <div className="home-inner container">
        <div className="home-content">
          <p className="eyebrow reveal">{t.home.eyebrow}</p>

          <h1 className="home-title reveal" style={revealDelay(0.05)}>
            {t.home.greeting} <span className="gradient-text">Erick Dutra</span>
          </h1>

          <ul
            className="chip-list home-stack reveal"
            style={revealDelay(0.15)}
            aria-label={t.home.stackLabel}
          >
            {stack.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>

          <div className="reveal" style={revealDelay(0.2)}>
            <ButtonsHome />
          </div>
        </div>

        <div className="home-visual reveal" style={revealDelay(0.15)}>
          <img
            className="home-duck"
            src={img}
            alt={t.home.duckAlt}
            width={640}
            height={640}
          />
          <div className="home-glow" aria-hidden="true" />
        </div>
      </div>

      <a href="#about" className="scroll-hint" aria-label={t.home.scrollHint}>
        <span />
      </a>
    </section>
  );
}

export default HomePage;
