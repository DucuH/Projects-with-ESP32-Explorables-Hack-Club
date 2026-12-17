import { useMemo, useState } from "react";
import { projects } from "../data/projects";
import type { Project, ProjectCategory } from "../types";
import ProjectCard from "./ProjectCard";

const filters: Array<"All projects" | ProjectCategory> = [
  "All projects", "Light", "Sensing", "Wi-Fi", "Display", "Sound", "Motion", "Tools",
];

interface ProjectCatalogProps {
  onOpen: (project: Project) => void;
}

export default function ProjectCatalog({ onOpen }: ProjectCatalogProps) {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All projects");
  const [query, setQuery] = useState("");

  const visibleProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = activeFilter === "All projects"
        || project.category === activeFilter
        || project.tags.includes(activeFilter);
      const searchableText = [project.title, project.summary, project.category, ...project.tags].join(" ").toLowerCase();
      return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
    });
  }, [activeFilter, query]);

  return (
    <section className="projects section-wrap" id="projects">
      <div className="section-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-mark">01 / THE BUILDS</span></div>
          <h2>Pick a project.<br /><span>Make it real.</span></h2>
        </div>
        <div className="heading-aside">
          <p>Every build includes a parts list, a clear wiring guide, and working starter code. No mystery steps. Just make, test, repeat.</p>
          <span className="mono-label">{projects.length} BUILDS · STARTER TO INTERMEDIATE</span>
        </div>
      </div>
      <div className="project-controls">
        <div className="filter-group" role="group" aria-label="Filter projects">
          {filters.map((filter) => (
            <button
              className={`filter-button${activeFilter === filter ? " active" : ""}`}
              key={filter}
              onClick={() => setActiveFilter(filter)}
              type="button"
            >
              {filter}{filter === "All projects" && <span>{projects.length}</span>}
            </button>
          ))}
        </div>
        <label className="search-box">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            placeholder="Find a project"
            aria-label="Search projects"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </div>
      <div className="project-grid">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={onOpen} />
        ))}
      </div>
      {visibleProjects.length === 0 && (
        <p className="no-results">No projects found. Try a different search or category.</p>
      )}
    </section>
  );
}
