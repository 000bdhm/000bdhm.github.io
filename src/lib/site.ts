export const site = {
  name: "Uğur",
  /** Canonical origin (matches public/CNAME). Used for robots, sitemap and metadata. */
  url: "https://bdhm.dev",
  email: "contact@bdhm.dev",
  github: "000bdhm",
  role: "Senior Developer",
  location: "Ankara, TR",
  timezone: "GMT+3",
  nav: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],
  socials: [{ label: "GitHub", href: "https://github.com/000bdhm" }],
};

export type Project = {
  index: string;
  language: string;
  title: string;
  summary: string;
  role: string;
  stack: string[];
  href: string;
  /** Optional screenshot, e.g. "/assets/showcase.png" (file lives in public/assets). */
  image?: string;
};

export const projects: Project[] = [
  {
    index: "01",
    language: "C",
    title: "iprotate",
    summary:
      "Open-source app that routes your traffic through Tor and rotates your exit IP every two minutes. System-wide or per-app, with a CLI and desktop app that verify each exit and restore your direct connection on quit.",
    role: "Creator",
    stack: ["Tor", "Node.js", "Electron", "CLI"],
    href: "https://iprotate.bdhm.dev/",
  },
  {
    index: "02",
    language: "JavaScript",
    title: "catapi",
    summary:
      "Random cat GIF API for Discord. No-cache headers mean a webhook gets a fresh cat every request, plus a /cat slash command that uploads a new file each time.",
    role: "Backend API",
    stack: ["Node.js", "Vercel", "Discord"],
    href: "https://github.com/000bdhm/catapi",
  },
  {
    index: "03",
    language: "JavaScript",
    title: "Portfolio",
    summary: "This site: my personal portfolio.",
    role: "Design & build",
    stack: ["JavaScript", "GitHub Pages"],
    href: "https://github.com/000bdhm/000bdhm.github.io",
  },
  {
    index: "04",
    language: "Java",
    title: "meteor-client",
    summary:
      "Fork of MeteorDevelopment/meteor-client, a Fabric utility mod for Minecraft.",
    role: "Fork",
    stack: ["Java", "Fabric", "Gradle"],
    href: "https://github.com/000bdhm/meteor-client",
  },
];
