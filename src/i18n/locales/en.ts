const en = {
  "language.name": "English",
  "navigation.home": "Home",
  "navigation.services": "Services",
  "navigation.projects": "Projects",
  "navigation.about": "About",
  "navigation.contact": "Contact",
  "accessibility.skipToContent": "Skip to main content",
  "accessibility.openMenu": "Open menu",
  "accessibility.closeMenu": "Close menu",
  "actions.viewProjects": "View projects",
  "actions.contactMe": "Contact me",
  "actions.downloadCv": "Download CV",
} as const;

export type MessageKey = keyof typeof en;

export default en;
