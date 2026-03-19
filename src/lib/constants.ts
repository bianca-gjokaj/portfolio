import { url } from "inspector";
import { title } from "process";

export const SITE = {
  name: "Bianca Gjokaj",
  title: "Software Engineer",
  description: "Software Engineer building products that matter. Focused on web performance, developer tools, and scalable systems.",
  url: "https://biancagjokaj.com",
  email: "bianca.gjokaj@gmail.com",
  github: "https://github.com/biancagjokaj",
  linkedin: "https://www.linkedin.com/in/biancagjokaj/",
  instagram: "https://www.instagram.com/biancagjokaj/",
  location: "Detroit, MI",
  timezone: "America/Detroit",
  available: true,
} as const;

export const NAV_ITEMS = [
  {label: "Work", href: "/work"},
  {label: "About", href: "/about"},
  {label: "Contact", href: "/contact"},
] as const;

export const REVALIDATE_INTERVAL = 3600;

export const FEATURED_REPOS = [
  "yourusername/your-repo",
  "yourusername/your-other-repo",
  "yourusername/your-third-repo"
] as const;