import { useEffect, useRef, useState } from "react";

export const sectionIds = ["home", "work", "about", "contact"] as const;

export type SectionId = (typeof sectionIds)[number];

export function useScrollNavigation(measurementKey: string) {
  const railRef = useRef<HTMLElement>(null);
  const [activeSection, setActiveSection] = useState<SectionId>("home");

  useEffect(() => {
    const hashId = window.location.hash.slice(1) as SectionId;
    if (!sectionIds.includes(hashId)) return;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(hashId)?.scrollIntoView();
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    let frame = 0;
    let previousActive: SectionId | null = null;
    let disposed = false;

    const updateScroll = () => {
      frame = 0;

      const root = document.documentElement;
      const maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      railRef.current?.style.setProperty("--progress", progress.toFixed(5));

      const activationLine = window.innerHeight * 0.37;
      let nextActive: SectionId = "home";

      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= activationLine) {
          nextActive = id;
        }
      }

      if (progress > 0.98) nextActive = "contact";

      if (previousActive !== nextActive) {
        previousActive = nextActive;
        setActiveSection(nextActive);
      }
    };

    const queueScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScroll);
    };

    window.addEventListener("scroll", queueScroll, { passive: true });
    window.addEventListener("resize", queueScroll, { passive: true });

    const observer = new ResizeObserver(queueScroll);
    const main = document.querySelector("main");
    if (main) observer.observe(main);
    observer.observe(document.body);

    document.fonts?.ready.then(() => {
      if (!disposed) queueScroll();
    });

    queueScroll();

    return () => {
      disposed = true;
      window.removeEventListener("scroll", queueScroll);
      window.removeEventListener("resize", queueScroll);
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [measurementKey]);

  return { activeSection, railRef };
}
