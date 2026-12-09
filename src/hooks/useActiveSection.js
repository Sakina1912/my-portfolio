import { useEffect, useState } from "react";

// Returns the id of the section currently on screen (or null on the hero).
//
// How it decides: imagine a line 40% of the way down the screen. The active
// section is the last one whose top edge has scrolled above that line.
// When you reach the very bottom of the page, the last section (Contact)
// becomes active even if it's too short to reach the line.
export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    let frame = null;

    const update = () => {
      frame = null;
      const line = window.innerHeight * 0.4;
      let current = null;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) current = sectionIds[sectionIds.length - 1];

      setActiveId(current);
    };

    // Limit the work to once per animation frame while scrolling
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
    // sectionIds is a constant array defined outside the component
  }, [sectionIds]);

  return activeId;
}
