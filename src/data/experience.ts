import type { Role } from "./types";

export const roles: Role[] = [
  {
    title: "Software Engineer",
    company: "ImpleVista BD Limited",
    location: "Dhaka, Bangladesh",
    period: "May 2023 – Present",
    detail: "Software Engineer since Aug 2024, Junior Software Engineer May 2023 – Jul 2024",
    highlights: [
      "Build features across the ASP.NET Core, Angular and SQL Server stack of CUBIS, a fintech platform for a co-operative credit union league.",
      "Designed permission-driven navigation and a reusable Kanban module for IV Trip, a multi-tenant travel management SaaS.",
      "Own the Azure Pipelines CI/CD with Docker for IVHR, and built its OCR-backed document search on Azure Blob Storage.",
    ],
    tags: ["ASP.NET Core", "C#", "Angular", "SQL Server", "React", "Node.js", "MongoDB", "Azure"],
  },
  {
    title: "Dataverse and Microsoft Graph developer",
    company: "ImpleVista BD Limited · client project for Monarch360, Australia",
    location: "Dhaka, Bangladesh",
    period: "Jun 2026 – Sep 2026",
    detail: "Client project within my ImpleVista role",
    highlights: [
      "Designed a generic C# Dataverse plug-in that provisions SharePoint Document Sets through Microsoft Graph.",
      "Delivered an asset register for a utility client on Dataverse: a 17+ table schema, security roles, ALM across environments and a React dashboard.",
    ],
    tags: ["C# / .NET", "Dataverse", "Microsoft Graph", "SharePoint", "React", "Fluent UI"],
  },
  {
    title: "Dynamics 365 developer",
    company: "ImpleVista BD Limited · client project for Illuminance Solutions, Perth",
    location: "Dhaka, Bangladesh",
    period: "May 2024 – Feb 2026",
    detail: "Client project within my ImpleVista role: AvantCare care-management solution",
    highlights: [
      "Dynamics 365 plug-ins in C#/.NET and Azure Functions for custom integrations and background processing.",
      "Web resources in Angular, React and Power Apps, and workflows in Power Automate.",
      "Worked in Scrum and Kanban sprints with the Perth delivery team.",
    ],
    tags: ["Dynamics 365", "C# / .NET", "Azure Functions", "Power Apps", "Power Automate", "Angular"],
  },
];
