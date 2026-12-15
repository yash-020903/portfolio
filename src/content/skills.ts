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
    blurb: "Server-side work and connecting interfaces to data.",
    level: "established",
    items: ["Node.js", "REST API integration"],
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
    id: "exploring",
    label: "Exploring",
    blurb: "Areas I’m actively learning — interests, not claimed expertise.",
    level: "exploring",
    items: [
      "MERN stack",
      "AI",
      "Prompt engineering",
      "AI-assisted development",
      "Modern software engineering",
    ],
  },
];
