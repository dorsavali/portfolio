export type StackGroup = "frontend" | "application" | "mobile" | "tools";
export type StackFilter = "all" | StackGroup;

export interface Technology {
  name: string;
  group: StackGroup;
}

export const technologies: Technology[] = [
  { name: "React", group: "frontend" },
  { name: "Next.js", group: "frontend" },
  { name: "TypeScript", group: "frontend" },
  { name: "JavaScript (ES6+)", group: "frontend" },
  { name: "HTML5", group: "frontend" },
  { name: "CSS3", group: "frontend" },
  { name: "Tailwind CSS", group: "frontend" },
  { name: "Sass / SCSS", group: "frontend" },
  { name: "Bootstrap", group: "frontend" },
  { name: "Redux Toolkit", group: "frontend" },
  { name: "Zustand", group: "frontend" },
  { name: "Context API", group: "frontend" },
  { name: "Node.js", group: "application" },
  { name: "Express.js", group: "application" },
  { name: "REST APIs", group: "application" },
  { name: "Webhooks", group: "application" },
  { name: "Squidex CMS", group: "application" },
  { name: "Payload CMS", group: "application" },
  { name: "React Native", group: "mobile" },
  { name: "Expo", group: "mobile" },
  { name: "NativeWind", group: "mobile" },
  { name: "Git", group: "tools" },
  { name: "GitHub", group: "tools" },
  { name: "Docker", group: "tools" },
  { name: "CI / CD", group: "tools" },
  { name: "Cloudflare", group: "tools" },
  { name: "Vercel", group: "tools" },
  { name: "Postman", group: "tools" },
  { name: "Figma", group: "tools" },
  { name: "Responsive Design", group: "tools" },
  { name: "Mobile-First Design", group: "tools" },
  { name: "SEO", group: "tools" },
  { name: "Web Performance", group: "tools" },
  { name: "Accessibility", group: "tools" },
  { name: "i18n", group: "tools" },
  { name: "ChatGPT", group: "tools" },
  { name: "Claude", group: "tools" },
  { name: "GitHub Copilot", group: "tools" },
  { name: "Codex", group: "tools" },
];
