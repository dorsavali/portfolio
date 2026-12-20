import type { CSSProperties } from "react";
import type { Locale } from "@/i18n";
import type { SelectedProject } from "@/data/selectedProjects";

interface ProjectDetailsProps {
  id: string;
  isOpen: boolean;
  locale: Locale;
  project: SelectedProject;
  labels: {
    technologies: string;
    visitWebsite: string;
    androidApk: string;
    previewUnavailable: string;
  };
  mobile?: boolean;
  contentKey?: string;
}

export default function ProjectDetails({
  id,
  isOpen,
  locale,
  project,
  labels,
  mobile = false,
  contentKey,
}: ProjectDetailsProps) {
  const projectStyle = {
    "--project-mat": project.backgroundColor,
  } as CSSProperties;

  return (
    <div
      id={id}
      className={`project-details${isOpen ? " is-open" : ""}${
        mobile ? " mobile-details" : ""
      }`}
      aria-hidden={!isOpen}
      inert={isOpen ? undefined : true}
    >
      <div className="details-clip">
        <div className="details-transition" key={contentKey ?? project.id}>
          {mobile && isOpen && (
            <div className="project-art" style={projectStyle}>
              <img src={project.image} alt={project.imageAlt[locale]} />
            </div>
          )}

          <div className="details-body">
            <p className="details-description">
              {project.description[locale]}
            </p>

            <div className="details-tech">
              <h3>{labels.technologies}</h3>
              <div className="details-tags" dir="ltr">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>

            <div className="details-links">
              {project.liveUrl && (
                <a
                  className="project-link project-link--primary"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {project.liveAction === "apk"
                    ? labels.androidApk
                    : labels.visitWebsite}
                </a>
              )}
              {project.githubUrl && (
                <a
                  className="project-link project-link--secondary"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              )}
              {!project.liveUrl && !project.githubUrl && (
                <span className="details-unavailable">
                  {labels.previewUnavailable}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
