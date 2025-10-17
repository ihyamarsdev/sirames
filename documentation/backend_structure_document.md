# Backend Structure Document

## 1. Backend Architecture

This project uses a modern, full-stack approach built on Next.js (App Router) and TypeScript. It follows these guiding principles:

• Single Framework for UI and API: Next.js provides both front-end pages and serverless API routes in one codebase.  
• Server-Side Rendering & Static Generation: Some pages are rendered on the server for performance and SEO, while others can be pre-built at deploy time.  
• Modular and Feature-Based Folder Layout: Each feature (authentication, dashboard, etc.) lives in its own folder under `app/`, promoting clarity and faster onboarding.  
• Type Safety Throughout: TypeScript and Drizzle ORM ensure data shapes are known at compile time, reducing runtime errors.  

How it supports project goals:

• Scalability: Serverless functions on Vercel automatically scale based on traffic.  
• Maintainability: Clear separation into `app/`, `components/`, `lib/`, and `db/` makes it easy to find and update logic.  
• Performance:  
  – Server components reduce client-side JavaScript.  
  – Tailwind CSS and shadcn/ui produce lightweight, optimized styles.  
  – Vercel’s edge network and CDN serve assets globally.

## 2. Database Management

• Database Type: Relational (SQL)
• System: PostgreSQL
• ORM: Drizzle ORM (type-safe, minimal overhead)  

Data Handling:

• Schema-first Design: Tables are defined in code (`db/schema/auth.ts`), then translated to SQL migrations.  
• Connection Pooling: Drizzle manages connections efficiently via a single `db/index.ts`.  
• Migrations & Versioning: New tables or changes can be introduced via Drizzle’s migration system.  
• Static Data: A `data.json` file provides initial dashboard data; production apps will replace this with real tables.  

## 3. Database Schema

Below is the core authentication schema in SQL (PostgreSQL). It mirrors what Better Auth expects and what Drizzle ORM generates.

```sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT,
  email TEXT UNIQUE NOT NULL,
  email_verified TIMESTAMP,
  image TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Accounts table (for OAuth providers)
CREATE TABLE accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  provider TEXT NOT NULL,
  provider_account_id TEXT NOT NULL,
  refresh_token TEXT,
  access_token TEXT,
  expires_at INTEGER,
  token_type TEXT,
  scope TEXT,
  id_token TEXT,
  session_state TEXT
);

-- Sessions table
CREATE TABLE sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_token TEXT UNIQUE NOT NULL,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  expires TIMESTAMPTZ NOT NULL
);

-- Verification tokens table
CREATE TABLE verification_tokens (
  identifier TEXT NOT NULL,
  token TEXT UNIQUE NOT NULL,
  expires TIMESTAMPTZ NOT NULL,
  PRIMARY KEY (identifier, token)
);
```

## 4. API Design and Endpoints

Approach: RESTful serverless API under `app/api`. Authentication uses a catch-all route. Future data endpoints can be added alongside.

Key Endpoint:

• `POST /api/auth/[...all]`  
  – Handles all auth actions: sign-up, sign-in, sign-out, session refresh, email verification.  
  – Delegates to Better Auth library and Drizzle ORM under the hood.  
  
Protected Routes:

• Pages under `/dashboard` require a valid session cookie.  
  – Redirect unauthenticated users to `/sign-in`.  

Future Endpoints (example):

• `GET /api/dashboard/data`  
  – Would fetch rows from a real database table instead of `data.json`.  
• `POST /api/items`  
  – Create new records, leveraging TypeScript types throughout.

## 5. Hosting Solutions

• Primary Host: Vercel  
  – Serverless Functions for API routes.  
  – Edge CDN for static assets and SSR pages.  
  – Automatic scaling with zero-config deploys.  
  – Built-in rollbacks and previews.  

• Local & Containerized Dev:

  – Dockerfile builds the Next.js app.  
  – docker-compose spins up PostgreSQL and the app for a one-command setup.  

Benefits:

• Reliability: Vercel’s global network and health checks.  
• Cost-Effectiveness: Pay only for usage.  
• Developer Experience: Push to Git, auto-deploy previews.

## 6. Infrastructure Components

• Load Balancing & Edge Network: Managed by Vercel, distributing SSR and static requests globally.  
• CDN: Automatic caching of images, CSS, JS on the edge.  
• Caching Layer: Next.js ISR (Incremental Static Regeneration) for pages that don’t change often.  
• Database Service: Can use a managed PostgreSQL on AWS RDS, Heroku Postgres, or any cloud provider.  

How They Work Together:

1. User requests a page or API route.  
2. Vercel routes it to the nearest edge location.  
3. If it’s a static or cached page, it’s served immediately.  
4. If it’s SSR or API, a serverless function runs, connects to the database, and returns a response.  
5. Assets remain cached on the CDN for fast load times.

## 7. Security Measures

• Authentication & Sessions:
  – Better Auth issues secure, HTTP-only cookies.  
  – Session tokens stored in the `sessions` table.  
• Data Encryption:
  – TLS everywhere (Vercel enforces HTTPS).  
  – Environment variables hold secrets (database URL, auth keys).  
• Authorization:
  – Middleware (or server components) check session cookies before granting access to protected pages.  
• Input Validation:
  – Basic checks in Better Auth.  
  – Future data routes should validate and sanitize inputs.  
• HTTP Headers & Policies:
  – Recommended: Content Security Policy (CSP), X-Frame-Options, HSTS in production.  
• Rate Limiting (Future):
  – Plan to throttle auth API calls to prevent abuse.

## 8. Monitoring and Maintenance

• Logging:
  – Vercel function logs visible in dashboard.  
  – Consider adding a logger (Winston, Pino) for structured logs.  
• Error Tracking:
  – Integrate Sentry or LogRocket for real-time error alerts.  
• Performance Monitoring:
  – Use Vercel Analytics or an APM tool (Datadog, New Relic).  
• Database Health:
  – Monitor connection counts and query performance via your DB provider’s dashboard.  
• Maintenance:
  – Scheduled Drizzle migrations for schema changes.  
  – Regular dependency updates and security audits.  
  – Docker image rebuilds and CI/CD pipeline (e.g., GitHub Actions) to automate tests and deploys.

## 9. Conclusion and Overall Backend Summary

This backend setup provides a solid, production-ready foundation for full-stack web applications. Its strengths include:

• Unified Framework: Next.js serves both UI and API, reducing context switching.  
• Type Safety & Maintainability: Drizzle ORM and TypeScript ensure confidence in data and logic.  
• Scalability: Serverless functions and edge CDN scale automatically with demand.  
• Security & Best Practices: Secure cookies, TLS, environment-based configuration, and clear migration paths.  

Unique Aspects:

• Feature-centric folder layout under the App Router.  
• Pre-wired authentication with Better Auth and a type-safe database layer.  
• Dockerized development that mirrors production.  

With this structure, teams can focus on building features instead of reinventing boilerplate. As the project grows, new tables, API routes, and infrastructure components can slot in seamlessly, preserving consistency and reliability.