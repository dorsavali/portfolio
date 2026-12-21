import type { Project } from "../types/Project";

export const projects: Project[] = [
  {
    id: 1,
    title: "Cake Cloud",
    category: "Full-stack E-commerce Platform",
    description:
      "A responsive e-commerce experience for an Australian artisan bakery, translated from Figma into reusable interfaces with a Node.js backend and Cloudflare deployment.",
    thumbnail: "/images/projects/cake-cloud-mockup.png",
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Cloudflare",
    ],
    demoUrl: "https://cake-cloud.com.au/",
    featured: true,
  },
  {
    id: 2,
    title: "Aftab Darvishi",
    category: "Composer Portfolio Website",
    description:
      "An immersive, responsive portfolio for composer Aftab Darvishi, bringing works, concerts, video and biography together in a cinematic interface with integrated audio playback.",
    thumbnail: "/images/projects/aftab-mockup.png",
    technologies: ["React", "TypeScript", "CSS", "Web Audio API"],
    demoUrl: "https://aftabdarvishi.com/",
    featured: true,
  },
  {
    id: 3,
    title: "OEM Admin Dashboard",
    category: "Dashboard Redesign",
    description:
      "A complete redesign of three administrative dashboards for an enterprise management platform, with a consistent design system and responsive layouts while preserving the existing backend.",
    thumbnail: "/images/projects/dashboard.webp",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/unifiedattestation/Backend",
    demoUrl: "https://a.uattest.net",
    featured: true,
  },
  {
    id: 4,
    title: "LibreMobileOS Website",
    category: "Responsive Landing Page",
    description:
      "A responsive website developed for LibreMobileOS, focused on presenting the operating system, its main features and project identity through a clean and modern user interface.",
    thumbnail: "/images/projects/libremobileos.webp",
    technologies: ["HTML5", "CSS3", "JavaScript", "Vite"],
    githubUrl: "https://github.com/Dorsavali/LibreMobileOS",
    demoUrl: "https://libremobileos.com",
    featured: true,
  },
  {
    id: 5,
    title: "Spendly",
    category: "Personal Finance Mobile App",
    description:
      "A multilingual Android app for tracking income and expenses, with responsive interfaces, smooth interactions and support for English, German and Persian.",
    thumbnail: "/images/projects/spendly.webp",
    technologies: ["React Native", "Expo", "TypeScript", "Zustand"],
    githubUrl: "https://github.com/dorsavali/spendly-react-native",
    demoUrl:
      "https://github.com/dorsavali/spendly-react-native/releases/download/v1.0.1/spendly-v1.0.1.apk",
    featured: true,
  },
  {
    id: 6,
    title: "Digikala Clone",
    category: "Responsive E-commerce Website",
    description:
      "A responsive e-commerce website inspired by Digikala, developed with React and Redux. The project includes product categories, sliders, suggested products, trending sections, responsive navigation and desktop and mobile mega menus.",
    thumbnail: "/images/projects/digikala-mockup.png",
    technologies: ["React", "Redux", "Tailwind CSS", "JavaScript", "Vite"],
    githubUrl: "https://github.com/Dorsavali/Digikala",
    demoUrl: "https://digikala.dorsavalli.com/",
    featured: true,
  },
];
