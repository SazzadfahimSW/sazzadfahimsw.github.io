import type { FeaturedProject, PersonalProject, WorkProject } from "./types";

export const featuredProject: FeaturedProject = {
  name: "ledger-core",
  tagline:
    "A double-entry ledger service in ASP.NET Core and PostgreSQL. It does a few things on purpose, and focuses on staying correct when requests race or fail.",
  status: "Personal",
  stack: "C# · ASP.NET Core · PostgreSQL · Angular · Docker",
  points: [
    {
      title: "Rules live in the database.",
      body: "A deferred constraint trigger keeps every entry balanced, triggers make the journal append-only, and a composite foreign key makes a line in the wrong currency impossible.",
    },
    {
      title: "I measured four concurrency strategies against the same race.",
      body: "Row locks, serializable isolation with retry and jitter, and optimistic versioning are each benchmarked against a race that lets naive code overdraw an account.",
    },
    {
      title: "Balances are checked.",
      body: "Stored balances update in the same transaction as each entry, and a reconciliation endpoint recomputes them from the journal.",
    },
    {
      title: "Tested against real Postgres.",
      body: "xUnit integration tests run on Testcontainers in GitHub Actions. An Angular dashboard with session sign-in is built into the Docker image and served by the API.",
    },
  ],
  invariants: [
    "Every journal entry's debits equal its credits.",
    "The signed sum of all entry lines across the ledger is zero.",
    "An acknowledged transfer is never applied twice.",
    "A stored balance always equals the sum of that account's lines.",
    "No entry is modified or deleted after it is written.",
    "A request can only touch accounts inside its own workspace.",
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
    { label: "Live app", href: "https://ledger-core-3b66.onrender.com", icon: "live" },
    { label: "View the code", href: "https://github.com/SazzadfahimSW/ledger-core", icon: "code" },
    {
      label: "Design decisions",
      href: "https://github.com/SazzadfahimSW/ledger-core/blob/master/docs/decisions.md",
      icon: "docs",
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
    ],
    note: "Without a lock, 40 transfers of $100 against a balance that covers 24 commit 33 and leave the account $900 overdrawn.",
  },
};

export const personalProjects: PersonalProject[] = [
  {
    name: "Real-Time Chat",
    tagline:
      "A direct and group chat app in ASP.NET Core and Angular, where SignalR, Redis and RabbitMQ each have one job, and messages are neither lost nor shown twice when connections drop.",
    status: "Personal",
    points: [
      {
        title: "Each piece of infrastructure has one job.",
        body: "SignalR carries messages, Redis tracks presence and fans messages out between hub instances, and RabbitMQ keeps unread counts with retries and a dead-letter queue, outside the delivery path.",
      },
      {
        title: "Retries and reconnects are safe.",
        body: "Each message carries a client-generated id behind a unique index, so a retried send can't duplicate. Messages are stored before they're broadcast, and a reconnecting client catches up from its cursor.",
      },
      {
        title: "Groups and file sharing.",
        body: "Group chats with member management and invite links. Files and images upload straight to S3-compatible storage on Supabase through presigned URLs.",
      },
      {
        title: "Secure sign-in.",
        body: "PBKDF2 password hashing, 15-minute access tokens and refresh tokens. The Angular 20 and Tailwind client is served by the API and deployed on Render.",
      },
    ],
    tags: [
      "ASP.NET Core",
      "C#",
      "SignalR",
      "Redis",
      "RabbitMQ",
      "MongoDB",
      "Angular",
      "Tailwind CSS",
      "Docker",
    ],
    links: [
      { label: "Live app", href: "https://realtime-chat-619t.onrender.com", icon: "live" },
      {
        label: "View the code",
        href: "https://github.com/SazzadfahimSW/Real-Time-Chat-Application",
        icon: "code",
      },
    ],
  },
];

export const workProjects: WorkProject[] = [
  {
    name: "CUBIS",
    summary: "Fintech platform for a co-operative credit union league",
    context: "ImpleVista BD",
    body: "Features across the ASP.NET Core back end, Angular front end and SQL Server database, including REST APIs with JWT authentication, tenant-scoped data access and role-based access control.",
    tags: ["ASP.NET Core", "C#", "Angular", "SQL Server"],
  },
  {
    name: "IV Trip",
    summary: "Multi-tenant travel management SaaS",
    context: "ImpleVista BD",
    body: "Role-based access where each user's navigation and routes are generated at login from stored permissions, so a role's view changes without a redeploy. Built a reusable Kanban module and maintain tenant-aware back ends with JWT auth and rate limiting.",
    tags: ["React", "TypeScript", "Node.js", "Express", "MongoDB"],
  },
  {
    name: "Document Set provisioning plug-in",
    summary: "Dataverse to SharePoint integration",
    context: "ImpleVista BD, for Monarch360 (Australia)",
    body: "A generic C# Dataverse plug-in that provisions SharePoint Document Sets for model-driven app records through Microsoft Graph, with the transport behind an interface so moving off SharePoint REST touched one class.",
    tags: ["C# / .NET", "Dataverse", "Microsoft Graph", "SharePoint"],
  },
  {
    name: "IVHR",
    summary: "Construction HR and project management",
    context: "ImpleVista BD",
    body: "Document management with OCR text extraction on upload and Azure Blob Storage, so every file is searchable by keyword. I own the product's Azure Pipelines CI/CD with Docker and fix the production issues it surfaces.",
    tags: ["Node.js", "MongoDB", "Azure Blob", "Azure Pipelines", "Docker"],
  },
];
