import { useEffect, useState } from "react";
import "../assets/css/appBar.css";
import img from "../assets/imgs/logo.png";
import { CloseIcon, MenuIcon } from "../components/icons";
import LanguageSwitcher from "../components/languageSwitcher";
import { useI18n } from "../i18n/context";

const links = ["home", "about", "projects"] as const;

function AppBar() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  // Solid background once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const sections = links
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu with Escape, or when the screen grows to desktop.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 721px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <header
      className={`appbar${scrolled || open ? " is-scrolled" : ""}${
        open ? " is-open" : ""
      }`}
    >
      <div className="appbar-inner container">
        <a href="#home" className="appbar-logo" onClick={() => setOpen(false)}>
          <img src={img} alt="" width={40} height={40} />
          <span>Erick Dutra</span>
        </a>

        {/* DOM order (toggle → nav → switcher) is the Tab order: on desktop the
            toggle is hidden, so links come before the switcher, as on screen; on
            mobile the toggle leads straight into the menu it opens. */}
        <div className="appbar-actions">
          <button
            type="button"
            className="appbar-toggle"
            aria-expanded={open}
            aria-controls="main-nav"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon width={22} height={22} /> : <MenuIcon width={22} height={22} />}
          </button>

          <nav id="main-nav" className="appbar-nav" aria-label={t.nav.label}>
            <ul>
              {links.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className={active === id ? "is-active" : undefined}
                    aria-current={active === id ? "true" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}

export default AppBar;
