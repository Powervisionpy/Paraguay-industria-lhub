# Overview

Paraguay Industrial Hub is a lead-generation landing page targeting international industrial investors interested in establishing operations in Paraguay. The site features a cinematic hero section with parallax video, informational content about Paraguay's competitive advantages (tax rates, energy costs, demographics), and a multi-step "Smart Quiz" qualification form that captures detailed investment profiles and stores them as leads in a PostgreSQL database.

The content is bilingual (English headings with Spanish-language detail sections) and targets high-complexity enterprises from countries like Korea and Germany considering nearshoring, greenfield plants, or logistics hubs in the Mercosur region.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend

- **Framework**: React 18 with TypeScript, bundled by Vite
- **Routing**: Wouter (lightweight client-side router) with two main pages: Home (`/`) and ParaguayInfo (`/paraguay-info`)
- **Styling**: Tailwind CSS with CSS variables for an industrial minimalist theme (steel blue, cement grey, sharp corners). Shadcn/ui component library (new-york style) provides the full UI primitive set
- **Animations**: Framer Motion for parallax scroll effects on the hero video and step transitions in the SmartQuiz form
- **Form Management**: React Hook Form with Zod resolver for the 4-step lead qualification wizard (SmartQuiz component)
- **Data Fetching**: TanStack React Query with a custom mutation hook (`useCreateLead`) for form submission
- **Fonts**: Inter (body) and Oswald (display), loaded from Google Fonts
- **Path aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`, `@assets/` maps to `attached_assets/`

## Backend

- **Runtime**: Node.js with Express 5
- **Language**: TypeScript, executed via tsx in development
- **API Structure**: Single REST endpoint `POST /api/leads` defined in a shared route contract (`shared/routes.ts`)
- **Validation**: Zod schemas shared between client and server. The insert schema is auto-generated from the Drizzle table definition via `drizzle-zod`
- **Email**: Currently mocked with console.log — designed to send a "Project Assessment" auto-response email on lead creation
- **Dev Server**: Vite dev server runs as middleware inside Express during development (see `server/vite.ts`), with HMR over the same HTTP server
- **Production Build**: Vite builds the client to `dist/public/`, esbuild bundles the server to `dist/index.cjs`

## Shared Layer

- `shared/schema.ts` — Drizzle ORM table definitions and Zod insert schemas
- `shared/routes.ts` — Type-safe API route contracts (path, method, input/output schemas) used by both client and server

## Database

- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Driver**: `pg` (node-postgres) Pool connection
- **Schema**: Single `leads` table with fields for investment profile, technical requirements, fiscal preferences, timeline, and contact authority validation
- **Migrations**: Managed via `drizzle-kit push` (schema-push approach, no migration files tracked)
- **Connection**: Requires `DATABASE_URL` environment variable

## Data Model — `leads` table

| Column | Type | Description |
|--------|------|-------------|
| id | serial PK | Auto-incrementing ID |
| capitalOrigin | text | Country of capital origin |
| projectType | text | Greenfield / Nearshoring / Logistics Hub |
| sector | text | Pharma / Machinery / Plastics / Food / Tech |
| certifications | text (nullable) | GMP, ISO, etc. |
| powerRequirement | text | Low / Medium / High |
| surfaceArea | text | Square meters needed |
| fiscalRegime | text | Maquila / 60-90 / Free Zone |
| investmentRange | text | USD range |
| timeline | text | Immediate / 6-12m / Exploratory |
| role | text | CEO, CFO, Director, etc. |
| linkedInUrl | text | Corporate LinkedIn (spam filter) |
| email | text | Contact email |
| name | text | Contact name |
| createdAt | timestamp | Auto-set on creation |

# External Dependencies

- **PostgreSQL**: Required database, connected via `DATABASE_URL` environment variable. Uses `pg` driver with Drizzle ORM
- **Google Fonts**: Inter and Oswald loaded via CDN link in `index.html` and CSS import
- **Replit Plugins** (dev only): `@replit/vite-plugin-runtime-error-modal`, `@replit/vite-plugin-cartographer`, `@replit/vite-plugin-dev-banner` — only active in non-production Replit environments
- **Video Asset**: Hero background video stored locally in `attached_assets/` directory
- **No external email service yet**: Email sending is mocked in `server/routes.ts` with console.log — ready to be replaced with Nodemailer or similar (nodemailer is listed as a build dependency)
- **No authentication**: The site is publicly accessible; the SmartQuiz form requires LinkedIn URL as a spam-prevention measure