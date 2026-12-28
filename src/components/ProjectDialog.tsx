import { X } from "lucide-react";
import type { Project } from "../data/portfolio";
import { useModalDialog } from "../hooks/useModalDialog";

interface ProjectDialogProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useModalDialog(onClose);

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
    >
      <div className={`project-dialog__panel${project.wide ? " project-dialog__panel--wide" : ""}`}>
        <button type="button" className="icon-btn project-dialog__close" aria-label="Close project" onClick={() => dialogRef.current?.close()}>
          <X size={20} strokeWidth={2} aria-hidden="true" />
        </button>

        <div className={`project-dialog__art project-dialog__art--${project.tone}`}>
          <img
            src={project.image}
            alt={project.alt}
            width={project.width}
            height={project.height}
            decoding="async"
          />
        </div>

        <div className="project-dialog__body">
          <h2 id="project-dialog-title">{project.title}</h2>
          <p className="project-dialog__meta">
            <span>{project.client}</span>
            <span>{project.categoryLabel}</span>
            <span>{project.role}</span>
            {project.via && <span>Via {project.via}</span>}
          </p>
          <p className="project-dialog__desc">{project.description}</p>
          <ul className="project-dialog__tags" aria-label="Project tags">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <a className="text-link project-dialog__cta" href="#contact" onClick={onClose}>
            Start a project
          </a>
        </div>
      </div>
    </dialog>
  );
}
