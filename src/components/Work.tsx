import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projectFilters, projects, type ProjectCategory } from "../data/portfolio";
import ProjectDialog from "./ProjectDialog";

type Filter = "all" | ProjectCategory;

export default function Work() {
  const [filter, setFilter] = useState<Filter>("all");
  const [activeId, setActiveId] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const restoreFocus = useRef(false);

  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  );
  const activeProject = projects.find((project) => project.id === activeId) ?? null;
  const closeDialog = useCallback(() => setActiveId(null), []);

  useEffect(() => {
    if (activeId === null && restoreFocus.current) {
      restoreFocus.current = false;
      triggerRef.current?.focus();
    }
  }, [activeId]);

  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="section-head work__head" data-reveal>
          <div className="work__intro">
            <h2 id="work-title">Selected work, from brand to build.</h2>
            <p className="work__note">Branding, print and web projects with the role behind each one.</p>
          </div>

          <div className="work__filters" role="group" aria-label="Filter work by discipline">
            {projectFilters.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`filter-btn${filter === item.id ? " is-active" : ""}`}
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <p className="visually-hidden" role="status" aria-live="polite">
          {visible.length} {visible.length === 1 ? "project" : "projects"} shown
        </p>

        <div className="work__grid" data-reveal>
          {visible.map((project, index) => (
            <article key={project.id} className={`work-card${project.wide ? " work-card--wide" : ""}`}>
              <span className={`work-card__art work-card__art--${project.tone}`}>
                <img
                  src={project.image}
                  alt={project.alt}
                  width={project.width}
                  height={project.height}
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : undefined}
                  decoding="async"
                />
              </span>
              <div className="work-card__body">
                <div className="work-card__text">
                  <h3 className="work-card__title">
                    <button
                      type="button"
                      className="work-card__trigger"
                      aria-haspopup="dialog"
                      aria-label={`Open ${project.title} project`}
                      onClick={(event) => {
                        triggerRef.current = event.currentTarget;
                        restoreFocus.current = true;
                        setActiveId(project.id);
                      }}
                    >
                      {project.shortTitle}
                    </button>
                  </h3>
                  <span className="work-card__category">
                    {project.client} · {project.categoryLabel}
                  </span>
                </div>
                <span className="work-card__arrow" aria-hidden="true">
                  <ArrowUpRight size={24} strokeWidth={2} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeProject && <ProjectDialog project={activeProject} onClose={closeDialog} />}
    </section>
  );
}
