import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { trackEvent } from "../utils/analytics";

const ProjectModal = ({ project, onClose }) => {
  // Main image first, then any extra screenshots from `gallery`
  const images = [project.image, ...(project.gallery ?? [])];
  const [activeImage, setActiveImage] = useState(0);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    // Remember what had focus (the card's "View details" button) so we can
    // return to it when the modal closes — important for keyboard users.
    const previouslyFocused = document.activeElement;
    closeButtonRef.current?.focus();

    // Stop the page behind the modal from scrolling
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Close on Esc
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    // Cleanup runs when the modal closes
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    // Dark backdrop — clicking it closes the modal
    <motion.div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* The panel — stopPropagation so clicks inside don't reach the backdrop */}
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-surface shadow-2xl shadow-black/30 border border-line/60"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        {/* Header: title + close button. sticky keeps both visible while
            scrolling through a long project description */}
        <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line/60 bg-surface px-6 py-4 sm:px-8">
          <h2
            id="project-modal-title"
            className="text-xl sm:text-3xl font-bold leading-snug text-heading"
          >
            {project.title}
          </h2>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-2xl text-accent transition hover:bg-page-tint hover:text-heading"
          >
            ×
          </button>
        </header>

        {/* Image / gallery */}
        <div className="bg-page-tint">
          <img
            src={images[activeImage]}
            alt={`${project.title} screenshot ${activeImage + 1}`}
            // object-contain shows the whole screenshot (no cropping) in the modal
            className="w-full aspect-video object-contain"
          />
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto p-3">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show screenshot ${index + 1}`}
                  className={`flex-shrink-0 overflow-hidden rounded-lg border-2 transition ${
                    index === activeImage
                      ? "border-brand-500"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt=""
                    className="h-14 w-24 object-cover object-top"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech_used.map((tech) => (
              <span
                key={tech}
                className="tag"
              >
                {tech}
              </span>
            ))}
          </div>

          <h3 className="text-lg font-semibold text-accent mb-2">Overview</h3>
          <p className="text-body mb-6 leading-relaxed">
            {project.description}
          </p>

          {project.features?.length > 0 && (
            <>
              <h3 className="text-lg font-semibold text-accent mb-2">
                Key Features
              </h3>
              <ul className="list-disc pl-5 space-y-1 text-body mb-6">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </>
          )}

          {project.learnings && (
            <>
              <h3 className="text-lg font-semibold text-accent mb-2">
                What I Learned
              </h3>
              <p className="text-body mb-8 leading-relaxed">
                {project.learnings}
              </p>
            </>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            {project.liveURL && (
              <a
                href={project.liveURL}
                target="_blank"
                rel="noreferrer"
                onClick={() =>
                  trackEvent(`demo-${project.title}`, `Demo: ${project.title}`)
                }
                className="flex-1 text-center bg-gradient-to-r from-brand-600 to-brand-500 px-6 py-3 text-white font-semibold rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-brand-500/40"
              >
                Live Demo
              </a>
            )}
            {project.gitHubURL && (
              <a
                href={project.gitHubURL}
                target="_blank"
                rel="noreferrer"
                onClick={() =>
                  trackEvent(
                    `github-${project.title}`,
                    `GitHub: ${project.title}`,
                  )
                }
                className="flex-1 text-center border-2 border-brand-500 px-6 py-3 text-accent font-semibold rounded-full transition-all duration-300 hover:bg-page-tint"
              >
                View Code on GitHub
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectModal;
