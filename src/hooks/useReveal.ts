import { useEffect, type CSSProperties } from "react";

/**
 * Adds `is-visible` to every `.reveal` element once it reaches the viewport,
 * or once it is already above it (e.g. after jumping to #projects from the
 * menu). Checking positions on scroll, instead of relying only on
 * IntersectionObserver, means an element skipped by a fast scroll or an
 * anchor jump is never left hidden. Works in every mobile browser, unlike
 * CSS `animation-timeline: view()`.
 */
export function useReveal() {
  useEffect(() => {
    let pending = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)")
    );
    let frame = 0;

    const check = () => {
      frame = 0;
      const limit = window.innerHeight * 0.92;
      pending = pending.filter((el) => {
        if (el.getBoundingClientRect().top < limit) {
          el.classList.add("is-visible");
          return false;
        }
        return true;
      });
      if (pending.length === 0) stop();
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };

    const stop = () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    check();

    return () => {
      stop();
      cancelAnimationFrame(frame);
    };
  }, []);
}

/** Inline style that staggers a `.reveal` element's entrance. */
export function revealDelay(seconds: number): CSSProperties {
  return { "--delay": `${seconds}s` } as CSSProperties;
}
