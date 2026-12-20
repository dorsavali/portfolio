import type { MessageKey } from "./en";

const fa = {
  "language.name": "فارسی",
  "navigation.home": "خانه",
  "navigation.services": "خدمات",
  "navigation.projects": "پروژه‌ها",
  "navigation.about": "درباره من",
  "navigation.contact": "تماس",
  "accessibility.skipToContent": "رفتن به محتوای اصلی",
  "accessibility.openMenu": "باز کردن منو",
  "accessibility.closeMenu": "بستن منو",
  "actions.viewProjects": "مشاهده پروژه‌ها",
  "actions.contactMe": "تماس با من",
  "actions.downloadCv": "دریافت رزومه",
} as const satisfies Record<MessageKey, string>;

export default fa;
