export type ToolStatus = "active" | "live";

export type ToolStat = {
  value: string;
  label: string;
};

export type ToolEntry = {
  id: string;
  name: string;
  description: string;
  href: string;
  facebookHref?: string;
  githubHref?: string;
  actionLabel: string;
  status: ToolStatus;
  statusLabel: string;
  tags: string[];
  screenshot: string;
  screenshotAlt: string;
  /** Real, verified numbers only. Shown on the flagship card. */
  stats?: ToolStat[];
  /** Short trailing line for the flagship card. */
  note?: string;
};

export const tools: ToolEntry[] = [
  {
    id: "room-tba",
    name: "Room TBA",
    description:
      "Search a room, a building nickname or a course and see it on the campus map. It also has room schedules, a class planner and jeepney routes, and it keeps working when the signal drops.",
    href: "https://room-tba.uplb.tools",
    githubHref: "https://github.com/uplbtools/room-tba",
    actionLabel: "Open the map",
    status: "active",
    statusLabel: "Active",
    tags: ["Map", "Open source"],
    screenshot: "/room-tba-screenshot.png",
    screenshotAlt: "Room TBA campus map with room search and building pins",
    stats: [
      { value: "50,000+", label: "monthly page views" },
      { value: "58", label: "buildings mapped" },
      { value: "94,000+", label: "class sections" },
    ],
    note: "It's been forked for UP Visayas, UP Baguio and BulSU.",
  },
  {
    id: "uppetite",
    name: "UPPETITE",
    description:
      "Pick where you are, your next class and how long you have, and get only the food stops that fit the walk around Elbi.",
    href: "https://uppetite.uplb.tools",
    actionLabel: "Open app",
    status: "active",
    statusLabel: "Active",
    tags: ["Food"],
    screenshot: "/uppetite-screenshot.png",
    screenshotAlt:
      "UPPETITE break planner choosing a building, next class, and break time to find food stops",
  },
  {
    id: "kubo",
    name: "Kubo",
    description:
      "Find a dorm you can trust near campus. Dorm owners get tools to list rooms and manage availability.",
    href: "https://kubo.community",
    facebookHref: "https://www.facebook.com/findkubo/",
    actionLabel: "Visit Kubo",
    status: "active",
    statusLabel: "Community partner",
    tags: ["Housing"],
    screenshot: "/kubo-screenshot.png",
    screenshotAlt: "Kubo student housing map showing dorm listings around UPLB",
  },
  {
    id: "gradesim",
    name: "Elbi GradeSim",
    description:
      "Calculate your GWA and plan your courses. Import your AMIS grades with the optional extension.",
    href: "https://gradesim.uplb.tools",
    githubHref: "https://github.com/uplbtools/gradesim",
    actionLabel: "Open GradeSim",
    status: "active",
    statusLabel: "Active",
    tags: ["Grades", "Open source"],
    screenshot: "/gradesim-screenshot.png",
    screenshotAlt: "Elbi GradeSim AMIS extension",
  },
  {
    id: "gwa-calculator",
    name: "UP GWA Calculator",
    description:
      "Track your grades per semester and check your Latin honors standing. It's built for UP students.",
    href: "https://up-gwa.vercel.app",
    actionLabel: "Visit website",
    status: "active",
    statusLabel: "Active",
    tags: ["Academics"],
    screenshot: "/gwa-calculator-screenshot.png",
    screenshotAlt:
      "UP GWA Calculator grade tracking dashboard showing subjects, GWA, and Latin honors status",
  },
  {
    id: "uplb-trail",
    name: "UPLB TRAIL",
    description:
      "Search hundreds of UPLB websites, offices, resources and student organizations.",
    href: "https://uplb-trail.vercel.app",
    actionLabel: "Visit website",
    status: "active",
    statusLabel: "Active",
    tags: ["Directory"],
    screenshot: "/trail-screenshot.png",
    screenshotAlt:
      "UPLB TRAIL search engine page showing category tags and directory search results",
  },
  {
    id: "the-crib",
    name: "The Crib",
    description:
      "Play survival Minecraft with friends on Java or Bedrock at mc.stimmie.dev. Free to join.",
    href: "https://crib.stimmie.dev",
    actionLabel: "Play free",
    status: "active",
    statusLabel: "Community server",
    tags: ["Minecraft"],
    screenshot: "/the-crib-screenshot.webp",
    screenshotAlt:
      "The Crib Minecraft survival server spawn monument at sunset",
  },
  {
    id: "freshie-guide",
    name: "Freshie Guide",
    description:
      "A handbook for incoming UPLB students. It covers appeals, enrollment, scholarships, acads, every college, dorms and student life.",
    href: "https://guide.stimmie.dev/freshie/",
    actionLabel: "Read the guide",
    status: "active",
    statusLabel: "Active",
    tags: ["Guide"],
    screenshot: "/freshie-guide-screenshot.webp",
    screenshotAlt: "Freshie Guide cover page with the Oblation at UPLB",
  },
  {
    id: "stimmie-dev-services",
    name: "Stimmie's dev services",
    description:
      "Simonee started Room TBA. He also builds websites, online stores and maps for businesses and orgs.",
    href: "https://freelance.stimmie.dev",
    actionLabel: "See prices",
    status: "active",
    statusLabel: "Paid service",
    tags: ["Web development"],
    screenshot: "/dev-services-screenshot.webp",
    screenshotAlt:
      "Simonee Mariquit's freelance page showing the PharmaDash online store",
  },
];
