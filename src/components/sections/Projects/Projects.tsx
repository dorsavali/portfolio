import { useEffect, useRef, useState } from "react";
import SectionHeading from "@/components/common/SectionHeading";
import { selectedProjects } from "@/data/selectedProjects";
import { useI18n } from "@/i18n";
import ProjectList from "./ProjectList";
import ProjectPreview from "./ProjectPreview";
import "./ProjectsSection.css";

const MOBILE_QUERY = "(max-width: 850px)";
const VISIBLE_ROWS = 6;

export default function Projects() {
  const { locale, t } = useI18n();
  const [activeProject, setActiveProject] = useState(0);
  const [expandedProject, setExpandedProject] = useState<number | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window === "undefined"
      ? false
      : window.matchMedia(MOBILE_QUERY).matches,
  );
  const [isInView, setIsInView] = useState(false);
  const [hasOverflow, setHasOverflow] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef(new Map<number, HTMLButtonElement>());
  const restoreFocusRef = useRef<HTMLButtonElement | null>(null);

  const labels = {
    viewProject: t("work.viewProject"),
    closeProject: t("work.closeProject"),
    technologies: t("work.technologies"),
    visitWebsite: t("work.visitWebsite"),
    androidApk: t("work.androidApk"),
    previewUnavailable: t("work.previewUnavailable"),
  };

  useEffect(() => {
    const query = window.matchMedia(MOBILE_QUERY);
    const updateMode = () => setIsMobile(query.matches);

    updateMode();
    query.addEventListener("change", updateMode);
    return () => query.removeEventListener("change", updateMode);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsInView(true);
        observer.unobserve(entry.target);
      },
      { threshold: 0.08, rootMargin: "0px 0px -2% 0px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;
    let disposed = false;

    const updateGalleryLimit = () => {
      const triggers = Array.from(
        gallery.querySelectorAll<HTMLElement>(".project-trigger"),
      );
      const shouldLimit = triggers.length > VISIBLE_ROWS;
      setHasOverflow(shouldLimit);

      if (!shouldLimit) {
        gallery.style.removeProperty("--gallery-limit");
        return;
      }

      const rowGap = Number.parseFloat(getComputedStyle(gallery).rowGap) || 0;
      const listHeight = triggers
        .slice(0, VISIBLE_ROWS)
        .reduce((total, row) => total + row.offsetHeight, 0);
      gallery.style.setProperty(
        "--gallery-limit",
        `${listHeight + rowGap * (VISIBLE_ROWS - 1)}px`,
      );
    };

    const resizeObserver = new ResizeObserver(updateGalleryLimit);
    resizeObserver.observe(gallery);
    void document.fonts.ready.then(() => {
      if (!disposed) updateGalleryLimit();
    });
    updateGalleryLimit();

    return () => {
      disposed = true;
      resizeObserver.disconnect();
    };
  }, [locale]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (expandedProject === null && mobileExpanded === null) return;

      setExpandedProject(null);
      setMobileExpanded(null);
      restoreFocusRef.current?.focus();
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [expandedProject, mobileExpanded]);

  const keepMobileEntryVisible = (index: number) => {
    const gallery = galleryRef.current;
    const trigger = triggerRefs.current.get(index);
    if (!gallery || !trigger || !hasOverflow) return;

    window.requestAnimationFrame(() => {
      const entry = trigger.closest<HTMLElement>(".project-entry");
      if (!entry) return;

      const top = entry.offsetTop;
      const bottom = top + entry.offsetHeight;
      const viewTop = gallery.scrollTop;
      const viewBottom = viewTop + gallery.clientHeight;

      if (top < viewTop) gallery.scrollTop = top;
      else if (bottom > viewBottom) gallery.scrollTop += bottom - viewBottom;
    });
  };

  const handlePreview = (index: number) => {
    if (!isMobile && expandedProject === null) setActiveProject(index);
  };

  const handleSelect = (index: number) => {
    restoreFocusRef.current = triggerRefs.current.get(index) ?? null;
    setActiveProject(index);

    if (isMobile) {
      setExpandedProject(null);
      setMobileExpanded((current) => {
        const next = current === index ? null : index;
        if (next !== null) keepMobileEntryVisible(next);
        return next;
      });
      return;
    }

    setMobileExpanded(null);
    setExpandedProject((current) => (current === index ? null : index));
  };

  const handleStageToggle = () => {
    restoreFocusRef.current = triggerRefs.current.get(activeProject) ?? null;
    setExpandedProject((current) =>
      current === activeProject ? null : activeProject,
    );
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      className="site-container work"
      aria-labelledby="work-heading"
    >
      <header className="work-head">
        <SectionHeading id="work-heading" className="work-heading">
          {t("work.heading")}
        </SectionHeading>
      </header>

      <div className="work-composition">
        <ProjectList
          projects={selectedProjects}
          locale={locale}
          activeProject={activeProject}
          expandedProject={expandedProject}
          mobileExpanded={mobileExpanded}
          isMobile={isMobile}
          isInView={isInView}
          galleryRef={galleryRef}
          triggerRefs={triggerRefs}
          hasOverflow={hasOverflow}
          onPreview={handlePreview}
          onSelect={handleSelect}
          labels={labels}
        />

        {!isMobile && (
          <ProjectPreview
            projects={selectedProjects}
            locale={locale}
            activeProject={activeProject}
            expandedProject={expandedProject}
            isInView={isInView}
            onToggle={handleStageToggle}
            labels={labels}
          />
        )}
      </div>
    </section>
  );
}
