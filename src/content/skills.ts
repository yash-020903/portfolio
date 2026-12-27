export type SkillGroup = {
  id: string;
  label: string;
  blurb: string;
  items: string[];
  /** "established" = confirmed professional skills; "exploring" = interests, not claimed as expertise */
  level: "established" | "exploring";
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    blurb: "Where most of my professional work happens.",
    level: "established",
    items: [
      "React.js",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Redux",
      "React Hooks",
      "Bootstrap",
      "Reactstrap",
      "Material UI",
      "Next.js",
      "Vite",
      "Tailwind CSS",
      "ShadCN UI",
    ],
  },
  {
    id: "backend",
    label: "Backend",
    blurb: "Server-side work I’ve already shipped, including the MERN stack.",
    level: "established",
    items: ["Node.js", "Express.js", "NestJS", "Knex.js", "MERN stack", "REST API integration"],
  },
  {
    id: "database",
    label: "Database",
    blurb: "Relational, document and in-memory data stores.",
    level: "established",
    items: ["MySQL", "MongoDB", "MongoDB aggregation", "Redis"],
  },
  {
    id: "tools",
    label: "Tools",
    blurb: "Version control, API testing and design hand-off.",
    level: "established",
    items: ["Git", "GitHub", "Postman", "Figma", "VS Code"],
  },
  {
    id: "ai",
    label: "AI workflows",
    blurb: "How I build at Logixways: AI tools write the code, I direct and review it.",
    level: "established",
    items: [
      "Claude",
      "Cursor",
      "Prompt engineering",
      "AI-assisted development",
      "AI-assisted QA",
      "AI-assisted releases",
    ],
  },
];
