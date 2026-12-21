import { useI18n } from "@/i18n";
import {
  sectionIds,
  useScrollNavigation,
  type SectionId,
} from "@/hooks/useScrollNavigation";
import "./SectionNavigation.css";

const navigationKeys = {
  home: "navigation.home",
  work: "navigation.work",
  about: "navigation.about",
  contact: "navigation.contact",
} as const;

export default function SectionNavigation() {
  const { locale, t } = useI18n();
  const { activeSection, railRef } = useScrollNavigation(locale);

  return (
    <nav
      ref={railRef}
      className="section-rail"
      aria-label={t("navigation.mainLabel")}
    >
      <div className="rail-track" aria-hidden="true">
        <div className="rail-progress" />
        <div className="rail-thumb" />
      </div>

      {sectionIds.map((id: SectionId) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={activeSection === id ? "location" : undefined}
          className="rail-link"
        >
          <span className="rail-mark" aria-hidden="true" />
          <span className="rail-label">{t(navigationKeys[id])}</span>
        </a>
      ))}
    </nav>
  );
}
