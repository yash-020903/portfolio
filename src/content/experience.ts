export type ExperienceItem = {
  id: string;
  kind: "Internship" | "Employment";
  company: string;
  role: string;
  /** Human-readable range */
  period: string;
  start: string; // ISO date, for machine-readable <time>
  end: string | null; // null = present
  current?: boolean;
  /** true when company/role still need to be supplied */
  placeholder?: boolean;
  note?: string;
};

/** Newest first. Only verified details are filled in. */
export const experience: ExperienceItem[] = [
  {
    id: "logixways",
    kind: "Employment",
    company: "Logixways Solutions",
    role: "Full Stack Developer",
    period: "Sep 2025 — Present",
    start: "2025-09-08",
    end: null,
    current: true,
    note: "Joined on 8 September 2025. Developing OneTeam, a multi-organisation workforce platform, across the web dashboard and the Node.js and Express.js backend (MySQL with Knex.js, MongoDB and Redis). The platform supports community and function management, employee engagement, integrations and performance workflows.",
  },
  {
    id: "vidhan-employment",
    kind: "Employment",
    company: "Vidhan Infotech Pvt. Ltd.",
    role: "Senior React JS Developer",
    period: "Jul 2022 — Sep 2025",
    start: "2022-07-23",
    end: "2025-09-05",
    note: "23 July 2022 to 5 September 2025.",
  },
  {
    id: "itaims-internship",
    kind: "Internship",
    company: "ITaims",
    role: "React JS Developer",
    period: "Dec 2021 — May 2022",
    start: "2021-12-01",
    end: "2022-05-31",
  },
];
