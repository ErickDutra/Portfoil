import "../assets/css/home.css";
import img from "../assets/imgs/img-duck.gif";
import ButtonsHome from "../components/buttonsHome";
import { revealDelay } from "../hooks/useReveal";

const stack = ["TypeScript", "Node.js", "PostgreSQL", "Java", "React"];

function HomePage() {
  return (
    <section id="home" className="home">
      <div className="home-inner container">
        <div className="home-content">
          <p className="eyebrow reveal">Desenvolvedor Full Stack</p>

          <h1 className="home-title reveal" style={revealDelay(0.05)}>
            Olá, eu sou o <span className="gradient-text">Erick Dutra</span>
          </h1>

          <p className="home-lead reveal" style={revealDelay(0.1)}>
            Há quase 3 anos construo back-ends que conversam com vários sistemas. Hoje
            cuido de regras de negócio e integrações com sistemas fiscais, usando{" "}
            <strong>TypeScript</strong>, <strong>Node.js</strong> e{" "}
            <strong>PostgreSQL</strong>.
          </p>

          <ul
            className="chip-list home-stack reveal"
            style={revealDelay(0.15)}
            aria-label="Principais tecnologias"
          >
            {stack.map((t) => (
              <li key={t} className="chip">
                {t}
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
            alt="Pato em pixel art programando em um notebook"
            width={640}
            height={640}
          />
          <div className="home-glow" aria-hidden="true" />
        </div>
      </div>

      <a href="#about" className="scroll-hint" aria-label="Rolar para a seção Sobre">
        <span />
      </a>
    </section>
  );
}

export default HomePage;
