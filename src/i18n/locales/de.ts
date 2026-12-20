import type { MessageKey } from "./en";

const de = {
  "language.name": "Deutsch",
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
} as const satisfies Record<MessageKey, string>;

export default de;
