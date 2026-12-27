/**
 * Project case studies.
 *
 * HONESTY NOTE
 * Project details come from Yash's resume and his own OneTeam write-up. Where
 * neither covers something (for example per-project technologies), the field is
 * left conservative and listed in `toConfirm`, which renders a visible
 * "To confirm" tag. Replace the text, then delete the field name from
 * `toConfirm` to remove the tag.
 *
 * No screenshots, clients, metrics or outcomes are invented. The visuals are
 * labelled "representative illustration".
 */
export type MockupVariant =
  | "bidding"
  | "booking"
  | "learning"
  | "reporting"
  | "events"
  | "posAdmin"
  | "posCashier"
  | "performance"
  | "social"
  | "chat";

export type ConfirmField = "functionality" | "roles" | "features" | "technologies" | "contribution";

export type Project = {
  slug: string;
  index: string;
  name: string;
  descriptor: string;
  category: string;
  overview: string;
  purpose: string;
  functionality: string[];
  roles: string[];
  features: string[];
  /** Only technologies named in the resume. Leave empty until confirmed. */
  technologies: string[];
  /** Your personal contribution — supply in your own words. */
  contribution: string | null;
  mockup: MockupVariant;
  toConfirm: ConfirmField[];
};

export const projects: Project[] = [
  {
    slug: "oneteam",
    index: "01",
    name: "OneTeam",
    descriptor: "Multi-organisation workforce and employee engagement platform",
    category: "Workforce management",
    overview:
      "OneTeam brings workforce administration and employee engagement into one platform. Organisations manage their structure and settings, while employees use community workspaces to connect, access information and participate in workplace activities.",
    purpose:
      "Support organisations with multiple communities and functions by connecting central administration with the day-to-day employee experience.",
    functionality: [
      "Switch between organisations and access community workspaces",
      "Manage communities, functions, employees and administrator roles",
      "Share updates, communicate with colleagues and recognise contributions",
      "Access learning, documents, events, calendars and forms",
      "Configure performance evaluations and review feedback",
      "Manage integrations and synchronise external users, communities and functions",
    ],
    roles: ["Employee", "Manager", "Organisation administrator"],
    features: [
      "Organisation and community management",
      "Function structures and permission-based administration",
      "Employee feeds, chat and recognition",
      "Learning, onboarding and workplace resources",
      "Performance reviews, competencies and ratings",
      "Integration configuration, imports and sync logs",
      "Analytics and reporting",
    ],
    technologies: [
      "React",
      "TypeScript",
      "JavaScript",
      "Redux",
      "Node.js",
      "Express.js",
      "MySQL",
      "MongoDB",
      "Redis",
      "Knex.js",
      "API integration",
    ],
    contribution:
      "Worked as a Full Stack Developer on OneTeam, contributing to the web dashboard and to the backend, which runs on Node.js and Express.js with MySQL (through Knex.js), MongoDB and Redis. The platform includes employee and administration experiences, with workflows for organisational structure, community management and integrations. I build AI-first: Cursor at first, now Claude, writes the code. Claude drafts tickets, implements the ones I assign to it and generates the pull requests that I review, and also supports QA and release.",
    mockup: "performance",
    toConfirm: [],
  },
  {
    slug: "nawedey",
    index: "02",
    name: "Nawedey",
    descriptor: "Social and dating app with a reward-based coin system",
    category: "Social",
    overview:
      "Nawedey is a social and dating app built around a reward-based coin system. Coins can be used to purchase subscriptions and to unlock dating features such as swipes, likes and event access.",
    purpose:
      "Give users a social and dating experience where rewards earn coins that can be spent on subscriptions and features.",
    functionality: [
      "Reward-based coin system",
      "Spend coins on subscriptions",
      "Unlock dating features: swipes, likes and event access",
      "YouTube Shorts integration through the YouTube API",
      "Admin panel for managing the platform",
    ],
    roles: ["User", "Administrator"],
    features: [
      "Coin rewards and spending",
      "Subscription purchases with coins",
      "Swipes, likes and event access",
      "YouTube Shorts integration",
      "Efficient data handling with MongoDB aggregation",
      "Next.js admin panel",
    ],
    technologies: ["React.js", "NestJS", "MongoDB (aggregations)", "TypeScript", "Next.js (admin)"],
    contribution:
      "Developed both frontend and backend features, including the coin system and the YouTube Shorts integration. Implemented NestJS APIs, used MongoDB aggregation for efficient data handling, and built and maintained the Next.js admin panel.",
    mockup: "social",
    toConfirm: [],
  },
  {
    slug: "chat-co-pilot",
    index: "03",
    name: "Chat Co-Pilot",
    descriptor: "AI and human support tool",
    category: "Support tooling",
    overview:
      "Chat Co-Pilot is a support tool that combines AI and human support. My work focused on its frontend: moving it to a new stack, integrating new panel layouts and redesigning the interface.",
    purpose: "Provide a support interface for AI and human support, with a layout ready for future backend integration.",
    functionality: [
      "Panel-based support interface",
      "Redesigned UI built with ShadCN UI",
      "Layout structure prepared for future backend integration",
    ],
    roles: [],
    features: [
      "New panel layouts",
      "ShadCN UI component system",
      "Scalable layout improvements",
      "Codebase migrated from Next.js to React + Vite",
    ],
    technologies: ["React", "Vite", "ShadCN UI"],
    contribution:
      "Migrated the codebase from Next.js to React + Vite, integrated new panel layouts, redesigned the UI using ShadCN UI and built scalable layout improvements for future backend integration.",
    mockup: "chat",
    toConfirm: ["roles"],
  },
  {
    slug: "open-bit-arena",
    index: "04",
    name: "Open Bit Arena",
    descriptor: "Car auction and bidding platform",
    category: "Marketplace",
    overview:
      "Open Bit Arena is a car auction platform. Users list cars for bidding and agents bid on them; when the timer ends, the winning details are shown.",
    purpose: "Run timed car auctions online, connecting the users who list cars with the agents who bid on them.",
    functionality: [
      "List cars for bidding",
      "Agents place bids on listed cars",
      "Timed bidding, with winning details shown after the timer",
      "Separate user and agent dashboards",
    ],
    roles: ["User", "Agent"],
    features: [
      "Car listings",
      "Agent bidding",
      "Countdown timer with winning details afterwards",
      "User and agent dashboards",
    ],
    technologies: ["React.js", "Redux"],
    contribution: "Built the user and agent dashboards.",
    mockup: "bidding",
    toConfirm: [],
  },
  {
    slug: "fig-app",
    index: "05",
    name: "Fig App",
    descriptor: "E-learning and certification platform",
    category: "Education",
    overview:
      "Fig App is an e-learning platform with a course flow of lessons, quizzes and certificates, along with CEU tracking, admin dashboards and user-role management.",
    purpose: "Deliver courses online and recognise completion through quizzes, certificates and CEU tracking.",
    functionality: [
      "Course flow: lessons, quizzes and certificates",
      "CEU tracking",
      "Admin dashboards",
      "User-role management",
    ],
    roles: ["Learner", "Administrator"],
    features: ["Lessons and quizzes", "Certificates", "CEU tracking", "Admin dashboards", "User-role management"],
    technologies: [],
    contribution:
      "Developed the course flow (lessons, quizzes and certificates), CEU tracking, admin dashboards and user-role management features.",
    mockup: "learning",
    toConfirm: ["roles", "technologies"],
  },
  {
    slug: "fig-events",
    index: "06",
    name: "Fig Events",
    descriptor: "Conference and exhibitor management",
    category: "Events",
    overview:
      "Fig Events is a conference system covering exhibitor and attendee registration, session and speaker management, booth booking with Stripe, and community modules.",
    purpose: "Run a conference from one application: registrations, sessions, speakers, booths and community.",
    functionality: [
      "Exhibitor and attendee registration",
      "Session and speaker management",
      "Booth booking with Stripe integration",
      "Community modules",
    ],
    roles: ["Attendee", "Exhibitor", "Organiser"],
    features: [
      "Registrations for exhibitors and attendees",
      "Sessions and speakers",
      "Booth booking with Stripe payments",
      "Community modules",
    ],
    technologies: ["Stripe integration"],
    contribution:
      "Handled exhibitor and attendee registrations, session and speaker management, booth booking with Stripe integration, and community modules.",
    mockup: "events",
    toConfirm: ["roles", "technologies"],
  },
  {
    slug: "green-onion",
    index: "07",
    name: "Green Onion",
    descriptor: "Product management and reporting",
    category: "Operations",
    overview:
      "Green Onion is a product management application with reporting for manufacturers and distributors, including advanced filtering.",
    purpose: "Let manufacturers and distributors manage products and report on them with precise filtering.",
    functionality: ["Manage products", "Product reporting with advanced filtering"],
    roles: ["Manufacturer", "Distributor"],
    features: ["Product management", "Product reporting", "Advanced filtering"],
    technologies: [],
    contribution:
      "Created the product reporting features, with advanced filtering, for manufacturers and distributors.",
    mockup: "reporting",
    toConfirm: ["technologies"],
  },
  {
    slug: "pos-admin",
    index: "08",
    name: "POS Admin",
    descriptor: "School meal administration",
    category: "Point of sale",
    overview:
      "POS Admin is the administration panel of a point-of-sale system for school-based food distribution, with meal service modules, dashboards and reporting.",
    purpose: "Let administrators run school meal distribution and review it through dashboards and reports.",
    functionality: ["Meal service modules", "Dashboards", "Reporting"],
    roles: ["Administrator"],
    features: ["School meal administration", "Dashboards", "Reporting"],
    technologies: [],
    contribution:
      "Built meal service modules, dashboards and reporting for the school-based food distribution system (admin and cashier panels).",
    mockup: "posAdmin",
    toConfirm: ["roles", "technologies"],
  },
  {
    slug: "pos-cashier",
    index: "09",
    name: "POS Cashier",
    descriptor: "Meal serving and transaction management",
    category: "Point of sale",
    overview:
      "POS Cashier is the cashier panel of the school-based food distribution system, used for serving meals and managing transactions.",
    purpose: "Let cashiers serve meals and record transactions quickly.",
    functionality: ["Serve meals", "Manage transactions"],
    roles: ["Cashier"],
    features: ["Meal serving", "Transaction management"],
    technologies: [],
    contribution:
      "Built meal service modules, dashboards and reporting for the school-based food distribution system (admin and cashier panels).",
    mockup: "posCashier",
    toConfirm: ["roles", "features", "technologies"],
  },
  {
    slug: "barber-app",
    index: "10",
    name: "Barber App",
    descriptor: "Salon appointment platform",
    category: "Booking",
    overview: "Barber App is a salon appointment platform that handles booking visits with a salon.",
    purpose: "Make booking salon appointments simple for customers and easier for salons to manage.",
    functionality: ["Choose a service", "Book an appointment slot", "Manage appointments"],
    roles: ["Customer", "Salon staff"],
    features: ["Appointment booking", "Schedule management", "Service selection"],
    technologies: [],
    contribution: null,
    mockup: "booking",
    toConfirm: ["roles", "features", "technologies", "contribution"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
