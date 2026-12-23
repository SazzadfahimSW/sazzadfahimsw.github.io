import type { Fact, Profile } from "./types";

export const profile: Profile = {
  name: "Muhammad Sazzad Hossain",
  shortName: "Sazzad Hossain",
  initials: "SH",
  title: "Software Engineer (.NET Backend)",
  roleLead: "Software engineer building backend services in",
  roleFocus: "C# and ASP.NET Core",
  intro:
    "Three and a half years at ImpleVista BD shipping multi-tenant SaaS, a fintech platform and Dynamics 365 solutions for Australian clients. I also built and deployed",
  introHighlight:
    "ledger-core, a double-entry ledger that stays correct under concurrency and failure.",
  status: "Open to backend and .NET roles · Dhaka or remote",
  location: "Dhaka, Bangladesh (UTC+6)",
  remote: "Experienced with remote teams in Australia",
  email: "sazzadfahimse@gmail.com",
  phone: "+8801348060558",
  phoneDisplay: "+880 1348-060558",
  siteUrl: "https://sazzadfahimsw.github.io",
  resumePath: "/Muhammad-Sazzad-Hossain-Resume.pdf",
  resumeHref: `/Muhammad-Sazzad-Hossain-Resume.pdf?v=${process.env.NEXT_PUBLIC_RESUME_VERSION ?? ""}`,
  github: "https://github.com/SazzadfahimSW",
  linkedin: "https://www.linkedin.com/in/muhammad-sazzad/",
  description:
    "Muhammad Sazzad Hossain is a software engineer in Dhaka building backend services in C#, ASP.NET Core and PostgreSQL, with experience on multi-tenant SaaS, fintech and Dynamics 365 projects for Australian clients.",
  keywords: [
    "Muhammad Sazzad Hossain",
    "Sazzad Hossain",
    ".NET developer",
    "ASP.NET Core",
    "C#",
    "backend engineer",
    "PostgreSQL",
    "Dynamics 365",
    "Dhaka",
    "Bangladesh",
  ],
};

export const facts: Fact[] = [
  { value: "3.5 years", label: "professional experience" },
  { value: "PL-400 · PL-900", label: "Microsoft certified" },
  { value: "2 clients", label: "Australian client projects at ImpleVista" },
  { value: "1 paper", label: "peer-reviewed publication" },
];

export const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
];
