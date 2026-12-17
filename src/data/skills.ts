import type { SkillGroup } from "./types";

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend",
    items: ["C#", "ASP.NET Core", "REST APIs", "JWT · RBAC", "Node.js", "Express", "Microsoft Graph", "OData"],
  },
  { title: "Data", items: ["PostgreSQL", "SQL Server", "MongoDB", "Dataverse", "Redis"] },
  {
    title: "Testing and DevOps",
    items: ["xUnit", "Testcontainers", "Docker", "GitHub Actions", "Azure Pipelines", "Git"],
  },
  {
    title: "Cloud",
    items: ["Azure App Service", "Azure Functions", "Blob Storage", "Application Insights"],
  },
  { title: "Front end", items: ["TypeScript", "React", "Angular", "Redux Toolkit", "Tailwind CSS"] },
  {
    title: "Microsoft platform",
    items: ["Dynamics 365", "Power Apps", "Power Automate", "Solution ALM"],
  },
];
