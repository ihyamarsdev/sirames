# Project Requirements Document (PRD)

## 1. Project Overview

`codeguide-starter` is a full-stack web application starter template built on Next.js. It provides developers with a pre-integrated foundation that includes user authentication, database connectivity, a modern UI, and deployment tooling. By offering these essentials out of the box, it drastically cuts down the initial setup time for new projects and enforces best practices around code organization, type safety, and developer workflow.

The goal is to help teams and solo developers spin up a maintainable, secure, and deployable Next.js app in minutes rather than days. Success for this project means that a developer can clone the repo, follow minimal setup steps, and immediately have a working sign-up/sign-in flow, a protected dashboard, and styling theming—all ready for customization and feature expansion.

## 2. In-Scope vs. Out-of-Scope

**In-Scope (Version 1.0)**
- Full user authentication (sign-up, sign-in, sign-out) powered by Better Auth
- Protected dashboard route showing sample data from a static JSON file
- PostgreSQL database integration using Drizzle ORM for type-safe queries
- Basic UI scaffold with Tailwind CSS v4 and shadcn/ui components
- Theme toggle (light/dark mode) via next-themes
- Docker setup (Dockerfile and docker-compose) for local development and database
- Env file template (`.env.example`) for required secrets and connection strings
- Deployment recommendation and minimal config for Vercel

**Out-of-Scope (Planned for Later Phases)**
- Automated testing (unit, integration, end-to-end)
- Real-world data endpoints for the dashboard (beyond static JSON)
- CI/CD pipeline configuration (GitHub Actions, etc.)
- Advanced access controls (roles/permissions beyond basic auth)
- Multi-tenant or organization support
- Analytics, logging, or monitoring integrations
- Third-party payment or external API integrations

## 3. User Flow

A new visitor lands on the homepage and immediately sees options to **Sign Up** or **Sign In**. Clicking either button takes them to a form page where they enter their email and password. Upon submission, the form calls the unified `/api/auth` route, which uses Better Auth to validate and create a session. If authentication fails, the user sees a clear error message explaining the issue (e.g., invalid credentials or missing fields).

Once the user successfully logs in or registers, they are redirected to the `/dashboard` route. There, they see a consistent layout with a header, a sidebar for navigation, and a main content area displaying sample data from `data.json`. From the header, they can toggle between light and dark themes or click a **Sign Out** button, which ends their session and returns them to the sign-in page.

## 4. Core Features

- **Authentication Module**: Unified API endpoint (`app/api/auth/[...all]/route.ts`) handling sign-up, sign-in, and sign-out via Better Auth
- **Protected Routes**: Middleware or server-side checks to restrict `/dashboard` to authenticated users only
- **Dashboard Layout**: Custom layout with header and sidebar (`app/dashboard/layout.tsx`) for consistent navigation
- **Static Data Display**: Sample JSON data (`app/dashboard/data.json`) rendered in the dashboard page
- **Theme Toggle**: Light/dark mode switch using `next-themes` and persisted via cookie
- **Database Layer**: Drizzle ORM setup (`db/index.ts`, `db/schema/auth.ts`) for PostgreSQL interaction
- **UI Library**: Tailwind CSS utilities combined with shadcn/ui headless components for rapid styling
- **Containerization**: Docker and Docker Compose files to run both the Next.js app and Postgres locally
- **Environment Configuration**: `.env.example` template for secure handling of secrets and connection strings

## 5. Tech Stack & Tools

- **Frontend**: Next.js (App Router), React, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui (headless Radix UI components)
- **Authentication**: Better Auth (client and server integration)
- **Database & ORM**: PostgreSQL, Drizzle ORM (type-safe database queries)
- **Theming**: next-themes (persistent light/dark mode)
- **Containerization**: Docker, Docker Compose
- **Deployment**: Vercel (recommended target for serverless hosting)
- **Utilities**: clsx + tailwind-merge (`cn()` helper), environment variables via `process.env`
- **IDE Recommendations**: VS Code with ESLint, Prettier, Tailwind CSS IntelliSense

## 6. Non-Functional Requirements

- **Performance**: Initial page load under 2 seconds on a cold cache; SSR for dashboard layout
- **Security**: 
  • Secure storage of secrets in environment variables
  • HTTPS enforcement in production
  • Basic rate limiting on authentication endpoints (future enhancement)
  • OWASP Top 10 awareness in API design
- **Scalability**: Application structure must allow easy addition of new routes and database tables
- **Usability**: 
  • Fully responsive design for mobile and desktop
  • Accessible components (ARIA attributes where needed)
  • Clear error feedback on forms
- **Maintainability**: 
  • 100% TypeScript coverage
  • Consistent code formatting (Prettier, ESLint)
- **Reliability**: Dockerized environment to reduce "works on my machine" issues

## 7. Constraints & Assumptions

- PostgreSQL instance will be available locally via Docker or in hosting environment
- Better Auth service is accessible and API keys/secrets are set in `.env`
- Node.js v18+ and Docker v20+ are installed on developer machines
- No support for legacy browsers (targeting evergreen browsers only)
- Vercel is assumed as the deployment platform (alternate hosts require minor config)
- Static JSON data in the dashboard is a placeholder; real data integration comes later

## 8. Known Issues & Potential Pitfalls

- **Static vs. Dynamic Data**: Dashboard uses static JSON. Moving to real database queries will require adding new Drizzle schemas and updating fetch logic. Plan for migrations.
- **Theme FOUC**: Flash of unstyled content when switching themes can occur. Mitigate by server-rendering theme preference or using a small inline script in `app/layout.tsx`.
- **Environment Misconfiguration**: Missing or misnamed env variables will break auth or DB connections. Include a validation script or startup check.
- **Docker Networking**: Developers may see connection timeouts if Docker Compose isn’t properly started. Document `docker-compose up` sequence clearly.
- **Rate Limits**: Better Auth plans may impose rate limits on auth API calls. Monitor usage in high-traffic scenarios and add retry/backoff logic.
- **Codegen Drift**: shadcn/ui components are generated; manual edits might be overwritten on re-generation. Keep custom changes in wrapper components.

---

This document fully describes the current scope, user journey, features, and technical boundaries of the `codeguide-starter` project. It serves as the single source of truth for all subsequent technical guides and detailed architecture documents.