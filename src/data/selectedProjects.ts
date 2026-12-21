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
    id: "cake-cloud",
    title: { en: "Cake Cloud", de: "Cake Cloud", fa: "Cake Cloud" },
    category: {
      en: "Full-stack e-commerce platform",
      de: "Full-Stack-E-Commerce-Plattform",
      fa: "پلتفرم فول‌استک فروشگاهی",
    },
    description: {
      en: "A responsive e-commerce experience for an Australian artisan bakery, translated from Figma into reusable interfaces with a Node.js backend and Cloudflare deployment.",
      de: "Ein responsives E-Commerce-Erlebnis für eine australische Handwerksbäckerei – von Figma in wiederverwendbare Oberflächen übertragen, mit Node.js-Backend und Cloudflare-Deployment.",
      fa: "تجربه‌ای واکنش‌گرا برای فروشگاه آنلاین یک شیرینی‌پزی استرالیایی؛ پیاده‌سازی‌شده از روی فیگما با رابط‌های قابل استفاده مجدد، بک‌اند Node.js و استقرار روی Cloudflare.",
    },
    image: "/images/projects/cake-cloud-mockup.png",
    imageAlt: {
      en: "Cake Cloud website shown on desktop and mobile devices",
      de: "Cake-Cloud-Website auf Desktop- und Mobilgeräten",
      fa: "وب‌سایت Cake Cloud در نمای دسکتاپ و موبایل",
    },
    backgroundColor: "#E9DFD1",
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Cloudflare",
    ],
    liveUrl: "https://cake-cloud.com.au/",
    liveAction: "website",
  },
  {
    id: "aftab-darvishi",
    title: {
      en: "Aftab Darvishi",
      de: "Aftab Darvishi",
      fa: "Aftab Darvishi",
    },
    category: {
      en: "Composer portfolio website",
      de: "Portfolio-Website für eine Komponistin",
      fa: "وب‌سایت پورتفولیوی آهنگساز",
    },
    description: {
      en: "An immersive, responsive portfolio for composer Aftab Darvishi, bringing works, concerts, video and biography together in a cinematic interface with integrated audio playback.",
      de: "Ein immersives, responsives Portfolio für die Komponistin Aftab Darvishi, das Werke, Konzerte, Videos und Biografie in einer filmischen Oberfläche mit integrierter Audiowiedergabe vereint.",
      fa: "پورتفولیویی فراگیر و واکنش‌گرا برای آفتاب درویشی که آثار، کنسرت‌ها، ویدئوها و زندگی‌نامه را در رابطی سینمایی با پخش صوت یکپارچه ارائه می‌کند.",
    },
    image: "/images/projects/aftab-mockup.png",
    imageAlt: {
      en: "Aftab Darvishi composer website shown on desktop and mobile devices",
      de: "Website der Komponistin Aftab Darvishi auf Desktop- und Mobilgeräten",
      fa: "وب‌سایت آفتاب درویشی در نمای دسکتاپ و موبایل",
    },
    backgroundColor: "#D9DADD",
    technologies: ["React", "TypeScript", "CSS", "Web Audio API"],
    liveUrl: "https://aftabdarvishi.com/",
    liveAction: "website",
  },
  {
    id: "oem-admin-dashboard",
    title: {
      en: "OEM Admin Dashboard",
      de: "OEM Admin-Dashboard",
      fa: "OEM Admin Dashboard",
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
    id: "ecommerce-practice",
    title: {
      en: "E-commerce practice project",
      de: "E-Commerce-Übungsprojekt",
      fa: "E-commerce practice project",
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
    image: "/images/projects/digikala-mockup.png",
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
];
