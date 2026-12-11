import "../assets/css/projects.css";
import json from "../assets/projetos/projetos.json";
import { ExternalIcon, GitHubIcon, GlobeIcon } from "../components/icons";
import { revealDelay } from "../hooks/useReveal";
import { format, useI18n } from "../i18n/context";

interface ProjectItem {
  /** Also the key of the description in src/i18n/locales/*.json (projects.descriptions). */
  id: number;
  titulo: string;
  ferramentas: string[];
  link: string;
  imagem: string;
  /** "site": link goes to the live site (private repo). Default: GitHub repo. */
  tipo?: "site" | "repositorio";
}

interface ProjectsData {
  itens: (Omit<ProjectItem, "ferramentas" | "tipo"> & {
    ferramentas?: string[];
    tipo?: string;
  })[];
}

// Eager glob at module level: Vite bundles every screenshot and returns the
// final hashed URL (already prefixed with the GitHub Pages `base`).
const imageModules = import.meta.glob<string>(
  "../assets/projetos/image/*.{png,jpg,jpeg,svg,webp}",
  { eager: true, import: "default" }
);

const resolveImage = (fileName: string) =>
  imageModules[`../assets/projetos/image/${fileName}`];

// Readable names for the skillicons.dev ids used in projetos.json.
const techNames: Record<string, string> = {
  react: "React",
  typescript: "TypeScript",
  ts: "TypeScript",
  javascript: "JavaScript",
  js: "JavaScript",
  flutter: "Flutter",
  dart: "Dart",
  java: "Java",
  spring: "Spring Boot",
  postgres: "PostgreSQL",
  postgresql: "PostgreSQL",
  mysql: "MySQL",
  docker: "Docker",
  nodejs: "Node.js",
};

function techName(url: string) {
  const id = new URL(url).searchParams.get("i") ?? url;
  return techNames[id] ?? id.charAt(0).toUpperCase() + id.slice(1);
}

const projects: ProjectItem[] = (json as ProjectsData).itens.map((item) => ({
  ...item,
  ferramentas: item.ferramentas ?? [],
  tipo: item.tipo === "site" ? "site" : "repositorio",
}));

function ProjectsPage() {
  const { locale, t } = useI18n();
  const descriptions: Record<string, string | undefined> = t.projects.descriptions;

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <header className="section-head center reveal">
          <p className="eyebrow">{t.projects.eyebrow}</p>
          <h2 className="section-title">{t.projects.title}</h2>
          <p className="section-subtitle">{t.projects.subtitle}</p>
        </header>

        <ul className="projects-grid">
          {projects.map((project, index) => {
            const imageUrl = resolveImage(project.imagem);
            const description = descriptions[project.id];
            if (!description && import.meta.env.DEV) {
              console.warn(
                `[i18n] Missing projects.descriptions["${project.id}"] for locale "${locale}"`
              );
            }
            return (
              <li
                key={project.id}
                className="project-card reveal"
                style={revealDelay(Math.min(index % 3, 2) * 0.08)}
              >
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-media"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  {imageUrl && (
                    <img
                      src={imageUrl}
                      alt=""
                      width={1280}
                      height={720}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                </a>

                <div className="project-body">
                  <h3 className="project-title">{project.titulo}</h3>
                  {description && <p className="project-description">{description}</p>}

                  {project.ferramentas.length > 0 && (
                    <ul className="project-tech" aria-label={t.projects.techLabel}>
                      {project.ferramentas.map((tech) => {
                        const name = techName(tech);
                        return (
                          <li key={tech}>
                            <img src={tech} alt="" width={20} height={20} loading="lazy" />
                            {name}
                          </li>
                        );
                      })}
                    </ul>
                  )}

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    {project.tipo === "site" ? (
                      <>
                        <GlobeIcon width={18} height={18} />
                        {t.projects.viewSite}
                        <ExternalIcon width={15} height={15} className="project-link-ext" />
                        <span className="sr-only">
                          {" "}
                          {format(t.projects.viewSiteSr, { title: project.titulo })}
                        </span>
                      </>
                    ) : (
                      <>
                        <GitHubIcon width={18} height={18} />
                        {t.projects.viewCode}
                        <ExternalIcon width={15} height={15} className="project-link-ext" />
                        <span className="sr-only">
                          {" "}
                          {format(t.projects.viewCodeSr, { title: project.titulo })}
                        </span>
                      </>
                    )}
                  </a>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="projects-more reveal">
          <a
            href="https://github.com/ErickDutra?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <GitHubIcon width={18} height={18} />
            {t.projects.viewAll}
          </a>
        </div>
      </div>
    </section>
  );
}

export default ProjectsPage;
