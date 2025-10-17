# Security Guidelines for `codeguide-starter`

## 1. Introduction
This document defines security best practices and controls tailored for the `codeguide-starter` Next.js boilerplate. It ensures that authentication, data handling, infrastructure, and deployment adhere to industry-standard security principles. Every guideline below must be integrated into development, testing, and deployment phases.

## 2. Core Security Principles
- **Security by Design**: Embed security at every layer—frontend, backend, database, and infrastructure.  
- **Least Privilege**: Grant only the minimum permissions to users, services, and database roles.  
- **Defense in Depth**: Apply overlapping controls (e.g., authentication, input validation, rate limiting).  
- **Fail Securely**: Default to safe states on errors; never leak stack traces or sensitive data.  
- **Keep Security Simple**: Favor clear, maintainable controls over complex schemes.  
- **Secure Defaults**: Ship with the most restrictive configuration; allow developers to relax controls consciously.

## 3. Authentication & Access Control
- **Better Auth Configuration**  
  • Confirm secure credential storage: use bcrypt or Argon2 with unique salts.  
  • Enforce session cookies with `HttpOnly`, `Secure`, and `SameSite=Strict` attributes.  
  • Implement idle and absolute session timeouts via server-side config.  
  • Protect against session fixation by rotating session IDs on login.
- **Multi-Factor Authentication (MFA)**  
  • Provide optional MFA flows (TOTP, SMS) for elevated-privilege accounts.
- **Role-Based Access Control (RBAC)**  
  • Define roles (e.g., `user`, `admin`) and assign minimal permissions.  
  • Enforce role checks in server components and API routes (never rely on client-side flags).

## 4. Input Handling & Processing
- **Server-Side Validation**  
  • Validate all incoming data in API routes using a schema library (e.g., Zod or Yup).  
  • Reject or sanitize unexpected fields; enforce strict type definitions (TypeScript + Zod).  
- **Prevent Injection**  
  • Use Drizzle ORM’s parameterized queries—avoid raw string concatenation.  
  • Sanitize any subprocess inputs if using child processes or shell commands.  
- **Cross-Site Scripting (XSS) Mitigation**  
  • Escape or encode user-supplied values in React components (default React escaping).  
  • Implement a strict Content Security Policy (CSP) via HTTP headers.
- **CSRF Protection**  
  • Apply anti-CSRF tokens on all state-changing endpoints (use `next-csrf` or custom middleware).

## 5. Data Protection & Privacy
- **Transport Encryption**  
  • Enforce HTTPS (TLS 1.2+).  
  • Redirect all HTTP traffic to HTTPS via Next.js middleware or edge config.
- **At-Rest Encryption**  
  • Rely on database-level encryption or disk encryption for PostgreSQL data stores.  
- **Secrets Management**  
  • Store API keys, DB credentials, and secrets in a vault (e.g., AWS Secrets Manager) or environment variables.  
  • Do **not** commit `.env` files. Use `.env.example` as a template.
- **PII Handling**  
  • Mask or redact personal data in logs.  
  • Implement data retention and deletion policies in compliance with GDPR/CCPA.

## 6. API & Service Security
- **Rate Limiting & Throttling**  
  • Apply per-IP or per-user rate limits on authentication and sensitive API routes (e.g., `next-rate-limit`).
- **CORS**  
  • Restrict origins to trusted domains only.  
  • Avoid wildcard (`*`) in production.
- **HTTP Methods & Status Codes**  
  • Use appropriate verbs (`GET` for read, `POST` for create, etc.).  
  • Return standardized error payloads without revealing internal details.
- **Versioning**  
  • Prefix API routes with version numbers (`/api/v1/...`) to manage breaking changes securely.

## 7. Web Application Security Hygiene
- **Security Headers**  
  • `Content-Security-Policy` to restrict script sources.  
  • `Strict-Transport-Security` (HSTS) for HTTPS enforcement.  
  • `X-Content-Type-Options: nosniff` to prevent MIME sniffing.  
  • `X-Frame-Options: DENY` or CSP `frame-ancestors` to prevent clickjacking.  
  • `Referrer-Policy: strict-origin-when-cross-origin`.
- **Subresource Integrity (SRI)**  
  • Apply integrity hashes on externally loaded scripts or styles.
- **Client-side Storage**  
  • Avoid storing tokens or sensitive data in `localStorage` or `sessionStorage`.

## 8. Infrastructure & Configuration Management
- **Container Hardening**  
  • Use minimal base images (e.g., `node:alpine`).  
  • Run application processes as non-root users.  
- **Configuration**  
  • Disable Next.js debug mode and remove source maps in production.  
  • Pin versions in `Dockerfile` and `docker-compose.yaml`.
- **Network Controls**  
  • Expose only necessary ports (e.g., 80/443).  
  • Employ VPC or firewall rules to restrict database access to app containers.
- **Patch Management**  
  • Regularly update OS packages, Docker images, and dependencies.  
  • Automate vulnerability scanning of container images.

## 9. Dependency Management
- **Lockfiles & Version Pinning**  
  • Commit `package-lock.json` or `pnpm-lock.yaml` to ensure reproducible builds.
- **Vulnerability Scanning**  
  • Integrate SCA tools (e.g., Dependabot, Snyk) to detect known CVEs.  
- **Minimal Footprint**  
  • Remove unused packages; audit custom scripts or plugins before inclusion.

## 10. Continuous Security Practices
- **CI/CD Integration**  
  • Enforce automated linting, type checks, and security scans on pull requests.  
  • Block merges if critical vulnerabilities or test failures are detected.
- **Testing & Monitoring**  
  • Implement unit and integration tests for authentication flows and API endpoints.  
  • Deploy runtime error and performance monitoring (e.g., Sentry, Datadog).
- **Incident Response**  
  • Define alerting and escalation procedures for security events.  
  • Keep an audit log of administrative actions and security-related changes.

---
By adhering to these guidelines, the `codeguide-starter` boilerplate will maintain a robust security posture, safeguarding both developer productivity and end-user trust.