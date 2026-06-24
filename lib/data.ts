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
  category: "blockchain" | "fullstack" | "systems";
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
    status: "completed",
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
    image: "/projects/allcan.png",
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
    id: "school-mgmt",
    title: "School Management System",
    tagline:
      "Multi-tenant platform for schools with 8+ distinct user roles.",
    description:
      "A complex multi-tenant school management system built with NestJS and Prisma covering student registration, parent linking, and role-based workflows.",
    tech: ["NestJS", "Prisma", "PostgreSQL", "Next.js", "JWT", "RBAC"],
    techDetails: [
      {
        name: "NestJS",
        reason:
          "Module system maps naturally to school domain boundaries — HR, Registrar, Finance each become isolated modules.",
      },
      {
        name: "Prisma",
        reason:
          "Complex relational data — students linked to parents, enrolled in classes, assigned to teachers — needed type-safe queries.",
      },
      {
        name: "JWT + Cookies",
        reason:
          "HttpOnly cookie-based JWT for security — prevents XSS token theft that localStorage-based auth is vulnerable to.",
      },
      {
        name: "RBAC",
        reason:
          "8 distinct roles with different permissions required a systematic access control approach, not ad-hoc if statements.",
      },
      {
        name: "Next.js App Router",
        reason:
          "Server components for data-heavy admin dashboards, client components for interactive forms and real-time updates.",
      },
    ],
    category: "fullstack",
    githubUrl: "https://github.com/fewzfewz",
    image: "/projects/school-mgmt.png",
    featured: true,
    size: "medium",
    gradient: "from-emerald-500/20 to-cyan-500/20",
    status: "in-progress",
    year: "2024 — Present",
    role: "Solo Full-Stack Engineer — Architecture, Backend, Frontend, Database Design",
    problem:
      "School administration involves deeply interconnected workflows across multiple departments — HR manages staff, Registrar manages students, Finance manages fees, teachers manage grades. Most school systems either oversimplify these relationships or create data silos between departments.",
    approach:
      "Modeled the entire school domain before starting — every entity, relationship, and workflow mapped on paper first. Built a multi-tenant architecture so the same system can serve multiple schools with complete data isolation. Each role gets a tailored interface showing only what they need.",
    sections: [
      {
        title: "Multi-Tenant Architecture",
        content:
          "Each school is a tenant with completely isolated data. Tenant context is injected at the request level via a NestJS middleware that reads the subdomain or tenant ID from the JWT. Every Prisma query is automatically scoped to the current tenant — no cross-tenant data leakage is possible by design.",
      },
      {
        title: "Student & Parent Registration Flow",
        content:
          "HR registers a student and generates temporary credentials. The student uses these to log in and complete their profile. Parents are then linked via an invitation system — HR generates a parent invite code tied to the student record. The parent registers using that code, and the link is established. Temporary credentials expire after first use.",
      },
      {
        title: "Role-Based Dashboards",
        content:
          "Each of the 8 roles gets a completely different dashboard experience built from shared components but with role-specific data and actions. The Registrar sees enrollment pipelines. HR sees staff records and onboarding. A student sees their schedule and grades. Navigation itself is role-aware — menu items are generated from the authenticated user's role permissions.",
      },
    ],
    results: [
      "8 fully functional user roles with isolated permissions and dashboards",
      "Student-parent account linking system working end-to-end",
      "Temporary credential generation and expiry system implemented",
      "Multi-tenant data isolation verified across school boundaries",
    ],
    challenges: [
      "Designing a permission system flexible enough for 8 roles without becoming unmaintainable",
      "The student-parent linking flow required careful state management across multiple steps",
      "Multi-tenant query scoping required a custom Prisma middleware to apply tenant filters globally",
    ],
    learnings:
      "Complex role systems need to be designed at the data model level, not bolted on afterward. The biggest win was modeling tenant isolation in the Prisma schema from day one — adding it later would have required rewriting every query in the codebase.",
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
  {
    id: "ecommerce",
    title: "Multi-Tenant E-Commerce",
    tagline:
      "A multi-vendor e-commerce platform with complete vendor isolation.",
    description:
      "Multi-tenant e-commerce backend supporting multiple vendors with isolated catalogs, order management, and payment processing.",
    tech: ["NestJS", "Prisma", "PostgreSQL", "Next.js", "Stripe"],
    techDetails: [
      {
        name: "NestJS",
        reason:
          "Vendor isolation logic needed to be applied consistently across every route — NestJS guards made this systematic.",
      },
      {
        name: "Stripe",
        reason:
          "Handles payment complexity — card processing, refunds, and webhook events — so the application layer stays focused on business logic.",
      },
      {
        name: "Prisma",
        reason:
          "Vendor-scoped queries needed to be enforced at the ORM level to prevent data leakage between vendor accounts.",
      },
      {
        name: "PostgreSQL",
        reason:
          "Order data requires ACID transactions — a payment and order creation must succeed or fail together, never partially.",
      },
      {
        name: "Next.js",
        reason:
          "Storefront pages are mostly static with dynamic product data — Next.js ISR kept pages fast without rebuilding on every request.",
      },
    ],
    category: "fullstack",
    githubUrl: "https://github.com/fewzfewz",
    image: "/projects/ecommerce.png",
    featured: false,
    size: "small",
    gradient: "from-blue-500/20 to-cyan-500/20",
    status: "completed",
    year: "2023",
    role: "Solo Full-Stack Engineer",
    problem:
      "Building an e-commerce platform where multiple vendors can sell independently under one roof — each with their own product catalog, orders, and analytics — without any vendor being able to see or affect another vendor's data.",
    approach:
      "Vendor isolation was the architectural priority. Every database query is scoped to the authenticated vendor's ID. Stripe Connect handles payment routing so vendor payouts are automatic. The storefront is a separate Next.js app consuming the backend API — clean separation between vendor admin and customer-facing interfaces.",
    sections: [
      {
        title: "Vendor Isolation",
        content:
          "Each vendor account has a unique ID that is embedded in their JWT. A NestJS guard extracts this vendor ID and attaches it to every request. Every service method that touches vendor data accepts the vendor ID as a mandatory parameter — making it structurally impossible to query another vendor's data accidentally.",
      },
      {
        title: "Order Management",
        content:
          "Orders are created in a database transaction that simultaneously reduces inventory, creates the order record, and initiates the Stripe payment intent. If any step fails, the entire transaction rolls back. This prevents the classic e-commerce bug of charging a customer for an item that is out of stock.",
      },
      {
        title: "Storefront & Catalog",
        content:
          "Product catalog pages use Next.js Incremental Static Regeneration — pages are pre-built at deploy time and regenerated in the background when product data changes. This keeps storefront pages fast for customers without requiring a full rebuild on every product update.",
      },
    ],
    results: [
      "Multi-vendor platform with complete data isolation between vendors",
      "Order creation with atomic inventory deduction and payment initiation",
      "Stripe payment integration with webhook handling for order status updates",
      "ISR-powered storefront with fast page loads",
    ],
    challenges: [
      "Stripe Connect setup for automatic vendor payouts was more complex than standard Stripe integration",
      "Atomic order creation required careful Prisma transaction design",
      "ISR cache invalidation when a vendor updates their product catalog",
    ],
    learnings:
      "Data isolation in multi-tenant systems needs to be enforced at every layer — the guard, the service, and the ORM query. Relying on any single layer to enforce it is a security risk. Defense in depth applies to data access, not just authentication.",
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
