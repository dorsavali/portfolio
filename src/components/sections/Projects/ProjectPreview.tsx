import type { CSSProperties, PointerEvent } from "react";
import type { Locale } from "@/i18n";
import type { SelectedProject } from "@/data/selectedProjects";
import Chevron from "./Chevron";
import ProjectDetails from "./ProjectDetails";

interface ProjectPreviewProps {
  projects: SelectedProject[];
  locale: Locale;
  activeProject: number;
  expandedProject: number | null;
  isInView: boolean;
  onToggle: () => void;
  labels: {
    viewProject: string;
    closeProject: string;
    technologies: string;
    visitWebsite: string;
    androidApk: string;
    previewUnavailable: string;
  };
}

function setImageTransform(
  target: HTMLButtonElement,
  activeProject: number,
  x: number,
  y: number,
) {
  const image = target.querySelector<HTMLImageElement>(
    `[data-stage-image="${activeProject}"]`,
  );

  image?.style.setProperty("--stage-x", `${x}px`);
  image?.style.setProperty("--stage-y", `${y}px`);
}

export default function ProjectPreview({
  projects,
  locale,
  activeProject,
  expandedProject,
  isInView,
  onToggle,
  labels,
}: ProjectPreviewProps) {
  const active = projects[activeProject];
  const isExpanded = expandedProject !== null;

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (
      event.pointerType === "touch" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.max(
      -8,
      Math.min(8, (event.clientX - (bounds.left + bounds.width / 2)) * 0.025),
    );
    const y = Math.max(
      -8,
      Math.min(8, (event.clientY - (bounds.top + bounds.height / 2)) * 0.035),
    );

    event.currentTarget.classList.add("is-pointer-active");
    setImageTransform(event.currentTarget, activeProject, x, y);
  };

  const handlePointerLeave = (event: PointerEvent<HTMLButtonElement>) => {
    event.currentTarget.classList.remove("is-pointer-active");
    setImageTransform(event.currentTarget, activeProject, 0, 0);
  };

  return (
    <div
      className={`project-stage reveal${isInView ? " in-view" : ""}${
        isExpanded ? " is-expanded" : ""
      }`}
    >
      <button
        className="stage-visual"
        type="button"
        aria-expanded={isExpanded}
        aria-controls="desktop-project-details"
        aria-label={
          isExpanded
            ? `${labels.closeProject}: ${active.title[locale]}`
            : `${labels.viewProject}: ${active.title[locale]}`
        }
        onClick={onToggle}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <span
          className="stage-reel"
          style={{
            "--slide": activeProject,
            "--slide-offset": `${activeProject * -100}%`,
          } as CSSProperties}
        >
          {projects.map((project, index) => (
            <span
              className="stage-slide"
              key={project.id}
              aria-hidden={index !== activeProject}
              style={{
                "--project-mat": project.backgroundColor,
              } as CSSProperties}
            >
              <img
                data-stage-image={index}
                src={project.image}
                alt={project.imageAlt[locale]}
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
              />
            </span>
          ))}
        </span>
      </button>

      <div className="stage-caption">
        <span className="stage-category">{active.category[locale]}</span>
        <button
          className="stage-action"
          type="button"
          aria-expanded={isExpanded}
          aria-controls="desktop-project-details"
          onClick={onToggle}
        >
          <span>{isExpanded ? labels.closeProject : labels.viewProject}</span>
          <Chevron />
        </button>
      </div>

      <ProjectDetails
        id="desktop-project-details"
        isOpen={isExpanded}
        locale={locale}
        project={active}
        labels={labels}
        contentKey={`${active.id}-${expandedProject ?? "closed"}`}
      />
    </div>
  );
}
