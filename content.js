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
    { group: "Infra & Embedded", items: ["Docker", "Linux", "SBC", "ESP32", "Arduino"] },
    { group: "Services", items: ["Jellyfin", "Nextcloud", "Navidrome", "Docker Compose"] },
    { group: "Networking", items: ["Nginx", "Cloudflare Tunnel", "WireGuard", "Cisco Certified"] },
    { group: "Languages", items: ["Python", "TypeScript", "Kotlin", "C/C++", "Bash"] },
  ],

  // Project / work cards
  projects: [
    {
      title: "Unified Disaster Response System",
      description: "Real-time full-stack disaster management and geographical tracking prototype submission integrating the NASA API.",
      tags: ["TypeScript", "React", "Node.js"],
      link: "https://github.com/christopher-strings-justine/Disaster",
    },
    {
      title: "AI Smart Irrigation System",
      description: "IoT irrigation system utilizing an ESP32 and live weather data, directly integrated with Google Gemini AI for crop-specific moisture thresholds.",
      tags: ["ESP32", "IoT", "Gemini AI"],
      link: "#",
    },
    {
      title: "Self-Hosted Infrastructure (Dionysus/my-home-server)",
      description: "Containerized private server infrastructure hosting cloud storage, media delivery (Navidrome, Jellyfin), and automated backups.",
      tags: ["Docker", "Linux", "Networking"],
      link: "https://github.com/christopher-strings-justine/Dionysus",
    },
  ],

  socials: [
    { label: "GitHub", href: "https://github.com/christopher-strings-justine" },
    { label: "LinkedIn", href: "https://linkedin.com/in/christopher-justine" },
    { label: "LeetCode", href: "https://leetcode.com/u/christopher_justine/" },
    { label: "Email", href: "mailto:christopher.strings.justine@gmail.com" },
  ],

  // Demo-only credentials for the client-side login gate.
  // See the README before relying on this for anything real.
  demoAuth: {
    username: "admin",
    password: "changeme",
  },
};
