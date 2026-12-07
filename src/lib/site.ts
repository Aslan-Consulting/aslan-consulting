export const site = {
  name: "Testing Explained",
  legalName: "Aslan Consulting LLC",
  legalLine: "Testing Explained is a brand of Aslan Consulting LLC.",
  shortName: "Testing Explained",
  tagline: "Software testing, explained simply.",
  description:
    "Boutique QA and SDET firm for engineering directors. We design centralized Playwright architectures and staff distributed pods so product orgs ship with a flake SLO, not a hope.",
  email: "majdaslan4@gmail.com",
  instagram: "https://www.instagram.com/testingexplained",
  linkedin: "https://www.linkedin.com/company/testing-explained",
} as const;

export const nav = [
  { href: "/#services", label: "Services" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#prompt-book", label: "Book" },
] as const;

export const footerQuickLinks = [
  { href: "/#services", label: "Services" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#prompt-book", label: "Book" },
  { href: "/#audit", label: "Free AI Test Audit" },
] as const;

export const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
] as const;

export const teamSizes = [
  "1–10",
  "11–25",
  "26–50",
  "51–100",
  "100+",
] as const;

