import React, { useCallback, useState } from "react";
import { AnimatePresence } from "motion/react";
import { projects } from "../data/projects";
import ProjectModal from "./ProjectModal";
import { trackEvent } from "../utils/analytics";

// How many tech tags to show on each card before "+N more"
const MAX_CARD_TAGS = 3;

const Project = () => {
  // null = modal closed; otherwise holds the project being shown
  const [selectedProject, setSelectedProject] = useState(null);

  const openProject = (project) => {
    setSelectedProject(project);
    trackEvent(`details-${project.title}`, `Details: ${project.title}`);
  };

  // useCallback keeps the same function between renders, so the modal's
  // useEffect (which depends on onClose) doesn't re-run unnecessarily
  const closeProject = useCallback(() => setSelectedProject(null), []);

  return (
    <section id="Projects">
      <div className="border-t-2 border-line/60 py-8 mb-8"></div>
      <h1 className="p-2 m-4 text-center text-3xl sm:text-4xl md:text-5xl font-bold text-heading">
        Featured Projects
      </h1>
      <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-teal-400 mx-auto rounded-full mb-8"></div>
      <p className="text-center my-6 text-body text-lg">
        A selection of my recent work showcasing various technologies and design
        approaches
      </p>
      {/* Grid: 1 column on phones, 2 on tablets, 3 on laptops — every card the same width */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mx-auto p-2 max-w-5xl mt-3">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => openProject(project)}
            className="flex flex-col cursor-pointer overflow-hidden bg-surface/70 border border-line/60 rounded-xl shadow-sm hover:-translate-y-1 hover:border-teal-400/60 hover:shadow-xl hover:shadow-teal-500/10 transition-all duration-300 ease-out"
          >
            <div className="relative group overflow-hidden aspect-[16/10]">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />

              {(project.liveURL || project.gitHubURL) && (
                <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100 [@media(hover:none)]:items-end [@media(hover:none)]:pb-4 [@media(hover:none)]:bg-black/20">
                  {project.liveURL && (
                    <a
                      href={project.liveURL}
                      target="_blank"
                      rel="noreferrer"
                      // Don't also open the modal when clicking this link
                      onClick={(e) => e.stopPropagation()}
                      data-goatcounter-click={`demo-${project.title}`}
                      data-goatcounter-title={`Demo: ${project.title}`}
                      className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-teal-900 shadow-lg transition hover:bg-teal-50"
                    >
                      Demo
                    </a>
                  )}

                  {project.gitHubURL && (
                    <a
                      href={project.gitHubURL}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      data-goatcounter-click={`github-${project.title}`}
                      data-goatcounter-title={`GitHub: ${project.title}`}
                      className="rounded-full bg-teal-600 px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-teal-500"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              )}
            </div>
            <div className="p-4 flex flex-col flex-1">
              {/* line-clamp keeps every card the same height: long text gets "…" */}
              <h2 className="text-heading text-lg font-semibold mb-1 line-clamp-1">
                {project.title}
              </h2>

              <p className="mb-3 text-sm text-muted line-clamp-2">
                {project.summary}
              </p>

              {/* Show only the first 3 tags on the card; the modal shows them all */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tech_used.slice(0, MAX_CARD_TAGS).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 text-xs font-medium whitespace-nowrap bg-card text-body rounded-full"
                  >
                    {tech}
                  </span>
                ))}
                {project.tech_used.length > MAX_CARD_TAGS && (
                  <span
                    // Hovering "+2" shows the hidden tags as a tooltip
                    title={project.tech_used.slice(MAX_CARD_TAGS).join(", ")}
                    className="px-2 py-0.5 text-xs font-medium text-accent bg-page-tint border border-line/60 rounded-full"
                  >
                    +{project.tech_used.length - MAX_CARD_TAGS}
                  </span>
                )}
              </div>

              {/* Real button so keyboard and screen-reader users can open the modal.
                  mt-auto pushes it to the bottom so all cards line up. */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  openProject(project);
                }}
                className="mt-auto self-start text-sm font-semibold text-accent hover:text-heading transition-colors"
              >
                View details →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* AnimatePresence lets the modal play its exit animation before unmounting */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            key={selectedProject.id}
            project={selectedProject}
            onClose={closeProject}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Project;
