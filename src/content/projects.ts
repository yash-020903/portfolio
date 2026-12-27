/**
 * Project case studies.
 *
 * HONESTY NOTE
 * Only the project NAME and ONE-LINE DESCRIPTOR were supplied. Everything else
 * below is written conservatively from what that descriptor inherently implies.
 * Any field listed in `toConfirm` is rendered with a visible "To confirm" tag
 * so nothing unverified silently reads as fact. Replace the text, then delete
 * the field name from `toConfirm` to remove the tag.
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
  | "performance";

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
  /** Per-project technologies were not supplied — leave empty until confirmed. */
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
    technologies: ["React", "TypeScript", "JavaScript", "Redux", "API integration"],
    contribution:
      "Worked as a Full Stack Developer on OneTeam, contributing to the web dashboard and backend functionality. The platform includes employee and administration experiences, with workflows for organisational structure, community management and integrations.",
    mockup: "performance",
    toConfirm: [],
  },
  {
    slug: "open-bit-arena",
    index: "02",
    name: "Open Bit Arena",
    descriptor: "Car bidding platform",
    category: "Marketplace",
    overview:
      "Open Bit Arena is a web platform for bidding on cars — a place where vehicles are listed and bids are placed online.",
    purpose: "Bring car bidding online so participants can discover vehicles and bid on them in one place.",
    functionality: ["Browse cars open for bidding", "Place and follow bids", "Manage car listings"],
    roles: ["Bidder", "Administrator"],
    features: ["Vehicle listings", "Bidding flow", "Bid tracking"],
    technologies: [],
    contribution: null,
    mockup: "bidding",
    toConfirm: ["roles", "features", "technologies", "contribution"],
  },
  {
    slug: "barber-app",
    index: "03",
    name: "Barber App",
    descriptor: "Salon appointment platform",
    category: "Booking",
    overview:
      "Barber App is a salon appointment platform that handles booking visits with a salon.",
    purpose: "Make booking salon appointments simple for customers and easier for salons to manage.",
    functionality: ["Choose a service", "Book an appointment slot", "Manage appointments"],
    roles: ["Customer", "Salon staff"],
    features: ["Appointment booking", "Schedule management", "Service selection"],
    technologies: [],
    contribution: null,
    mockup: "booking",
    toConfirm: ["roles", "features", "technologies", "contribution"],
  },
  {
    slug: "fig-app",
    index: "04",
    name: "Fig App",
    descriptor: "Learning management and certification platform",
    category: "Education",
    overview:
      "Fig App is a learning management and certification platform — learning content on one side, certification on the other.",
    purpose: "Deliver learning online and recognise completion through certification.",
    functionality: ["Access learning content", "Track learning progress", "Earn certification"],
    roles: ["Learner", "Administrator"],
    features: ["Learning management", "Progress tracking", "Certification"],
    technologies: [],
    contribution: null,
    mockup: "learning",
    toConfirm: ["roles", "features", "technologies", "contribution"],
  },
  {
    slug: "green-onion",
    index: "05",
    name: "Green Onion",
    descriptor: "Product management and reporting",
    category: "Operations",
    overview:
      "Green Onion is a product management and reporting application for keeping product data organised and visible.",
    purpose: "Give teams one place to manage products and review reports on them.",
    functionality: ["Manage products", "View and generate reports"],
    roles: ["Administrator"],
    features: ["Product management", "Reporting"],
    technologies: [],
    contribution: null,
    mockup: "reporting",
    toConfirm: ["roles", "features", "technologies", "contribution"],
  },
  {
    slug: "fig-events",
    index: "06",
    name: "Fig Events",
    descriptor: "Conference and exhibitor management",
    category: "Events",
    overview:
      "Fig Events is a platform for managing conferences and the exhibitors who take part in them.",
    purpose: "Organise conferences and coordinate exhibitors from a single application.",
    functionality: ["Manage conferences", "Manage exhibitors"],
    roles: ["Organiser", "Exhibitor"],
    features: ["Conference management", "Exhibitor management"],
    technologies: [],
    contribution: null,
    mockup: "events",
    toConfirm: ["roles", "features", "technologies", "contribution"],
  },
  {
    slug: "pos-admin",
    index: "07",
    name: "POS Admin",
    descriptor: "School meal administration",
    category: "Point of sale",
    overview: "POS Admin is the administration side of a school meal system.",
    purpose: "Let administrators run school meal operations.",
    functionality: ["Administer school meals"],
    roles: ["Administrator"],
    features: ["School meal administration"],
    technologies: [],
    contribution: null,
    mockup: "posAdmin",
    toConfirm: ["roles", "features", "technologies", "contribution"],
  },
  {
    slug: "pos-cashier",
    index: "08",
    name: "POS Cashier",
    descriptor: "Meal serving and transaction management",
    category: "Point of sale",
    overview: "POS Cashier is a point-of-sale application for serving meals and managing transactions.",
    purpose: "Let cashiers serve meals and record transactions quickly.",
    functionality: ["Serve meals", "Manage transactions"],
    roles: ["Cashier"],
    features: ["Meal serving", "Transaction management"],
    technologies: [],
    contribution: null,
    mockup: "posCashier",
    toConfirm: ["roles", "features", "technologies", "contribution"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
