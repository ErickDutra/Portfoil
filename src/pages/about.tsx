import img from "../assets/imgs/foto-sobre.jpg";
import "../assets/css/about.css";
import CodeWindow from "../components/codeWindow";
import ItensContact from "../components/itensContact";
import { revealDelay } from "../hooks/useReveal";

const skills = [
  {
    area: "Back-end",
    items: ["Java", "Spring Boot", "TypeScript", "Node.js", "RabbitMQ", "APIs REST"],
  },
  { area: "Front-end", items: ["React", "TypeScript"] },
  { area: "Mobile", items: ["Flutter", "Dart"] },
  { area: "Dados & DevOps", items: ["PostgreSQL", "MySQL", "Docker"] },
];

function About() {
  return (
    <section id="about" className="about section">
      <div className="about-inner container">
        <div className="about-photo reveal">
          <CodeWindow title="erick@dev: ~/sobre-mim">
            <img
              src={img}
              alt="Foto de Erick Dutra"
              width={720}
              height={960}
              loading="lazy"
              decoding="async"
            />
          </CodeWindow>
          <div className="about-photo-glow" aria-hidden="true" />
        </div>

        <div className="about-content">
          <header className="reveal">
            <p className="eyebrow">Sobre</p>
            <h2 className="section-title">Sobre mim</h2>
          </header>

          <div className="about-text reveal" style={revealDelay(0.08)}>
            <p>
              Sou desenvolvedor há quase 3 anos, com foco em <strong>back-end</strong> e em
              fazer sistemas diferentes funcionarem bem juntos.
            </p>
            <p>
              No dia a dia, cuido de regras de negócio e integrações: desenvolvo serviços em{" "}
              <strong>TypeScript</strong> e <strong>Node.js</strong>, faço integrações
              com sistemas fiscais e crio e otimizo queries no{" "}
              <strong>PostgreSQL</strong>. Também participo do desenvolvimento de produtos
              com <strong>LLMs e agentes de IA</strong> e atuei na migração de um sistema
              legado em <strong>Java</strong> para uma stack mais moderna, o que facilitou a
              manutenção e melhorou a performance. Além do código, acompanho os estagiários
              que chegam ao time e ajudo na adaptação deles.
            </p>
            <p>
              Fora do trabalho, gosto de tirar projetos do papel, como o{" "}
              <strong>MyEvent</strong>, uma plataforma de eventos feita com React,
              TypeScript e CI/CD com testes automatizados.
            </p>
          </div>

          <dl className="skills-grid reveal" style={revealDelay(0.14)}>
            {skills.map(({ area, items }) => (
              <div key={area} className="skill-card">
                <dt>{area}</dt>
                <dd>
                  <ul className="chip-list">
                    {items.map((i) => (
                      <li key={i} className="chip">
                        {i}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>

          <div className="reveal" style={revealDelay(0.2)}>
            <ItensContact />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
