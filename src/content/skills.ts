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
    ],
  },
  {
    id: "backend",
    label: "Backend",
    blurb: "Server-side work I’ve already shipped, including the MERN stack.",
    level: "established",
    items: ["Node.js", "Express.js", "NestJS", "MERN stack", "REST API integration"],
  },
  {
    id: "database",
    label: "Database",
    blurb: "Document-based data storage.",
    level: "established",
    items: ["MongoDB"],
  },
  {
    id: "tools",
    label: "Tools",
    blurb: "Version control and collaboration.",
    level: "established",
    items: ["GitHub"],
  },
  {
    id: "ai",
    label: "AI workflows",
    blurb: "Part of how I build at Logixways, using Cursor and Claude.",
    level: "established",
    items: ["Claude", "Cursor", "Prompt engineering", "AI-assisted development"],
  },
];
