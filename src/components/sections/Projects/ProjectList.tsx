import type { CSSProperties, RefObject } from "react";
import type { Locale } from "@/i18n";
import type { SelectedProject } from "@/data/selectedProjects";
import Chevron from "./Chevron";
import ProjectDetails from "./ProjectDetails";

interface ProjectListProps {
  projects: SelectedProject[];
  locale: Locale;
  activeProject: number;
  expandedProject: number | null;
  mobileExpanded: number | null;
  isMobile: boolean;
  isInView: boolean;
  galleryRef: RefObject<HTMLDivElement | null>;
  triggerRefs: RefObject<Map<number, HTMLButtonElement>>;
  hasOverflow: boolean;
  onPreview: (index: number) => void;
  onSelect: (index: number) => void;
  labels: {
    technologies: string;
    visitWebsite: string;
    androidApk: string;
    previewUnavailable: string;
  };
}

export default function ProjectList({
  projects,
  locale,
  activeProject,
  expandedProject,
  mobileExpanded,
  isMobile,
  isInView,
  galleryRef,
  triggerRefs,
  hasOverflow,
  onPreview,
  onSelect,
  labels,
}: ProjectListProps) {
  return (
    <div
      ref={galleryRef}
      className={`project-gallery${hasOverflow ? " has-overflow" : ""}`}
    >
      {projects.map((project, index) => {
        const isCurrent = activeProject === index;
        const isExpanded = isMobile
          ? mobileExpanded === index
          : expandedProject === index;
        const detailsId = isMobile
          ? `mobile-project-${project.id}`
          : "desktop-project-details";

        return (
          <article
            className={`project-entry reveal${isInView ? " in-view" : ""}`}
            key={project.id}
            style={{
              "--stagger": `${Math.min(index * 48, 240)}ms`,
            } as CSSProperties}
          >
            <button
              ref={(node) => {
                if (node) triggerRefs.current.set(index, node);
                else triggerRefs.current.delete(index);
              }}
              className={`project-trigger${isCurrent ? " is-current" : ""}`}
              type="button"
              aria-expanded={isExpanded}
              aria-controls={detailsId}
              onMouseEnter={() => onPreview(index)}
              onFocus={() => onPreview(index)}
              onClick={() => onSelect(index)}
            >
              <span className="index-dot" aria-hidden="true" />
              <span className="project-info">
                <span className="project-name">{project.title[locale]}</span>
                <span className="project-category">
                  {project.category[locale]}
                </span>
              </span>
              <Chevron className="mobile-chevron" />
            </button>

            {isMobile && (
              <ProjectDetails
                id={`mobile-project-${project.id}`}
                isOpen={mobileExpanded === index}
                locale={locale}
                project={project}
                labels={labels}
                mobile
              />
            )}
          </article>
        );
      })}
    </div>
  );
}
