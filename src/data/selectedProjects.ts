export type LocalizedText = {
  en: string;
  de: string;
  fa: string;
};

export interface SelectedProject {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  description: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  backgroundColor: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  liveAction?: "website" | "apk";
}

export const selectedProjects: SelectedProject[] = [
  {
    id: "oem-admin-dashboard",
    title: {
      en: "OEM Admin Dashboard",
      de: "OEM Admin-Dashboard",
      fa: "داشبورد مدیریت OEM",
    },
    category: {
      en: "Enterprise dashboard redesign",
      de: "Neugestaltung eines Enterprise-Dashboards",
      fa: "بازطراحی داشبورد سازمانی",
    },
    description: {
      en: "A responsive redesign of three administrative dashboards for an enterprise management platform, with a consistent interface and the existing backend preserved.",
      de: "Ein responsives Redesign von drei Verwaltungs-Dashboards für eine Enterprise-Plattform – mit konsistenter Oberfläche und unverändertem Backend.",
      fa: "بازطراحی واکنش‌گرای سه داشبورد مدیریتی برای یک پلتفرم سازمانی، با رابطی یکپارچه و بدون تغییر در بک‌اند موجود.",
    },
    image: "/images/projects/dashboard.webp",
    imageAlt: {
      en: "OEM administrative dashboard interface",
      de: "Oberfläche des OEM-Verwaltungs-Dashboards",
      fa: "رابط داشبورد مدیریت OEM",
    },
    backgroundColor: "#D9E0EA",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://a.uattest.net",
    githubUrl: "https://github.com/unifiedattestation/Backend",
    liveAction: "website",
  },
  {
    id: "spendly",
    title: { en: "Spendly", de: "Spendly", fa: "Spendly" },
    category: {
      en: "Personal finance mobile app",
      de: "Mobile App für persönliche Finanzen",
      fa: "اپلیکیشن موبایل مدیریت مالی شخصی",
    },
    description: {
      en: "A multilingual Android app for tracking income and expenses, with responsive interfaces, smooth interactions and support for English, German and Persian.",
      de: "Eine mehrsprachige Android-App zur Verwaltung von Einnahmen und Ausgaben mit responsiver Oberfläche und Unterstützung für Deutsch, Englisch und Persisch.",
      fa: "اپلیکیشن چندزبانه اندروید برای ثبت درآمد و هزینه، با رابط واکنش‌گرا و پشتیبانی از فارسی، انگلیسی و آلمانی.",
    },
    image: "/images/projects/spendly.webp",
    imageAlt: {
      en: "Spendly personal finance mobile app screens",
      de: "Ansichten der mobilen Finanz-App Spendly",
      fa: "صفحه‌های اپلیکیشن مدیریت مالی Spendly",
    },
    backgroundColor: "#E8E2D7",
    technologies: ["React Native", "Expo", "TypeScript", "Zustand"],
    liveUrl:
      "https://github.com/dorsavali/spendly-react-native/releases/download/v1.0.1/spendly-v1.0.1.apk",
    githubUrl: "https://github.com/dorsavali/spendly-react-native",
    liveAction: "apk",
  },
  {
    id: "libremobileos",
    title: {
      en: "LibreMobileOS",
      de: "LibreMobileOS",
      fa: "LibreMobileOS",
    },
    category: {
      en: "Responsive product website",
      de: "Responsive Produktwebsite",
      fa: "وب‌سایت واکنش‌گرای معرفی محصول",
    },
    description: {
      en: "A responsive website presenting the LibreMobileOS operating system, its core features and project identity through a clear, modern interface.",
      de: "Eine responsive Website, die LibreMobileOS, seine Kernfunktionen und die Projektidentität in einer klaren, modernen Oberfläche präsentiert.",
      fa: "وب‌سایتی واکنش‌گرا برای معرفی سیستم‌عامل LibreMobileOS، قابلیت‌های اصلی و هویت پروژه در یک رابط مدرن و روشن.",
    },
    image: "/images/projects/libremobileos.webp",
    imageAlt: {
      en: "LibreMobileOS website interface",
      de: "Oberfläche der LibreMobileOS-Website",
      fa: "رابط وب‌سایت LibreMobileOS",
    },
    backgroundColor: "#DBE1EC",
    technologies: ["JavaScript", "HTML", "CSS", "Vite"],
    liveUrl: "https://libremobileos.com",
    githubUrl: "https://github.com/Dorsavali/LibreMobileOS",
    liveAction: "website",
  },
  {
    id: "ai-stack",
    title: { en: "AI Stack", de: "AI Stack", fa: "AI Stack" },
    category: {
      en: "AI tools landing page",
      de: "Landingpage für KI-Tools",
      fa: "لندینگ‌پیج ابزارهای هوش مصنوعی",
    },
    description: {
      en: "A responsive landing page that presents an AI platform, its tools and services through structured content and a focused interface.",
      de: "Eine responsive Landingpage, die eine KI-Plattform, ihre Tools und Services mit klar strukturierten Inhalten präsentiert.",
      fa: "لندینگ‌پیجی واکنش‌گرا برای معرفی پلتفرم، ابزارها و خدمات هوش مصنوعی با محتوای ساختاریافته و رابطی متمرکز.",
    },
    image: "/images/projects/aistack.webp",
    imageAlt: {
      en: "AI Stack landing page interface",
      de: "Oberfläche der AI-Stack-Landingpage",
      fa: "رابط لندینگ‌پیج AI Stack",
    },
    backgroundColor: "#E3DDEB",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://aistack.dorsavalli.com/",
    githubUrl: "https://github.com/Dorsavali/AIStack",
    liveAction: "website",
  },
  {
    id: "ecommerce-practice",
    title: {
      en: "E-commerce practice project",
      de: "E-Commerce-Übungsprojekt",
      fa: "پروژه تمرینی فروشگاه آنلاین",
    },
    category: {
      en: "Responsive e-commerce website",
      de: "Responsive E-Commerce-Website",
      fa: "وب‌سایت فروشگاهی واکنش‌گرا",
    },
    description: {
      en: "A responsive e-commerce interface inspired by Digikala, including product categories, sliders, recommendations and desktop and mobile navigation.",
      de: "Eine von Digikala inspirierte responsive E-Commerce-Oberfläche mit Kategorien, Slidern, Empfehlungen sowie Desktop- und Mobilnavigation.",
      fa: "رابط فروشگاهی واکنش‌گرا با الهام از دیجی‌کالا، شامل دسته‌بندی محصولات، اسلایدرها، پیشنهادها و ناوبری دسکتاپ و موبایل.",
    },
    image: "/images/projects/digikala.webp",
    imageAlt: {
      en: "E-commerce practice project interface",
      de: "Oberfläche des E-Commerce-Übungsprojekts",
      fa: "رابط پروژه تمرینی فروشگاه آنلاین",
    },
    backgroundColor: "#EEDCE1",
    technologies: ["React", "Redux", "Tailwind CSS", "JavaScript"],
    liveUrl: "https://digikala.dorsavalli.com/",
    githubUrl: "https://github.com/Dorsavali/Digikala",
    liveAction: "website",
  },
  {
    id: "personal-portfolio",
    title: {
      en: "Personal portfolio",
      de: "Persönliches Portfolio",
      fa: "پورتفولیوی شخصی",
    },
    category: {
      en: "Personal portfolio website",
      de: "Persönliche Portfolio-Website",
      fa: "وب‌سایت پورتفولیوی شخصی",
    },
    description: {
      en: "A responsive portfolio for presenting selected work, technical skills and professional experience through a clear, interactive interface.",
      de: "Ein responsives Portfolio zur Präsentation ausgewählter Arbeiten, technischer Fähigkeiten und beruflicher Erfahrung in einer klaren, interaktiven Oberfläche.",
      fa: "پورتفولیویی واکنش‌گرا برای نمایش پروژه‌های منتخب، مهارت‌های فنی و تجربه حرفه‌ای در یک رابط روشن و تعاملی.",
    },
    image: "/images/projects/portfolio.webp",
    imageAlt: {
      en: "Personal portfolio website interface",
      de: "Oberfläche der persönlichen Portfolio-Website",
      fa: "رابط وب‌سایت پورتفولیوی شخصی",
    },
    backgroundColor: "#E2DFE9",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/Dorsavali/portfolio",
  },
];
