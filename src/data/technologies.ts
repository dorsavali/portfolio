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
  { name: "JavaScript", group: "frontend" },
  { name: "HTML", group: "frontend" },
  { name: "CSS", group: "frontend" },
  { name: "Tailwind CSS", group: "frontend" },
  { name: "Redux", group: "application" },
  { name: "Zustand", group: "application" },
  { name: "REST APIs", group: "application" },
  { name: "Axios", group: "application" },
  { name: "React Native", group: "mobile" },
  { name: "Expo", group: "mobile" },
  { name: "Git", group: "tools" },
  { name: "Vite", group: "tools" },
  { name: "Figma", group: "tools" },
];
