import img from "../assets/imgs/foto-sobre.jpg";
import "../assets/css/about.css";
import CodeWindow from "../components/codeWindow";
import ItensContact from "../components/itensContact";
import { revealDelay } from "../hooks/useReveal";
import { useI18n, type Messages } from "../i18n/context";
import RichText from "../i18n/RichText";

type SkillArea = keyof Messages["about"]["skillAreas"];

// Tech names stay the same in every language; only "REST APIs" is translated.
const getSkills = (t: Messages): { area: SkillArea; items: string[] }[] => [
  {
    area: "backend",
    items: ["Java", "Spring Boot", "TypeScript", "Node.js", "RabbitMQ", t.about.restApis],
  },
  { area: "frontend", items: ["React", "TypeScript"] },
  { area: "mobile", items: ["Flutter", "Dart"] },
  { area: "dataDevops", items: ["PostgreSQL", "MySQL", "Docker"] },
];

function About() {
  const { t } = useI18n();
  const skills = getSkills(t);

  return (
    <section id="about" className="about section">
      <div className="about-inner container">
        <div className="about-photo reveal">
          <CodeWindow title={t.about.windowTitle}>
            <img
              src={img}
              alt={t.about.photoAlt}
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
            <p className="eyebrow">{t.about.eyebrow}</p>
            <h2 className="section-title">{t.about.title}</h2>
          </header>

          <div className="about-text reveal" style={revealDelay(0.08)}>
            {t.about.paragraphs.map((paragraph, i) => (
              <p key={i}>
                <RichText text={paragraph} />
              </p>
            ))}
          </div>

          <dl className="skills-grid reveal" style={revealDelay(0.14)}>
            {skills.map(({ area, items }) => (
              <div key={area} className="skill-card">
                <dt>{t.about.skillAreas[area]}</dt>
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
