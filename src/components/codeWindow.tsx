import type { ReactNode } from "react";

interface CodeWindowProps {
  title: string;
  children: ReactNode;
}

/** macOS-style window frame used around the hero GIF and the About photo. */
function CodeWindow({ title, children }: CodeWindowProps) {
  return (
    <div className="code-window">
      <div className="code-window-bar" aria-hidden="true">
        <span />
        <span />
        <span />
        <p>{title}</p>
      </div>
      <div className="code-window-body">{children}</div>
    </div>
  );
}

export default CodeWindow;
