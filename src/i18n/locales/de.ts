import type { MessageKey } from "./en";

const de = {
  "language.name": "Deutsch",
  "language.selectorLabel": "Sprache auswählen",
  "navigation.home": "Startseite",
  "navigation.services": "Leistungen",
  "navigation.projects": "Projekte",
  "navigation.about": "Über mich",
  "navigation.contact": "Kontakt",
  "accessibility.skipToContent": "Zum Hauptinhalt springen",
  "accessibility.openMenu": "Menü öffnen",
  "accessibility.closeMenu": "Menü schließen",
  "actions.viewProjects": "Projekte ansehen",
  "actions.contactMe": "Kontakt aufnehmen",
  "actions.downloadCv": "Lebenslauf herunterladen",
  "hero.headlineLine1": "Full-Stack-",
  "hero.headlineLine2": "Entwicklerin",
  "hero.description":
    "Ich entwickle Websites und Anwendungen, die Menschen wirklich nutzen.",
  "hero.viewProjects": "Projekte ansehen",
  "hero.contact": "Kontakt",
  "hero.monogramLabel": "Mit dem Dorsa-Monogramm interagieren",
  "work.heading": "Ausgewählte Projekte",
  "work.viewProject": "Projekt ansehen",
  "work.closeProject": "Projekt schließen",
  "work.technologies": "Technologien",
  "work.visitWebsite": "Website ansehen",
  "work.androidApk": "Android-APK",
  "work.previewUnavailable": "Projektvorschau nicht verfügbar",
  "about.heading": "Über mich",
  "about.copy":
    "Ich mache komplexe Abläufe durch klare, praktische Benutzeroberflächen verständlich und entwickle die Logik dahinter. Meine Erfahrung reicht von Webanwendungen und Dashboards bis zu mobilen Apps.",
  "about.stackHeading": "Technologien",
  "about.filterAll": "Alle",
  "about.filterFrontend": "Frontend",
  "about.filterApplication": "Anwendungen",
  "about.filterMobile": "Mobile",
  "about.filterTools": "Werkzeuge",
  "about.filterGroupLabel": "Technologien filtern",
  "about.technologyListLabel": "Angezeigte Technologien",
} as const satisfies Record<MessageKey, string>;

export default de;
