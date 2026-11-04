"use client";

import * as React from "react";
import { IconMoon, IconSun } from "@tabler/icons-react";

// Dark is the default (no attribute). Light sets data-theme="light" on <html>.
export function ThemeToggle() {
  const [light, setLight] = React.useState(false);

  React.useEffect(() => {
    setLight(document.documentElement.getAttribute("data-theme") === "light");
  }, []);

  function toggle() {
    const next = !light;
    setLight(next);
    const el = document.documentElement;
    if (next) el.setAttribute("data-theme", "light");
    else el.removeAttribute("data-theme");
    try {
      localStorage.setItem("thj-ui-theme", next ? "light" : "dark");
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? "Switch to dark" : "Switch to light"}
      className="btn-sm"
    >
      {light ? <IconMoon /> : <IconSun />}
      <span>{light ? "Dark" : "Light"}</span>
    </button>
  );
}
