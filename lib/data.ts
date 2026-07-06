export type TechDetail = {
  name: string;
  reason: string;
};

export type CaseStudySection = {
  title: string;
  content: string;
};

export type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  techDetails: TechDetail[];
  category: "blockchain" | "fullstack" | "systems" | "saas";
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
  imageDark?: string;
  featured: boolean;
  size: "large" | "medium" | "small";
  gradient: string;
  status: "live" | "in-progress" | "completed";
  year: string;
  role: string;
  problem: string;
  approach: string;
  sections: CaseStudySection[];
  results: string[];
  challenges: string[];
  learnings: string;
};

export const projects: Project[] = [
  {
    id: "alferid",
    title: "AlFerid — Hifz & School Management Platform",
    tagline: "Built a full-stack platform for Quran center operations — memorization tracking, payments, and multi-role access for families and staff.",
    description: "Designed and shipped AlFerid, a production school management system tailored to Hifz (Quran memorization) centers. The platform covers academic progress, attendance, finance, dormitory, health, and parent communication — with real-time notifications and Ethiopian payment integrations.",
    tech: ["Express", "MySQL", "Next.js", "Socket.io", "TypeScript"],
    techDetails: [
      {
        name: "Express + TypeScript",
        reason: "Lightweight, module-based backend where each domain (academic, attendance, payment, etc.) owns its routes, controller, service, and repository — kept the API surface clear as features grew."
      },
      {
        name: "MySQL",
        reason: "Relational schema with explicit SQL migrations for students, families, teachers, dorm allocations, and payment ledgers. Foreign keys and joins matter when every student ties to multiple roles and records."
      },
      {
        name: "Next.js 16 (App Router)",
        reason: "Dashboard routes grouped by domain, server-side auth via NextAuth v5, and client components for interactive forms — student profiles, academic entry, and finance flows."
      },
      {
        name: "Socket.io",
        reason: "Real-time in-app notifications and live communication channels so teachers and families see updates without polling."
      },
      {
        name: "TypeScript (full stack)",
        reason: "Shared typing discipline across 15+ backend modules and a large frontend — fewer runtime surprises when academic DTOs and payment payloads cross the wire."
      }
    ],
    category: "fullstack",
    githubUrl: "https://github.com/allcantech/Al-Ferid-hifz",
    featured: true,
    size: "large",
    gradient: "from-emerald-500/20 to-indigo-500/20",
    status: "live",
    year: "2024 — Present",
    role: "Full-Stack Developer — Architecture, Backend, Frontend, Integrations",
    problem: "Surur Quran Center needed more than a generic school ERP. Teachers track daily Sabaq and Murajaah by surah and ayah, parents expect instant progress updates, and staff juggle dormitory, health, food, discipline, and tuition across seven distinct user roles — all in a multilingual environment (English, Arabic, Amharic).",
    approach: "Modeled the domain around Hifz-specific workflows first — Sabaq entries, Juz milestones, HIFZ/READING competitions — then layered standard school operations on top. Built the Express API with a repository pattern per module, wired Socket.io for live notifications, and integrated Chapa and Telebirr for local payment rails. Parents get Telegram alerts on every Sabaq update; staff get a permission-gated dashboard with trilingual UI.",
    sections: [
      {
        title: "Hifz Academic Engine",
        content: "Core academic module tracks Sabaq (new memorization) and Murajaah (revision) by surah, ayah range, mistake count, and milestone flags. Teachers log entries from the dashboard; the system auto-notifies linked family accounts via Telegram with formatted progress summaries. Competition tooling supports HIFZ and READING categories with Juz-range student filtering and judge scoring."
      },
      {
        title: "Multi-Role Access Control",
        content: "Seven roles — Super Admin, Admin, Teacher, Student, Family, Accountant, Nurse — each mapped to granular permissions (user:view, academic:grade, finance:approve, etc.). JWT auth middleware validates tokens and checks role membership per route; the frontend mirrors the same permission constants so sidebar navigation and page access stay in sync with the API."
      },
      {
        title: "Real-Time Communication & Notifications",
        content: "Socket.io powers in-app notification delivery and communication rooms. Telegram bot integration lets parents link their account, receive Sabaq updates and payment reminders, and authenticate via Telegram initData. Notification schema is ensured at startup; cron jobs handle tuition reminders and overdue payment checks."
      },
      {
        title: "School Operations Suite",
        content: "Beyond academics: attendance with leave requests, dormitory room allocation, food inventory and meal scheduling, student health records, discipline incident tracking, finance/invoicing, and printable student reports with QR codes and barcodes. Action-audit middleware logs every API request with user, path, status, and sanitized body for traceability."
      },
      {
        title: "Trilingual Frontend",
        content: "Locale files for English, Arabic, and Amharic across dashboard, academic, finance, attendance, and profile modules. React Query caches API state; React Hook Form + Zod validate complex academic and user-creation forms. Dark mode, Framer Motion landing page, and print-optimized academic report layouts."
      }
    ],
    results: [
      "Production platform serving Surur Quran Center with real students, teachers, and families",
      "Daily Sabaq/Murajaah tracking with automated parent Telegram notifications",
      "Integrated Chapa and Telebirr payment flows for Ethiopian tuition collection",
      "15+ backend domain modules with consistent repository/service/controller structure",
      "Trilingual UI (EN / AR / AM) across major dashboard sections"
    ],
    challenges: [
      "Modeling Hifz-specific data (Sabaq types, Juz milestones, competition scoring) on top of a flexible-enough schema for non-Quran subjects",
      "Keeping seven roles and 40+ permissions consistent between Express middleware and Next.js client guards",
      "Telegram notification delivery is fire-and-forget — debugging missed parent alerts required careful logging around chat ID linking",
      "Evolving the MySQL schema incrementally via ensure-scripts rather than a single migration tool"
    ],
    learnings: "Domain-specific software beats generic ERP when the users' daily workflow is unique — building Sabaq tracking first made every other module feel like an extension, not a bolt-on. Parent engagement through Telegram outperformed in-app-only notifications for this audience. The main architectural debt is schema evolution without a formal migration runner — fine for a single deployment, but the next growth phase needs Prisma or Flyway-style migrations."
  },
  {
    id: "nebula",
    title: "Nebula Blockchain",
    tagline:
      "A proof-of-work blockchain built from scratch in Rust.",
    description:
      "Nebula is a fully functioning blockchain written in Rust with custom consensus, peer networking, and transaction model.",
    tech: ["Rust", "P2P Networking", "Proof-of-Work", "UTXO", "Cryptography"],
    techDetails: [
      {
        name: "Rust",
        reason:
          "Memory safety without garbage collection — critical for consensus-level code where a single bug can corrupt the chain.",
      },
      {
        name: "Proof-of-Work",
        reason:
          "Chosen for its simplicity and battle-tested nature as a consensus mechanism for a learning-focused blockchain.",
      },
      {
        name: "P2P Networking",
        reason:
          "Nodes need to discover and sync with peers without a central server — required building a custom peer discovery layer.",
      },
      {
        name: "UTXO Model",
        reason:
          "Follows Bitcoin's transaction model — each output is consumed exactly once, making double-spend prevention explicit.",
      },
      {
        name: "Cryptography",
        reason:
          "SHA-256 for block hashing, ECDSA for transaction signing — implemented using audited Rust crates.",
      },
    ],
    category: "blockchain",
    githubUrl: "https://github.com/fewzfewz",
    image: "/projects/nebula.png",
    featured: true,
    size: "large",
    gradient: "from-cyan-500/20 to-violet-500/20",
    status: "in-progress",
    year: "2023",
    role: "Solo Engineer — Architecture, Implementation, Research",
    problem:
      "Most blockchain tutorials give you a simplified toy implementation that skips the hard parts — consensus edge cases, peer synchronization, and a real transaction model. I wanted to understand how a blockchain actually works at the protocol level, not just conceptually.",
    approach:
      "Built Nebula incrementally: starting with a basic chain data structure, then adding proof-of-work mining, then the UTXO transaction model, then peer networking last. Each layer was tested independently before adding the next. Rust was chosen deliberately — its ownership model forces you to think carefully about data flow, which matters enormously when building systems where correctness is the entire point.",
    sections: [
      {
        title: "Consensus Mechanism",
        content:
          "Implemented a proof-of-work system where miners compete to find a nonce that produces a block hash below a target difficulty. The difficulty adjusts every 10 blocks based on actual vs target block time — keeping block production roughly consistent regardless of network hash rate changes.",
      },
      {
        title: "Transaction Model",
        content:
          "Chose the UTXO model over account-based because it makes double-spend prevention explicit and auditable. Each transaction consumes one or more unspent outputs and creates new ones. The mempool holds unconfirmed transactions and validates each against the current UTXO set before acceptance.",
      },
      {
        title: "P2P Networking",
        content:
          "Nodes connect to a configurable list of seed peers on startup. From there, peer discovery propagates via a gossip protocol — each node shares its known peers list with new connections. Block and transaction broadcasting uses a flood-fill approach with seen-message deduplication to prevent infinite loops.",
      },
      {
        title: "Wallet & Signing",
        content:
          "Each wallet is an ECDSA keypair. The public key hashes to a wallet address. Transactions are signed with the private key and verified by nodes before entering the mempool. The signing implementation uses the k256 crate — a pure-Rust secp256k1 implementation.",
      },
    ],
    results: [
      "Fully functional blockchain that mines real blocks and validates transactions",
      "Multiple nodes can sync and reach consensus across a local network",
      "Transaction signing and verification working end-to-end",
      "Deep understanding of consensus, networking, and cryptographic primitives gained",
    ],
    challenges: [
      "Chain reorganization when two nodes mine a block simultaneously — solved with a longest-chain rule and reorg detection",
      "Peer sync on node startup — a new node needs to download and validate the entire chain history before participating",
      "Rust's borrow checker requiring careful redesign of the mempool data structure to allow concurrent read access",
    ],
    learnings:
      "Building Nebula made abstract blockchain concepts concrete. The hardest part wasn't the cryptography — it was the networking layer and handling chain reorganizations correctly. Rust's strictness was a feature, not a barrier: it caught race conditions at compile time that would have been nightmarish to debug at runtime.",
  },
  {
    id: "allcan",
    title: "AllCan Platform",
    tagline:
      "Co-founded and led technical development of a multi-role startup platform.",
    description:
      "As technical co-founder of AllCan, I designed the system architecture, led a team, and shipped a multi-role platform from zero to production.",
    tech: ["NestJS", "PostgreSQL", "Next.js", "Docker", "Prisma"],
    techDetails: [
      {
        name: "NestJS",
        reason:
          "Structured, opinionated backend framework — essential for a team environment where consistency matters more than flexibility.",
      },
      {
        name: "Prisma ORM",
        reason:
          "Type-safe database access with automatic migrations. Caught schema errors at development time, not production.",
      },
      {
        name: "PostgreSQL",
        reason:
          "Relational data with complex role relationships needed ACID guarantees and proper foreign key constraints.",
      },
      {
        name: "Next.js",
        reason:
          "App Router gave us server components for fast initial loads and client components where interactivity was needed.",
      },
      {
        name: "Docker",
        reason:
          "Consistent environments across development machines and production. No more works-on-my-machine issues.",
      },
    ],
    category: "fullstack",
    githubUrl: "https://github.com/fewzfewz",
    // image: "/projects/allcan.png",
    featured: true,
    size: "large",
    gradient: "from-violet-500/20 to-pink-500/20",
    status: "live",
    year: "2023 — Present",
    role: "Co-Founder & Technical Lead — Architecture, Backend, DevOps, Team Lead",
    problem:
      "Needed to build a multi-role platform from zero with a small team, no existing codebase, and real users depending on it. The challenge was making architectural decisions early that would not become liabilities as the product grew.",
    approach:
      "Started with a thorough domain modeling session before writing a single line of code. Mapped every user role, their permissions, and the data they own. Built the backend API first with full test coverage on critical paths, then the frontend consuming it. Containerized everything from day one so deployment was never a last-minute scramble.",
    sections: [
      {
        title: "System Architecture",
        content:
          "Chose a monorepo structure with separate NestJS backend and Next.js frontend packages. The backend is organized by domain modules — each feature area is self-contained with its own controller, service, and Prisma queries. This kept the codebase navigable as the team and feature count grew.",
      },
      {
        title: "Role-Based Access Control",
        content:
          "Implemented a custom RBAC system using NestJS guards and decorators. Each route is decorated with the roles that can access it. The auth guard validates the JWT, extracts the user role, and checks against the route's allowed roles. This made adding new roles straightforward without touching existing routes.",
      },
      {
        title: "Team Leadership",
        content:
          "Led a small development team through feature development, code reviews, and debugging sessions. Established code conventions, PR review processes, and a branching strategy early — which prevented the chaos that typically hits small startup teams as complexity grows.",
      },
    ],
    results: [
      "Shipped a production platform serving real users",
      "Zero critical security incidents since launch",
      "Codebase remained maintainable through multiple feature additions",
      "Team of developers onboarded successfully to the architecture",
    ],
    challenges: [
      "Making early architecture decisions that would scale — got some wrong and had to refactor",
      "Balancing feature velocity with code quality under startup pressure",
      "Debugging production issues with limited observability tooling",
    ],
    learnings:
      "Technical leadership is as much about communication as code. The best architecture decision I made was domain modeling before coding. The worst was underestimating how much time production debugging takes without proper logging in place from day one.",
  },
  {
    id: "eduos",
    title: "EduOS — Multi-Tenant School Management SaaS",
    tagline: "Built a production multi-tenant platform powering schools from nursery to university — isolated databases, role-based dashboards, Ethiopian payment rails, and a trilingual portal for students, parents, and staff.",
    description: "Designed and shipped EduOS, a multi-tenant school management SaaS serving the Ethiopian education market. Every registered school gets an auto-provisioned PostgreSQL database with Row-Level Security, a customizable academic structure, and seven integrated portals — admin, teacher, student, parent, accountant, nurse, and superadmin. Covers academics, attendance, finance, library, HR, certificates, and communication with JWT auth, Redis caching, and real-time notifications.",
    tech: [".NET 10", "PostgreSQL", "Next.js 16", "React Native", "TypeScript", "Redis"],
    techDetails: [
      {
        name: ".NET 10 + Clean Architecture",
        reason: "Four-layer clean architecture (Domain, Application, Infrastructure, WebApi) kept concerns isolated across 17 feature modules and a separate Grading module. Repository pattern, mediator-free, with explicit dependency injection wiring — scalable without framework lock-in."
      },
      {
        name: "PostgreSQL 16 + Row-Level Security",
        reason: "Hybrid database strategy — a platform DB for tenants, subscriptions, and feature flags, plus one PostgreSQL database per school. RLS at the connection level enforces tenant isolation even if a query leaks across boundaries. EF Core global query filters provide the application-layer safety net."
      },
      {
        name: "Next.js 16 (App Router)",
        reason: "Dashboard routes grouped by domain (academics, finance, library, HR) with server-side auth via edge middleware. Dynamic `[schoolCode]` routing for multi-tenant URLs, role-gated sidebar navigation, and React Query for API state across 30+ pages."
      },
      {
        name: "React Native + Expo",
        reason: "Cross-platform mobile app for parents and students sharing the same API contract as the web dashboard. Auth tokens and session logic mirror the frontend so users switch devices seamlessly."
      },
      {
        name: "Redis + Hybrid Caching",
        reason: "Per-school database connection strings cached with 30-minute TTL. Avoids re-resolving the tenant-to-database mapping on every request across a fleet of instances."
      },
      {
        name: "TypeScript + C# (full stack)",
        reason: "Shared DTO discipline between a statically typed backend and a typed frontend. Auto-generated API client patterns kept frontend service calls in sync with backend contracts across 18 service modules."
      }
    ],
    category: "saas",
    githubUrl: "",
    featured: true,
    size: "large",
    gradient: "from-blue-500/20 to-violet-500/20",
    status: "live",
    year: "2025 — Present",
    role: "Full-Stack Developer — Architecture, Backend, Frontend, Mobile, DevOps",
    problem: "Ethiopian schools run on spreadsheets, paper registers, and fragmented apps. A nursery, a primary school, and a university each need different academic structures — grade levels, subjects, exam types, grading rules — but share common needs: attendance, fee collection, library, HR, and parent communication. Generic ERPs force schools into rigid molds; single-tenant apps don't scale across institutions.",
    approach: "Designed a two-tier database architecture — a platform database for tenant management and subscriptions, then one PostgreSQL database per school provisioned on registration. Each school's database mirrors the same schema, but data never crosses tenant boundaries (enforced by EF Core global query filters and PostgreSQL RLS). Built the backend in .NET 10 layered as Domain, Application, Infrastructure, and WebApi, with 17 feature modules plus a dedicated Grading module for term-based assessment, GPA calculation, and report cards. The Next.js frontend uses `[schoolCode]` dynamic routing so each school gets its own branded URL space, with role-based navigation mapped to permissions. Mobile apps in React Native cover the parent and student experience. Stripe + Chapa handle payments; Redis caches tenant connection strings; Docker Compose ties it all together for single-command deployment.",
    sections: [
      {
        title: "Multi-Tenant Infrastructure",
        content: "Schools register via a self-service onboarding flow. The platform provisions a dedicated PostgreSQL database, runs all migrations via EF Core, seeds default academic structures (grade levels, subjects, grading rules based on school type), and caches the connection string in Redis. Every API request passes through TenantMiddleware, which resolves the tenant from the URL, header, or subdomain and sets the tenant context. EF Core global query filters auto-scope all queries by TenantId; PostgreSQL RLS via RlsDbConnectionInterceptor provides database-level enforcement as a second layer."
      },
      {
        title: "Role-Based Access & Permissions",
        content: "Seven school-level roles plus platform SuperAdmin, each with granular permission claims mapped at the API and frontend levels. JWT tokens carry user ID, role, tenant ID, school ID, and a comma-separated permission list. The API validates permissions per endpoint via custom authorization policies; the frontend edge middleware parses the session cookie to block unauthorized route access before any React code loads. SuperAdmin impersonation lets platform staff troubleshoot school issues without sharing credentials."
      },
      {
        title: "Academic & Grading Engine",
        content: "The Grading module (separate bounded context with its own DbContext) handles multi-term academic calendars, configurable assessment types with weightages, grade scales and boundaries, and a publish workflow. Teachers record assessments; the system calculates term totals and GPAs automatically. Report cards render with grade history charts via Recharts. The module includes AssessmentLockGuard to prevent edits after publishing, and ClassroomOwnershipGuard so teachers only see their own sections."
      },
      {
        title: "School Operations Suite",
        content: "Beyond academics: attendance with bulk submission and CSV export, section management with auto-assignment and student moves, library with catalog/borrowing/reviews/wishlists, HR with departments/leave/training/performance appraisals/discipline, finance with fee structures/transactions/payment receipts/outstanding balances, certificate template-based issuance, student medical and discipline records, timetable scheduling with substitute management, and targeted announcements. An audit service logs every state change for compliance."
      },
      {
        title: "Trilingual Web & Mobile Portals",
        content: "Locale files support English, Arabic, and Amharic across the dashboard, with school-level locale preference. Parents and students get dedicated portals (web + React Native mobile) to view grades, attendance, timetable, fee status, and announcements — no login required beyond their school code and credentials. The mobile apps share the same API and auth flow as the web dashboard."
      },
      {
        title: "Payment Integrations & Subscription Billing",
        content: "Stripe SDK handles international card payments on the frontend; Chapa integration runs on the backend for Ethiopian local payments (telebirr, bank transfer). Schools collect tuition via fee structures. The platform itself monetizes via subscription plans with feature flags — schools on lower tiers lose access to advanced modules (grading, library, HR) when their plan expires, enforced by LicenseMiddleware."
      }
    ],
    results: [
      "Multi-tenant platform ready for production deployment with Docker Compose",
      "Auto-provisioning: each registered school gets an isolated PostgreSQL database with full schema and seed data",
      "35+ EF Core migrations covering the platform schema and 51 domain entities",
      "30+ dashboard pages across admin, superadmin, student, and parent portals",
      "React Native mobile apps for parent and student with shared API contract",
      "Stripe + Chapa dual payment integration for Ethiopian and international transactions",
      "Row-Level Security enforced at the PostgreSQL connection level across tenant databases"
    ],
    challenges: [
      "Hybrid database architecture (platform DB + per-school DBs) added complexity in tenant resolution and connection management — solved with Redis-backed connection string caching and a DatabaseProvisioner that runs migrations on each school database at startup",
      "Keeping 7 roles and dozens of permissions in sync between .NET authorization policies and Next.js route guards required a shared permission manifest and edge middleware that validates access before page load",
      "Grading workflows (terms, weightages, grade scales, publish locking) are inherently stateful — the AssessmentLockGuard and ClassroomOwnershipGuard pattern emerged after an early beta where teachers accidentally overwrote published grades",
      "Multi-tenancy debugging is hard — RLS + global query filters + middleware make it nearly impossible for a query to leak, but diagnosing a missing result often means checking all three layers",
      "No formal monorepo tooling — apps/frontend, apps/mobile, apps/backend grew independently. Shared DTOs live in packages/shared but keeping them in sync across C# and TypeScript boundaries is manual"
    ],
    learnings: "A hybrid database model (platform + per-tenant DBs) gives stronger isolation than shared-schema multi-tenancy, but the operational cost of running 50 databases vs. 50 schemas in one DB is real — automated provisioning and backup tooling are non-negotiable. Clean Architecture with explicit module boundaries paid off as the feature set grew past 15 modules; the Grading module could be developed and tested independently. The biggest unlock was the edge middleware auth pattern: blocking unauthorized routes before React hydration means school staff never see a flash of a forbidden page, and the middleware code stays under 100 lines."
  },
  {
    id: "factory-mgmt",
    title: "Factory Management System",
    tagline:
      "Enterprise textile factory system covering 11 roles and 23 functional areas.",
    description:
      "Final year project — a full enterprise factory management system with production tracking, HR, inventory, and quality control.",
    tech: ["NestJS", "Next.js", "Prisma", "PostgreSQL", "JWT", "Tailwind"],
    techDetails: [
      {
        name: "NestJS",
        reason:
          "Enterprise-scale feature count required NestJS's module system to keep 23 functional areas organized and independent.",
      },
      {
        name: "Next.js App Router",
        reason:
          "Used server components for data-heavy reporting dashboards — no client-side data fetching needed for read-heavy pages.",
      },
      {
        name: "Prisma",
        reason:
          "A factory domain has deeply relational data — machines, workers, production runs, quality checks all interconnected.",
      },
      {
        name: "JWT Cookies",
        reason:
          "HttpOnly cookies for session management — more secure than localStorage for an enterprise environment.",
      },
      {
        name: "Tailwind CSS",
        reason:
          "Rapid UI development across 11 different role dashboards without writing custom CSS for each.",
      },
    ],
    category: "systems",
    githubUrl: "https://github.com/fewzfewz",
    image: "/projects/factory-mgmt.png",
    featured: false,
    size: "medium",
    gradient: "from-orange-500/20 to-yellow-500/20",
    status: "completed",
    year: "2024",
    role: "Solo Engineer — Final Year Project",
    problem:
      "Textile factories in Ethiopia rely heavily on manual record-keeping for production tracking, worker management, inventory, and quality control. This creates data gaps, reporting delays, and no visibility into production efficiency.",
    approach:
      "Started with a thorough requirements analysis covering all 11 stakeholder roles. Designed a unified data model where production runs connect workers, machines, materials, and quality outcomes in a single record. Built backend APIs for all 23 functional areas before touching the frontend.",
    sections: [
      {
        title: "Production Tracking",
        content:
          "Each production run is tracked from raw material input to finished goods output. Workers log their output at each production stage. Supervisors can see real-time production progress against daily targets. Quality control checkpoints are embedded in the production run workflow — a batch cannot advance to the next stage without passing the current stage's quality check.",
      },
      {
        title: "11-Role Access System",
        content:
          "From factory owner to floor worker, each role sees a completely different interface. The owner gets high-level production and financial dashboards. The floor supervisor gets worker assignment and production progress tools. HR manages attendance and payroll. The warehouse manager handles inventory. All sharing a single backend with role-gated routes.",
      },
      {
        title: "Reporting & Analytics",
        content:
          "Built a reporting module that aggregates production data into daily, weekly, and monthly summaries. Reports cover production efficiency, defect rates by production stage, worker output, and inventory consumption. All reports are exportable — a key requirement from the factory stakeholder interviews.",
      },
    ],
    results: [
      "Complete system covering all 23 functional requirements",
      "11 user roles implemented with distinct dashboards and permissions",
      "Production tracking from raw material to finished goods",
      "Reporting module with exportable daily, weekly, monthly summaries",
    ],
    challenges: [
      "Modeling 23 functional areas without creating a tangled data model",
      "Quality control checkpoints required a state machine approach for production run stages",
      "Generating aggregate reports efficiently without full table scans on large datasets",
    ],
    learnings:
      "This project taught me that requirements analysis is as important as implementation. Spending two weeks mapping all 11 roles and their workflows before writing code prevented major rework later. The state machine pattern for production stages was the most elegant solution I found to a genuinely hard modeling problem.",
  },
];

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}

export function getRelatedProjects(id: string, count = 2): Project[] {
  const current = getProjectById(id);
  if (!current) return [];
  return projects
    .filter((p) => p.id !== id && p.category === current.category)
    .slice(0, count);
}
