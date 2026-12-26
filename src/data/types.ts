export type LinkItem = {
  label: string;
  href: string;
};

export type Profile = {
  name: string;
  shortName: string;
  initials: string;
  title: string;
  roleLead: string;
  roleFocus: string;
  intro: string;
  introHighlight: string;
  status: string;
  location: string;
  remote: string;
  email: string;
  phone: string;
  phoneDisplay: string;
  siteUrl: string;
  resumePath: string;
  resumeHref: string;
  github: string;
  linkedin: string;
  description: string;
  keywords: string[];
};

export type Fact = {
  value: string;
  label: string;
};

export type ProjectLink = LinkItem & {
  icon: "live" | "code" | "docs";
};

export type BenchmarkRow = {
  strategy: string;
  throughput: string;
  retries: string;
};

export type FeaturedProject = {
  name: string;
  tagline: string;
  status: string;
  stack: string;
  points: { title: string; body: string }[];
  invariants: string[];
  invariantsNote: string;
  tags: string[];
  links: ProjectLink[];
  benchmark: {
    title: string;
    setup: string;
    rows: BenchmarkRow[];
    checks: string[];
    note: string;
  };
};

export type PersonalProject = {
  name: string;
  tagline: string;
  status: string;
  points: { title: string; body: string }[];
  tags: string[];
  links: ProjectLink[];
};

export type WorkProject = {
  name: string;
  summary: string;
  context: string;
  body: string;
  tags: string[];
};

export type Role = {
  title: string;
  company: string;
  location: string;
  period: string;
  detail: string;
  highlights: string[];
  tags: string[];
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type Certification = {
  name: string;
  detail: string;
};

export type Education = {
  degree: string;
  school: string;
  detail: string;
  extra: string;
};

export type Publication = {
  title: string;
  venue: string;
  href: string;
};
