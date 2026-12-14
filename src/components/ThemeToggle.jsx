import { HiMoon, HiSun } from "react-icons/hi";

// Sun/moon button. The navbar is always dark teal, so the button's own
// colours don't change between themes, only the icon does.
function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-400/30 bg-brand-400/10 text-lg text-brand-100 transition-all duration-300 hover:bg-brand-400/25 hover:text-white hover:scale-105"
    >
      {/* Show the mode you'll switch TO: moon in light mode, sun in dark mode */}
      {isDark ? <HiSun /> : <HiMoon />}
    </button>
  );
}

export default ThemeToggle;
