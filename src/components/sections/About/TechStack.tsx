import { useMemo, useState } from "react";
import {
  technologies,
  type StackFilter,
} from "@/data/technologies";
import { useI18n } from "@/i18n";
import StackFilters from "./StackFilters";
import TechnologyList from "./TechnologyList";

export default function TechStack({ isInView }: { isInView: boolean }) {
  const { t } = useI18n();
  const [activeFilter, setActiveFilter] = useState<StackFilter>("all");

  const filters = useMemo(
    () => [
      { id: "all" as const, label: t("about.filterAll") },
      { id: "frontend" as const, label: t("about.filterFrontend") },
      { id: "application" as const, label: t("about.filterApplication") },
      { id: "mobile" as const, label: t("about.filterMobile") },
      { id: "tools" as const, label: t("about.filterTools") },
    ],
    [t],
  );

  const visibleTechnologies = technologies.filter(
    (technology) =>
      activeFilter === "all" || technology.group === activeFilter,
  );

  return (
    <div className="stack-explorer">
      <h3 className="stack-heading">{t("about.stackHeading")}</h3>
      <div className="stack-layout">
        <StackFilters
          activeFilter={activeFilter}
          ariaLabel={t("about.filterGroupLabel")}
          filters={filters}
          onChange={setActiveFilter}
        />
        <TechnologyList
          activeFilter={activeFilter}
          ariaLabel={t("about.technologyListLabel")}
          technologies={visibleTechnologies}
          isInView={isInView}
        />
      </div>
    </div>
  );
}
