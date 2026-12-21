import { useEffect, useRef, useState } from "react";
import SectionHeading from "@/components/common/SectionHeading";
import { useI18n } from "@/i18n";
import ContactActions from "./ContactActions";
import ContactClipboard from "./ContactClipboard";
import "./ContactSection.css";

export default function Contact() {
  const { locale, t } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const periodRef = useRef<HTMLSpanElement>(null);
  const [isInView, setIsInView] = useState(false);
  const showPeriod = locale !== "fa";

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

  const pulsePeriod = () => {
    const period = periodRef.current;
    if (!period) return;
    period.classList.remove("is-answering");
    void period.offsetWidth;
    period.classList.add("is-answering");
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="site-container contact motion-ready"
      aria-labelledby="contact-heading"
    >
      <SectionHeading id="contact-label" className="section-label">
        {t("contact.heading")}
      </SectionHeading>

      <div className={`contact-copy reveal${isInView ? " in-view" : ""}`}>
        <h2 id="contact-heading" className="contact-headline">
          {t("contact.headline")}
          {showPeriod && (
            <span
              ref={periodRef}
              className="contact-period"
              aria-hidden="true"
            />
          )}
        </h2>
        <ContactActions
          emailLabel={t("contact.emailMe")}
          linkedinLabel={t("social.linkedin")}
          onInteraction={pulsePeriod}
        />
      </div>

      <ContactClipboard
        copyLabel={t("contact.copyEmail")}
        copiedLabel={t("contact.emailCopied")}
        errorLabel={t("contact.copyError")}
        isInView={isInView}
        onInteraction={pulsePeriod}
        onCopied={pulsePeriod}
      />
    </section>
  );
}
