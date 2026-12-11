import "../assets/css/projects.css";
import json from "../assets/projetos/projetos.json";
import { ExternalIcon, GitHubIcon, GlobeIcon } from "../components/icons";
import { revealDelay } from "../hooks/useReveal";

interface ProjectItem {
  id: number;
  titulo: string;
  descricao: string;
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
  return (
    <section id="projects" className="projects section">
      <div className="container">
        <header className="section-head center reveal">
          <p className="eyebrow">Portfólio</p>
          <h2 className="section-title">Meus projetos</h2>
          <p className="section-subtitle">
            Uma seleção de projetos em back-end, web e mobile.
          </p>
        </header>

        <ul className="projects-grid">
          {projects.map((project, index) => {
            const imageUrl = resolveImage(project.imagem);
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
                  <p className="project-description">{project.descricao}</p>

                  {project.ferramentas.length > 0 && (
                    <ul className="project-tech" aria-label="Tecnologias usadas">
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
                        Ver site
                        <ExternalIcon width={15} height={15} className="project-link-ext" />
                        <span className="sr-only"> do {project.titulo} (abre em nova aba)</span>
                      </>
                    ) : (
                      <>
                        <GitHubIcon width={18} height={18} />
                        Ver código
                        <ExternalIcon width={15} height={15} className="project-link-ext" />
                        <span className="sr-only"> de {project.titulo} no GitHub (abre em nova aba)</span>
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
            Ver todos no GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default ProjectsPage;
