import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "../hooks/useTheme";
import { useActiveSection } from "../hooks/useActiveSection";

// One list drives both the desktop links and the phone menu.
// `id` must match the id on that section in the page.
// Keep this in the SAME ORDER as the sections in App.jsx: the active-section
// highlight checks them in this order.
const NAV_LINKS = [
  { id: "Projects", label: "Projects" },
  { id: "Experience", label: "Experience" },
  { id: "Skills", label: "Skills" },
  { id: "About", label: "About" },
  { id: "Contact", label: "Contact", isButton: true },
];

// Defined outside the component so it's the same array on every render
// (useActiveSection's effect depends on it)
const SECTION_IDS = NAV_LINKS.map((link) => link.id);

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const activeId = useActiveSection(SECTION_IDS);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full bg-brand-900/70 backdrop-blur-xl border-b border-brand-500/20 z-[100]">
        <div className="max-w-6xl mx-auto flex items-center justify-between h-16 px-6">
          {/* Name links back to the top. It's not an <h1>: the page has one <h1>, in the hero */}
          <a
            href="#"
            className="font-heading text-xl font-bold cursor-pointer text-brand-100 hover:text-white transition-colors duration-300"
          >
            Sakina Vora
          </a>

          {/* Desktop links */}
          <ul className="gap-6 hidden md:flex items-center">
            {NAV_LINKS.map(({ id, label, isButton }) => {
              const isActive = activeId === id;
              return (
                <li
                  key={id}
                  className="transition-all duration-300 hover:scale-105"
                >
                  <a
                    href={`#${id}`}
                    onClick={closeMenu}
                    // Tells screen readers which link matches where you are
                    aria-current={isActive ? "location" : undefined}
                    className={
                      isButton
                        ? `text-sm cursor-pointer px-4 py-2 rounded-lg border transition-all duration-300 ${
                            isActive
                              ? "text-white bg-brand-400/40 border-brand-300/70"
                              : "text-brand-100 hover:text-white bg-brand-400/20 hover:bg-brand-400/30 border-brand-400/30 hover:border-brand-400/50"
                          }`
                        : `relative text-sm cursor-pointer transition-colors duration-300 ${
                            isActive
                              ? "text-white font-semibold"
                              : "text-brand-100 hover:text-white"
                          }`
                    }
                  >
                    {label}
                    {/* Underline that grows in from the left on the active link */}
                    {!isButton && (
                      <span
                        aria-hidden="true"
                        className={`absolute -bottom-1.5 left-0 h-0.5 w-full origin-left rounded-full bg-brand-300 transition-transform duration-300 ${
                          isActive ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    )}
                  </a>
                </li>
              );
            })}
            {/* Desktop: theme toggle after Contact */}
            <li>
              <ThemeToggle theme={theme} onToggle={toggleTheme} />
            </li>
          </ul>

          {/* Phones: theme toggle stays visible next to the menu button */}
          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <button
              className="text-2xl text-brand-100"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? <HiX /> : <HiMenu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Phone menu */}
      {menuOpen && (
        <div className="md:hidden fixed top-16 left-0 w-full bg-brand-900/95 backdrop-blur-lg shadow-lg z-40 border-b border-brand-500/20">
          <ul className="flex flex-col items-center gap-4 py-6 text-brand-100">
            {NAV_LINKS.map(({ id, label, isButton }) => {
              const isActive = activeId === id;
              return (
                <li
                  key={id}
                  className="transition-all duration-300 hover:scale-110"
                >
                  <a
                    href={`#${id}`}
                    onClick={closeMenu}
                    aria-current={isActive ? "location" : undefined}
                    className={
                      isButton
                        ? `px-4 py-2 rounded-lg border text-white transition-colors ${
                            isActive
                              ? "bg-brand-400/50 border-brand-300/70"
                              : "bg-brand-400/30 hover:bg-brand-400/40 border-brand-400/30"
                          }`
                        : `transition-colors ${
                            isActive
                              ? "text-brand-300 font-semibold"
                              : "hover:text-white"
                          }`
                    }
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </>
  );
}

export default Navbar;
