import type { FeaturedProject, WorkProject } from "./types";

export const featuredProject: FeaturedProject = {
  name: "ledger-core",
  tagline:
    "A deployed double-entry ledger with an Angular console. The feature surface is small on purpose: correctness under concurrency and failure is the point, and the console lets you watch it hold.",
  status: "Personal",
  stack: "C# · ASP.NET Core · PostgreSQL · Angular · Docker",
  points: [
    {
      title: "Rules live in the database.",
      body: "A deferred constraint trigger keeps every entry balanced, triggers make the journal append-only, and a composite foreign key makes a line in the wrong currency impossible.",
    },
    {
      title: "Concurrency is measured, not assumed.",
      body: "Row locks, serializable isolation with retry and jitter, and optimistic versioning are each benchmarked against a race that lets naive code overdraw an account.",
    },
    {
      title: "Balances are checked.",
      body: "Stored balances update in the same transaction as each entry, and a reconciliation endpoint recomputes them from the journal.",
    },
    {
      title: "Tested against real Postgres.",
      body: "54 xUnit integration tests run on Testcontainers in GitHub Actions, including one that fails if the naive strategy ever stops losing money.",
    },
    {
      title: "Two ways in, one way to authorize.",
      body: "Session sign-in for people and scoped API keys for machines resolve to the same per-workspace roles. The Angular console is built into the Docker image and served by the API.",
    },
  ],
  invariants: [
    "Every journal entry's debits equal its credits.",
    "The signed sum of all entry lines across the ledger is zero.",
    "An acknowledged transfer is never applied twice.",
    "A stored balance always equals the sum of that account's lines.",
    "No entry is modified or deleted after it is written.",
    "An account is only reachable from inside its own workspace.",
  ],
  invariantsNote: "Each one has a test that fails if it stops being true.",
  tags: [
    "ASP.NET Core",
    "C#",
    "PostgreSQL",
    "Npgsql",
    "DbUp",
    "xUnit",
    "Testcontainers",
    "Docker",
    "GitHub Actions",
    "Angular",
  ],
  links: [
    { label: "Open the live app", href: "https://ledger-core-3b66.onrender.com", icon: "external" },
    { label: "View the code", href: "https://github.com/SazzadfahimSW/ledger-core", icon: "github" },
    {
      label: "Design decisions",
      href: "https://github.com/SazzadfahimSW/ledger-core/blob/master/docs/decisions.md",
      icon: "book",
    },
  ],
  benchmark: {
    title: "ledger-core · concurrency benchmark",
    setup: "// 200 transfers, 20 concurrent, one hot account",
    rows: [
      { strategy: "row lock", throughput: "78 /s", retries: "0" },
      { strategy: "optimistic", throughput: "44 /s", retries: "727" },
      { strategy: "serializable", throughput: "42 /s", retries: "845" },
    ],
    checks: [
      "debits = credits on every entry",
      "no transfer applied twice",
      "balances reconcile with the journal",
      "the source account never goes negative",
    ],
    note: "A fourth strategy, naive, checks the balance before the transaction opens. Under the same load it commits 33 transfers against a balance covering 24 and ends $900 overdrawn. It ships as the control, with a test that fails if it ever stops failing.",
  },
};

export const workProjects: WorkProject[] = [
  {
    name: "CUBIS",
    summary: "Fintech platform for a co-operative credit union league",
    context: "ImpleVista BD",
    body: "Features across the ASP.NET Core back end, Angular front end and SQL Server database, including REST APIs with JWT authentication, tenant-scoped data access and role-based access control.",
    tags: ["ASP.NET Core", "C#", "Angular", "SQL Server"],
  },
  {
    name: "Document Set provisioning plug-in",
    summary: "Dataverse to SharePoint integration",
    context: "Monarch360, Australia",
    body: "A generic C# Dataverse plug-in that provisions SharePoint Document Sets for model-driven app records through Microsoft Graph, with the transport behind an interface so moving off SharePoint REST touched one class.",
    tags: ["C# / .NET", "Dataverse", "Microsoft Graph", "SharePoint"],
  },
  {
    name: "IV Trip",
    summary: "Multi-tenant travel management SaaS",
    context: "ImpleVista BD",
    body: "Role-based access where each user's navigation and routes are generated at login from stored permissions, so a role's view changes without a redeploy. Built a reusable Kanban module and maintain tenant-aware back ends with JWT auth and rate limiting.",
    tags: ["React", "TypeScript", "Node.js", "Express", "MongoDB"],
  },
  {
    name: "IVHR",
    summary: "Construction HR and project management",
    context: "ImpleVista BD",
    body: "Document management with OCR text extraction on upload and Azure Blob Storage, so every file is searchable by keyword. I own the product's Azure Pipelines CI/CD with Docker and fix the production issues it surfaces.",
    tags: ["Node.js", "MongoDB", "Azure Blob", "Azure Pipelines", "Docker"],
  },
];
