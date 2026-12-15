/**
 * Personal information — edit here, the whole site updates.
 * Set NEXT_PUBLIC_SITE_URL in your hosting environment to your real domain
 * (used for canonical URLs, sitemap, Open Graph and structured data).
 */
export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  name: "Yash Chauhan",
  title: "Yash Chauhan — Software Engineer",
  description:
    "Yash Chauhan is a Software Engineer in Ahmedabad, India with 4+ years of experience building React web applications and exploring full-stack development and AI-assisted workflows.",
};

export const profile = {
  name: "Yash Chauhan",
  role: "Software Engineer",
  experienceYears: "4+",
  location: "Ahmedabad, Gujarat, India",
  email: "yashchauhanyc99@gmail.com",
  linkedin: "https://www.linkedin.com/in/yash-chauhan-209132229/",
  github: "https://github.com/yash-020903",
  headline: ["Engineering Digital Experiences.", "Exploring What’s Next."],
  intro:
    "I’m Yash Chauhan, a Software Engineer with 4+ years of experience building meaningful web applications and exploring the future of software development through modern technologies and AI-assisted workflows.",
};

/** Marker used for details that still need to be supplied. Search the codebase for "PLACEHOLDER". */
export const PLACEHOLDER = "PLACEHOLDER";

export const nav = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "about", label: "About", href: "/#about" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;
