import { useEffect, useRef, useState } from "react";
import SectionHeading from "@/components/common/SectionHeading";
import { useI18n } from "@/i18n";
import TechStack from "./TechStack";
import "./AboutSection.css";

export default function About() {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(false);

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

  return (
    <section
      ref={sectionRef}
      id="about"
      className="site-container about motion-ready"
      aria-labelledby="about-heading"
    >
      <SectionHeading id="about-heading" className="section-label">
        {t("about.heading")}
      </SectionHeading>

      <div className="about-layout">
        <p className={`about-copy reveal${isInView ? " in-view" : ""}`}>
          {t("about.copy")}
        </p>

        <div
          className={`stack-reveal reveal${isInView ? " in-view" : ""}`}
        >
          <TechStack isInView={isInView} />
        </div>
      </div>
    </section>
  );
}
