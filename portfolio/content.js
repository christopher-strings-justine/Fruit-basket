/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONTENT
 *  Edit everything in this file. Nothing else needs to change
 *  to update your name, bio, stack, projects, or socials.
 * ─────────────────────────────────────────────────────────────
 */
const SITE_DATA = {
  // Shown in the browser tab + used to build the "user@host" handle
  handle: "Christopher@homelab",

  // The "fetch" card — styled after neofetch/fastfetch, doubles as
  // your resume summary. Keep it short: 4-6 lines reads best.
  fetch: {
    name: "Christopher",
    role: "Self-Hosting Enthusiast / Homelab hobbyist",
    location: "Earth",
    uptime: "18+ yrs experience",
    stack: "Docker · Nginx · Linux",
    status: "online",
  },

  tagline: "--why not try it",

  about:
    "ECE students loves hardware and hands-on works " +
    "Curios and want to explore everything i use completly " +
    " passion about self hosting i use linux because it's free ",

  // Skill badges — grouped so the grid has some structure.
  // Replace with whatever you actually run.
  stack: [
    { group: "Infra", items: ["Docker","Kubernetes","SBC"] },
    { group: "Services", items: ["Jellyfin", "Nextcloud", "Home Assistant", "Navidrome"] },
    { group: "Networking", items: ["Nginx", "Cloudflare Tunnel", "WireGuard", "Tailscale"] },
    { group: "Languages", items: ["Python", "Html Css", "shell"] },
  ],

  // Project / work cards
  projects: [
    {
      title: "Project one",
      description: "One or two lines on what this project does and why it exists.",
      tags: ["Docker", "Self-hosted"],
      link: "#",
    },
    {
      title: "Project Two",
      description: "One or two lines on what this project does and why it exists.",
      tags: ["Python", "Automation"],
      link: "#",
    },
    {
      title: "Project Three",
      description: "One or two lines on what this project does and why it exists.",
      tags: ["Networking"],
      link: "#",
    },
  ],

  socials: [
    { label: "GitHub", href: "https://github.com/yourusername" },
    { label: "Email", href: "mailto:you@example.com" },
    { label: "LinkedIn", href: "https://linkedin.com/in/yourusername" },
  ],

  // Demo-only credentials for the client-side login gate.
  // See the README before relying on this for anything real.
  demoAuth: {
    username: "admin",
    password: "changeme",
  },
};
