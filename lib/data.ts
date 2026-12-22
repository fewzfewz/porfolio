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
    liveUrl: "https://sururqurancenter.com/",
    githubUrl: "https://github.com/allcantech/Al-Ferid-hifz",
    image: "/projects/surur-site.png",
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
    tagline: "A Rust layer-1 devnet with stake-weighted BFT consensus, EVM execution, and post-quantum signatures.",
    description: "Built Nebula as a sovereign layer-1 blockchain: a Tendermint-style BFT engine, libp2p networking, RocksDB state, revm EVM execution, staking and governance, a bridge prototype, and developer-facing wallet, explorer, RPC, and SDK tooling. It remains a pre-mainnet devnet without an external security audit.",
    tech: ["Rust", "BFT Consensus", "revm EVM", "libp2p", "RocksDB", "ML-DSA-65"],
    techDetails: [
      { name: "Rust + Tokio", reason: "The node, consensus, networking, and execution layers are written in Rust; Tokio coordinates asynchronous node work." },
      { name: "Stake-weighted BFT", reason: "A Tendermint-style propose, prevote, and precommit engine finalizes blocks with more than two thirds of validator stake." },
      { name: "revm EVM", reason: "Ethereum-compatible contract execution uses revm alongside native transfers and an account-based ledger." },
      { name: "libp2p + RocksDB", reason: "Gossipsub carries consensus messages and transactions; RocksDB persists chain state and blocks." },
      { name: "ML-DSA-65 + ML-KEM-768", reason: "Post-quantum signatures protect chain messages, while ML-KEM secures peer key agreement in the current design." },
    ],
    category: "blockchain",
    liveUrl: "https://nebulafrontend.vercel.app/",
    image: "/projects/nebula-site.png",
    githubUrl: "https://github.com/fewzfewz/scratchBlockchain",
    featured: true,
    size: "large",
    gradient: "from-cyan-500/20 to-violet-500/20",
    status: "in-progress",
    year: "2023 — Present",
    role: "Solo Engineer — Architecture, Implementation, Research",
    problem: "A chain is more than block production: validators must agree on one state transition, recover after failures, reject invalid traffic, and expose usable developer tools. I built Nebula to work through those protocol and product problems end to end.",
    approach: "Separated consensus, execution, networking, storage, RPC, and frontend concerns in a Rust workspace. The running node is a monolithic layer-1: every validator executes and stores blocks. Iterated with multi-node simulations, local validator clusters, load tests, and a security review; the project remains pre-mainnet until long-running public testing and an external audit are complete.",
    sections: [
      { title: "Consensus & Finality", content: "Stake-weighted proposers enter Tendermint-style propose, prevote, and precommit rounds. Blocks carry commit certificates, validators persist a signing watermark before broadcasting, and sync validates certificates against trusted validator sets. Multi-node simulations exercise partitions, restarts, and equivocation." },
      { title: "Execution & State", content: "The account-based ledger runs native transfers and revm EVM contracts. Block execution stages state changes atomically, validates roots and gas accounting, and stores chain data in RocksDB. Staking, delegation, governance, and an EIP-1559-style fee model sit on the same state transition." },
      { title: "Network & Recovery", content: "libp2p Gossipsub distributes transactions and consensus messages with peer scoring and validation before forwarding. Node synchronization verifies block links and certificates; checkpoint and snapshot tooling helps new nodes recover without replaying every historical block." },
      { title: "Post-Quantum Security", content: "ML-DSA-65 signatures are used for transactions and consensus messages, and ML-KEM-768 protects peer key agreement. The Ethereum bridge still has a trusted relayer model and classical contracts, so this is not a claim of complete end-to-end post-quantum security." },
      { title: "Developer Surface", content: "The React frontend includes a wallet, block explorer, staking, governance, faucet, bridge, and contract tools. JSON-RPC, OpenAPI docs, and JavaScript and Python SDKs make the local devnet accessible to applications." },
    ],
    results: [
      "Working local multi-validator devnet with BFT finality and synchronized state roots",
      "EVM contract deployment and native transfers exposed through RPC and a web app",
      "Wallet, explorer, bridge prototype, staking, governance, SDKs, and developer docs",
      "Pre-mainnet research system; no external audit or real-value production deployment",
    ],
    challenges: [
      "Consensus safety across partitions and restarts required persisted signing state and multi-node simulation",
      "Keeping EVM and native execution on one canonical ledger exposed state-root and balance bugs during devnet testing",
      "Bridge custody and relayer trust remain sensitive; the code needs external review before handling real value",
    ],
    learnings: "A protocol is only as credible as its failure testing. Multi-node runs and an adversarial review found issues that a happy-path single node could not reveal. The next milestone is a sustained public testnet and an independent security audit.",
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
    liveUrl: "https://allcandevcenter.com/",
    image: "/projects/allcan-site.png",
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
      "Role-based access and authenticated API flows",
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
    title: "EduOS — Multi-School Management System",
    tagline: "One operating system for many schools: isolated data, connected role workspaces, digital exams, and local school operations.",
    description: "Built a multi-school management platform for Ethiopian education with a live web app and an in-development React Native / Expo mobile app. Each school is provisioned with a dedicated PostgreSQL database; the system connects admissions, academics, digital exams, early years, finance, HR, messaging, and campus operations across role-specific experiences.",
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
        reason: "In-development mobile app with school login, role-aware home screens, teacher attendance, student and parent views, and focused staff utilities. It shares the web platform's API."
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
    liveUrl: "https://multi-school-management-system-tawny.vercel.app/",
    image: "/projects/eduos-site.png",
    githubUrl: "",
    featured: true,
    size: "large",
    gradient: "from-blue-500/20 to-violet-500/20",
    status: "in-progress",
    year: "2025 — Present",
    role: "Full-Stack Developer — Architecture, Backend, Frontend, Mobile, DevOps",
    problem: "Ethiopian schools run on spreadsheets, paper registers, and fragmented apps. A nursery, a primary school, and a university each need different academic structures — grade levels, subjects, exam types, grading rules — but share common needs: attendance, fee collection, library, HR, and parent communication. Generic ERPs force schools into rigid molds; single-tenant apps don't scale across institutions.",
    approach: "Designed a two-tier database architecture — a platform database for tenant management and subscriptions, then one PostgreSQL database per school provisioned on registration. Each school's database mirrors the same schema, but data never crosses tenant boundaries (enforced by EF Core global query filters and PostgreSQL RLS). Built the backend in .NET 10 layered as Domain, Application, Infrastructure, and WebApi, with 17 feature modules plus a dedicated Grading module for term-based assessment, GPA calculation, and report cards. The Next.js frontend uses `[schoolCode]` dynamic routing so each school gets its own branded URL space, with role-based navigation mapped to permissions. An in-development React Native / Expo app extends school login and role-aware workflows to mobile. Stripe + Chapa handle payments; Redis caches tenant connection strings; Docker Compose ties it all together for single-command deployment.",
    sections: [
      { title: "Digital Exams & Lab Check-in", content: "Teachers build MCQ and short-answer papers, assign an exam to multiple sections, set availability windows and timers, and review written responses. MCQs auto-grade; approved results sync to the gradebook. A short-lived lab code lets students take exams on shared school computers without leaving a personal session on the kiosk." },
      { title: "Early Years & Family Diary", content: "The kindergarten workflow records milestones, observations, daily diaries, care logs, funded hours, and staff-to-child ratios. Families can follow and comment on parent-visible diary entries, while staff prepare two-year checks and profile reports." },
      { title: "Real-Time School Messaging", content: "SignalR-backed chats, groups, channels, section conversations, attachments, reactions, presence, typing indicators, and read receipts connect staff, students, and parents inside their school context." },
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
        content: "The web dashboard supports school-specific routes and role workspaces, with locale files for English, Arabic, and Amharic. The separate React Native / Expo app is under development: it has school login, a role-aware home, teacher attendance, student and parent views, notifications, and focused Finance, Clinic, and Staff utilities. Attendance can queue in SQLite for later sync; release builds and full translation are still pending."
      },
      {
        title: "Payment Integrations & Subscription Billing",
        content: "Stripe SDK handles international card payments on the frontend; Chapa integration runs on the backend for Ethiopian local payments (telebirr, bank transfer). Schools collect tuition via fee structures. The platform itself monetizes via subscription plans with feature flags — schools on lower tiers lose access to advanced modules (grading, library, HR) when their plan expires, enforced by LicenseMiddleware."
      }
    ],
    results: [
      "Multi-school MVP with Docker Compose deployment tooling and role-specific workspaces",
      "Auto-provisioning: each registered school gets an isolated PostgreSQL database with full schema and seed data",
      "35+ EF Core migrations covering the platform schema and 51 domain entities",
      "30+ dashboard pages across admin, superadmin, student, and parent portals",
      "In-development React Native / Expo app with teacher, student, parent, and staff workflows",
      "Local payment, invoicing, subscription plans, and payroll workflows",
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
