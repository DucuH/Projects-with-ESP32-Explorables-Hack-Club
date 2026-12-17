import type { Project } from "../types";

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
}

export default function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const difficulty = project.difficulty ?? "Starter";

  return (
    <article className="project-card">
      <div className="card-image">
        <img src={project.image} alt={project.alt} loading="lazy" />
        <span className="project-number">BUILD {project.number}</span>
        <span className="difficulty">◎ {difficulty.toUpperCase()}</span>
      </div>
      <div className="card-content">
        <div className="card-tags">
          {project.tags.map((tag) => <span key={tag}>{tag.toUpperCase()}</span>)}
        </div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="card-meta">
          <span>◷ {project.minutes} MIN</span>
          <span>▣ {project.parts.length} PARTS</span>
          <span>● {difficulty === "Starter" ? "EASY" : "INTERMEDIATE"}</span>
        </div>
        <button className="card-link" onClick={() => onOpen(project)} type="button">
          Open the build <span aria-hidden="true">↗</span>
        </button>
      </div>
    </article>
  );
}
