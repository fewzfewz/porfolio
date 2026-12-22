# Fewzan Abdulkerim — Portfolio

Personal portfolio and case study site built with **Next.js 16**, **Tailwind CSS v4**, and **Framer Motion**.

## Sections

- **Hero** — Interactive terminal, introduction, and project links
- **Workbench** — Interactive CC0 laptop model showing a developer workspace
- **About** — Bio, areas of focus, GitHub/LinkedIn links
- **Projects** — Filterable grid with 5 case studies, per-project detail pages
- **Skills** — Domain cards (Backend, Blockchain, Frontend, Infrastructure)
- **Experience** — Timeline with expandable entries
- **Contact** — Form with react-hook-form + zod validation, emailjs integration

## Interactive Features

- **Custom Cursor** — Two-layer dot + ring with `mix-blend-mode: difference`, hover/click/text states, label system (auto-disabled on touch)
- **Command Palette** — `Ctrl+K` / `Cmd+K` palette with 13 commands (navigation, social, actions, theme toggle), fuzzy filter, keyboard navigation
- **Page Transitions** — Fade + slide-up on route change
- **Scroll Progress** — Spring-animated 2px gradient bar
- **Dark/Light Mode** — System-aware with `next-themes`, `attribute="class"`, default dark

## Case Studies

Each project page (`/projects/[id]`) includes:

| Project | Stack |
|---|---|
| **EduOS — Multi-Tenant School Management** | .NET 10, PostgreSQL, Next.js, React Native, Redis |
| **AlFerid — Hifz & School Management** | Express, MySQL, Next.js, Socket.io |
| **Nebula Blockchain** | Rust, BFT, revm EVM, libp2p, RocksDB |
| **AllCan Platform** | NestJS, PostgreSQL, Next.js, Docker |
| **Factory Management System** | NestJS, Next.js, Prisma, 11 roles |

EduOS, Nebula, AllCan, and AlFerid use captures of their live public sites. Source URLs and the capture date are recorded in [`public/projects/SOURCE.md`](public/projects/SOURCE.md). The AlFerid deployment is shown through Surur Quran Center.

Case study layout: hero block → problem → approach → technical breakdown → challenges → results → learnings → sticky sidebar with tech stack + links → related projects.

## Tech Stack

- **Framework** — Next.js 16.2.9 (App Router, Turbopack)
- **Styling** — Tailwind CSS v4 (`@theme` directives, no JS config)
- **Animation** — Framer Motion 12 (scroll, layout, spring, staggered)
- **UI** — shadcn/ui (base-nova), lucide-react (icons)
- **Forms** — react-hook-form + zod
- **Email** — @emailjs/browser
- **Theme** — next-themes (class-based dark mode)
- **3D** — Three.js with the CC0 Prop Commons laptop model, keyboard details, and a VS Code style screen
- **Fonts** — Inter, Space Grotesk, Fraunces, and IBM Plex Mono via Google Fonts CSS import

## Getting Started

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
bun run build
```

Project pages are statically generated with `generateStaticParams`. The OG image uses edge runtime.

## Project Structure

```
app/
├── globals.css          # Tailwind v4 theme, utilities, CSS variables
├── layout.tsx           # Server layout with metadata export
├── sitemap.ts           # Auto-generated sitemap.xml
├── robots.ts            # Auto-generated robots.txt
├── opengraph-image.tsx  # Dynamic OG image (edge runtime)
├── projects/[id]/
│   ├── page.tsx         # Dynamic project detail page
│   └── not-found.tsx    # 404 for unknown projects
components/
├── ClientLayout.tsx     # Client wrapper (cursor, palette, navbar, etc.)
├── layout/              # Navbar, Footer
├── sections/            # Hero, Workbench, About, Projects, Skills, Experience, Contact, ProjectDetail
└── ui/                  # CustomCursor, CommandPalette, WorkstationModel, PageTransition, ScrollProgress
lib/
├── data.ts              # Project type definitions + 5 case studies
└── utils.ts             # cn() helper
hooks/
└── useSmoothScroll.ts   # Scroll-to hook with navbar offset
```

## Environment Variables (optional)

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
```

Only needed for contact form email submission.

## Deployment

Tested on Vercel. Compatible with all Next.js hosting platforms. No special configuration required.
