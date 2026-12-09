import { useEffect, useState } from "react";

const STORAGE_KEY = "theme";

// The script in index.html has already put (or not put) the "dark" class on
// <html> before React loaded, so we just read what it decided.
const getInitialTheme = () =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  // Whenever `theme` changes, add/remove the "dark" class on <html>.
  // Every `bg-page`, `text-heading`, etc. then switches via the CSS variables.
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  // If the visitor hasn't picked a theme themselves, keep following their
  // device setting, even if it changes while the page is open
  // (e.g. a phone switching to dark mode at sunset).
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e) => {
      if (!localStorage.getItem(STORAGE_KEY)) {
        setTheme(e.matches ? "dark" : "light");
      }
    };
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";

    // Briefly enable colour transitions so the switch fades (see index.css)
    const root = document.documentElement;
    root.classList.add("theme-transition");
    window.setTimeout(() => root.classList.remove("theme-transition"), 300);

    // Once the visitor clicks the toggle, remember their choice
    localStorage.setItem(STORAGE_KEY, next);
    setTheme(next);
  };

  return { theme, toggleTheme };
}
