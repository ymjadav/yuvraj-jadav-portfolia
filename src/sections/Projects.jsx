import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiGithub, FiExternalLink, FiStar } from "react-icons/fi";
import SectionWrapper from "../components/SectionWrapper.jsx";
import { projects, allTechTags } from "../data/portfolio.js";

function ProjectCard({ project, index }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group glass-card overflow-hidden transition-all duration-500 hover:translate-y-[-4px]"
    >
      {/* Card top accent bar */}
      <div className="h-[2px] w-full bg-gradient-to-r from-accent via-accent-blue to-transparent" />

      <div className="p-4 sm:p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 min-w-0">
            {project.featured && (
              <FiStar className="h-4 w-4 shrink-0 text-accent fill-accent" aria-label="Featured project" />
            )}
            <h3 className="font-heading text-base sm:text-lg text-text group-hover:text-accent transition-colors duration-300">
              {project.title}
            </h3>
          </div>

          {/* Links */}
          <div className="flex items-center gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-text-muted hover:text-accent hover:bg-accent/10 transition-colors"
                aria-label={`View ${project.title} on GitHub`}
              >
                <FiGithub className="h-4 w-4" />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-text-muted hover:text-accent hover:bg-accent/10 transition-colors"
                aria-label={`View ${project.title} live`}
              >
                <FiExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-text-muted leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="font-mono text-[11px] px-2 py-0.5 rounded bg-border/50 text-text-dim border border-border group-hover:border-accent/20 group-hover:text-text-muted transition-colors"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    if (activeFilter === "Featured") return projects.filter((p) => p.featured);
    return projects.filter((p) => p.tech.includes(activeFilter));
  }, [activeFilter]);

  // Get the most common tech tags for filter (top 8 + All + Featured)
  const filterOptions = useMemo(() => {
    const counts = {};
    projects.forEach((p) => p.tech.forEach((t) => { counts[t] = (counts[t] || 0) + 1; }));
    const sorted = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([t]) => t);
    return ["All", "Featured", ...sorted];
  }, []);

  return (
    <SectionWrapper id="projects" marker="shipped_projects" title="Projects">
      {/* Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="flex flex-wrap gap-2 mb-8 sm:mb-10 -mx-1 px-1"
        role="tablist"
        aria-label="Filter projects by technology"
      >
        {filterOptions.map((tag) => (
          <button
            key={tag}
            role="tab"
            aria-selected={activeFilter === tag}
            onClick={() => setActiveFilter(tag)}
            className={`font-mono text-[11px] sm:text-xs px-2.5 sm:px-3 py-1.5 rounded-lg border transition-all duration-300 ${
              activeFilter === tag
                ? "bg-accent text-bg border-accent shadow-md shadow-accent-glow"
                : "bg-transparent text-text-muted border-border hover:border-accent/50 hover:text-text"
            }`}
          >
            {tag}
          </button>
        ))}
      </motion.div>

      {/* Project Grid */}
      <motion.div layout className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredProjects.length === 0 && (
        <p className="text-center text-text-muted font-mono mt-12">
          No projects match that filter.
        </p>
      )}
    </SectionWrapper>
  );
}
