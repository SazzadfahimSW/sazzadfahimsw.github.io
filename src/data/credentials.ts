import type { Certification, Education, Publication } from "./types";

export const certifications: Certification[] = [
  { name: "Power Platform Developer Associate", detail: "Microsoft PL-400 · 2025" },
  { name: "Power Platform Fundamentals", detail: "Microsoft PL-900 · 2025" },
];

export const education: Education = {
  degree: "B.Sc. in Computer Science and Engineering",
  school: "East West University, Dhaka",
  detail: "Graduated January 2022",
  extra: "English: IELTS overall band 7",
};

export const publication: Publication = {
  title: "A CNN-Based Strategy to Classify MRI-Based Brain Tumors Using Deep Convolutional Network",
  venue: "Applied Sciences, 2023 · co-author",
  href: "https://doi.org/10.3390/app13010312",
};
