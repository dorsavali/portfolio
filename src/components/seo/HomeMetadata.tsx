import { Helmet } from "react-helmet-async";
import { useI18n, type Locale } from "@/i18n";

const metadata: Record<
  Locale,
  { title: string; description: string; ogLocale: string }
> = {
  en: {
    title: "Dorsa Valli — Full-Stack Developer",
    description:
      "Full-stack developer building practical websites, web applications, dashboards, and mobile apps. Explore selected projects and technologies.",
    ogLocale: "en_US",
  },
  de: {
    title: "Dorsa Valli — Full-Stack-Entwicklerin",
    description:
      "Full-Stack-Entwicklerin für praktische Websites, Webanwendungen, Dashboards und mobile Apps. Entdecken Sie ausgewählte Projekte und Technologien.",
    ogLocale: "de_DE",
  },
  fa: {
    title: "دورسا ولی — توسعه‌دهنده فول‌استک",
    description:
      "توسعه‌دهنده فول‌استک وب‌سایت‌ها، وب‌اپلیکیشن‌ها، داشبوردها و اپلیکیشن‌های موبایل. پروژه‌های منتخب و تکنولوژی‌ها را ببینید.",
    ogLocale: "fa_IR",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://dorsavalli.com/#website",
      url: "https://dorsavalli.com/",
      name: "Dorsa Valli Portfolio",
    },
    {
      "@type": "ProfilePage",
      "@id": "https://dorsavalli.com/#profile",
      url: "https://dorsavalli.com/",
      name: "Dorsa Valli — Full-Stack Developer",
      isPartOf: { "@id": "https://dorsavalli.com/#website" },
      mainEntity: { "@id": "https://dorsavalli.com/#dorsa-valli" },
    },
    {
      "@type": "Person",
      "@id": "https://dorsavalli.com/#dorsa-valli",
      name: "Dorsa Valli",
      url: "https://dorsavalli.com/",
      jobTitle: "Full-Stack Developer",
      sameAs: [
        "https://github.com/Dorsavali",
        "https://www.linkedin.com/in/dorsavalli/",
      ],
      knowsAbout: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "React Native",
      ],
    },
  ],
};

export default function HomeMetadata() {
  const { locale } = useI18n();
  const current = metadata[locale];

  return (
    <Helmet>
      <title>{current.title}</title>
      <meta property="og:locale" content={current.ogLocale} />
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
}
