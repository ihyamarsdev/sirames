# Frontend Guideline Document

This document outlines the frontend architecture, design principles, and technologies used in the `codeguide-starter` project. It is written in everyday language to help anyone—from non-technical stakeholders to new developers—understand how the frontend is organized, styled, and maintained.

---

## 1. Frontend Architecture

### 1.1 Overview
- **Framework**: Next.js (App Router) provides server-side rendering (SSR), static site generation (SSG), API routes, and a clear file‐based routing system.  
- **Language**: TypeScript adds static types to JavaScript, catching errors early and improving code readability.  
- **Component Library**: shadcn/ui (built on Radix UI) delivers unstyled, accessible building blocks that we style with Tailwind CSS.  
- **Styling**: Tailwind CSS (v4) is our utility-first CSS framework for rapid, consistent UI development.  
- **Authentication**: Better Auth handles sign-up, sign-in, sign-out, and session management via a single API endpoint.  
- **Data Layer**: PostgreSQL with Drizzle ORM gives type-safe, high-performance database queries.  
- **Environment**: Docker ensures consistent development and deployment environments.  
- **Deployment**: Vercel is recommended for seamless Next.js hosting and auto-scaling.

### 1.2 Scalability, Maintainability, Performance
- **Scalability**: Server components let us run logic on the server, reducing client payloads; utility-first CSS keeps styles small and shareable.  
- **Maintainability**: Clear directory structure (`app/`, `components/`, `lib/`, `db/`) and TypeScript types ensure code is easy to navigate and change.  
- **Performance**: Next.js code splitting, server-side rendering, and built-in image optimization (`next/image`) deliver fast page loads.

---

## 2. Design Principles

### 2.1 Key Principles
1. **Usability**: Interfaces are simple and intuitive; form fields show errors clearly; navigation is consistent.  
2. **Accessibility**: We follow WAI-ARIA best practices via Radix UI, ensure sufficient color contrast, and support keyboard navigation.  
3. **Responsiveness**: Layouts adapt to mobile, tablet, and desktop using Tailwind’s responsive utilities.  
4. **Consistency**: A shared design system (colors, typography, spacing) ensures a cohesive look and feel.

### 2.2 Applying These Principles
- Forms have clear labels and inline error messages.  
- Buttons and links have hover and focus states for clarity.  
- Components are tested at different breakpoints to ensure they look good on all devices.

---

## 3. Styling and Theming

### 3.1 Styling Approach
- **Methodology**: Utility-first with Tailwind CSS—no separate CSS files for each component. We compose small utility classes (`p-4`, `bg-white`) directly in JSX.  
- **Pre-processors**: No Sass or Less—Tailwind handles customization via its config.  
- **Global Styles**: `app/globals.css` imports Tailwind’s base, components, and utilities, and defines custom CSS variables for theming.

### 3.2 Theming
- **Library**: `next-themes` manages light/dark mode, persisting user preference in a cookie.  
- **Theme Toggle**: A `ThemeToggle` component switches themes without a full page reload.

### 3.3 Visual Style and Palette
- **Design Style**: Modern, flat design with clean edges and subtle shadows.  
- **Primary Font**: Inter (system-safe fallback: sans-serif).  

**Color Palette**:
- Primary: #6366F1 (indigo-500)  
- Secondary: #10B981 (emerald-500)  
- Background (light): #FFFFFF  
- Background (dark): #1F2937  
- Text (dark): #111827  
- Text (light): #F9FAFB  
- Accent (hover / active): #4F46E5 (indigo-600)

---

## 4. Component Structure

### 4.1 Organization
- **`app/`**: Contains pages, layouts, and API routes organized by feature (e.g., `app/dashboard/`).  
- **`components/`**: Holds shared UI pieces:
  - `components/ui/`: shadcn/ui components customized for this project.  
  - `components/app-sidebar.tsx`: Dashboard navigation.  
  - `components/auth-buttons.tsx`: Sign-in/out button group.  
  - `components/theme-toggle.tsx`: Light/dark switch.

### 4.2 Reusability
- Components accept props with clear TypeScript interfaces.  
- Shared layout (headers, footers, sidebars) is extracted to avoid duplication.  
- Utility function `cn` (from `clsx` and `tailwind-merge`) standardizes class name composition.

---

## 5. State Management

### 5.1 Authentication State
- **Better Auth Client**: Exposes hooks (`useSession`) for checking if a user is signed in.  
- **Server Components**: Can fetch session on the server to protect routes before they render.

### 5.2 Local and Server State
- **Server State**: Fetched via Next.js data fetchers (server components or `getServerSideProps`).  
- **Client State**: For small UI states (e.g., modals, form inputs), we rely on React’s built-in `useState` or `useReducer`.  
- **Future Growth**: Consider React Query or SWR for caching and synchronizing server data, and Zustand or Context API for global client state.

---

## 6. Routing and Navigation

- **File-based Routing**: Next.js App Router maps `app/sign-in/page.tsx` to `/sign-in`.  
- **Protected Routes**: Dashboard pages check the user session on the server; if not signed in, users are redirected to `/sign-in`.  
- **Nested Layouts**: `app/dashboard/layout.tsx` wraps all dashboard pages with a header and sidebar.  
- **Navigation**: Links use Next.js `<Link>` for client-side transitions, preserving state and improving speed.

---

## 7. Performance Optimization

- **Code Splitting**: Next.js automatically splits code by route; dynamic imports can further isolate large components.  
- **Server Components**: Render heavy logic on the server, sending minimal JS to the client.  
- **Image Handling**: Use `<Image>` from `next/image` to automatically optimize images.  
- **Tailwind Purge**: Unused CSS classes are removed in production builds, keeping the final CSS small.  
- **Asset Compression**: Vercel and Next.js serve compressed files (gzip, brotli) by default.

---

## 8. Testing and Quality Assurance

### 8.1 Unit and Integration Tests
- **Jest** with **React Testing Library** for component and utility function tests.  
- Test authentication flows by mocking Better Auth client.  

### 8.2 End-to-End (E2E) Tests
- **Playwright** or **Cypress** to automate real-world user flows (sign-up, sign-in, dashboard access).  

### 8.3 Linting and Formatting
- **ESLint** enforces code style and catches common errors.  
- **Prettier** ensures consistent formatting across the codebase.  

### 8.4 Continuous Integration
- Set up GitHub Actions (or similar) to run linting, tests, and type checks on every pull request, preventing regressions.

---

## 9. Conclusion and Overall Frontend Summary

This guideline captures the key decisions and best practices behind the `codeguide-starter` frontend:  
- A **Next.js + TypeScript** core for full-stack capabilities.  
- **Tailwind CSS** and **shadcn/ui** power a modern, accessible UI.  
- **Better Auth** and **Drizzle ORM** provide secure, type-safe data handling.  
- **Docker** and **Vercel** make setup and deployment straightforward.  

Together, these choices deliver a scalable, maintainable, and high-performance starting point for any new web project. Future enhancements—such as richer state management, comprehensive testing, and feature modules—can build on this solid foundation without major restructuring. By following these guidelines, developers can confidently extend the starter kit, knowing they remain aligned with proven frontend patterns and principles.