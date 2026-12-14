import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { HiArrowUp } from "react-icons/hi";

// Ring geometry: the progress ring is an SVG circle whose visible stroke
// length grows from 0 to the full circumference as you scroll.
const RADIUS = 22;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function ScrollToTop() {
  const [progress, setProgress] = useState(0); // 0 = top, 1 = bottom
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = null;

    const update = () => {
      frame = null;
      const scrolled = window.scrollY;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(scrolled / scrollable, 1) : 0);
      // Show once the visitor has scrolled past most of the hero section
      setVisible(scrolled > window.innerHeight * 0.8);
    };

    // Scroll events fire very often; requestAnimationFrame limits the
    // work to once per frame so scrolling stays smooth.
    const handleScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          title="Back to top"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          // z-[90]: above the page, below the navbar (100) and modals (110)
          className="group fixed bottom-4 right-4 z-[90] flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg shadow-brand-900/30 transition-colors hover:bg-brand-500 sm:bottom-8 sm:right-8"
        >
          {/* Progress ring. -rotate-90 makes it start at 12 o'clock */}
          <svg
            className="absolute inset-0 h-full w-full -rotate-90"
            viewBox="0 0 56 56"
            aria-hidden="true"
          >
            {/* Faint full track */}
            <circle
              cx="28"
              cy="28"
              r={RADIUS}
              fill="none"
              strokeWidth="3"
              className="stroke-white/20"
            />
            {/* Filled part: dashoffset hides the portion not yet scrolled */}
            <circle
              cx="28"
              cy="28"
              r={RADIUS}
              fill="none"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
              className="stroke-brand-200"
            />
          </svg>
          <HiArrowUp className="relative text-lg sm:text-xl transition-transform group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export default ScrollToTop;
