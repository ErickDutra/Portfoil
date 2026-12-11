import AppBar from "./pages/appBar.tsx";
import HomePage from "./pages/home.tsx";
import About from "./pages/about.tsx";
import ProjectsPage from "./pages/projects.tsx";
import Footer from "./components/footer.tsx";
import { useReveal } from "./hooks/useReveal.ts";
import { useI18n } from "./i18n/context.ts";

function App() {
  useReveal();
  const { t } = useI18n();

  return (
    <div className="app">
      <a href="#main" className="skip-link">
        {t.common.skipToContent}
      </a>
      <AppBar />
      <main id="main">
        <HomePage />
        <About />
        <ProjectsPage />
      </main>
      <Footer />
    </div>
  );
}

export default App;
