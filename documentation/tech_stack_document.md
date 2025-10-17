# Tech Stack Document

This document explains the technology choices behind the **codeguide-starter** template in plain, everyday language. It shows what tools we used, why we chose them, and how they work together to give you a ready-to-go web application foundation.

---

## Frontend Technologies

These are the tools that power everything you see and interact with in your browser.

- **Next.js (App Router)**
  - A modern React framework that handles page routing, server-side rendering, and building API routes in one place.  
  - Makes your site fast by deciding what gets pre-rendered on the server and what updates in the browser.

- **TypeScript**  
  - A version of JavaScript with added checks to catch errors early, before you even run your code.  
  - Helps keep the codebase consistent and easy to understand, especially as it grows.

- **Tailwind CSS (v4)**  
  - A “utility-first” styling library that gives you small building blocks (like `text-center` or `mt-4`) to create custom designs quickly without writing custom CSS from scratch.

- **shadcn/ui**  
  - A set of ready-made, unstyled UI components based on Radix UI.  
  - Lets you wire up buttons, dialogs, forms, and more, then style them with Tailwind CSS to match your brand.

- **Radix UI**  
  - Underpins shadcn/ui with accessible, unstyled components (like dropdowns and modals) so you don’t have to reinvent the wheel or worry about keyboard navigation.

- **next-themes**  
  - A small library that lets you toggle between light and dark mode.  
  - Remembers your choice using cookies so your theme preference sticks across visits.

- **clsx & tailwind-merge**  
  - Utilities (`cn` in our code) for combining and cleaning up Tailwind CSS class names dynamically.

These choices give you a polished look, fast loading, and a consistent way to build and style your user interface.

---

## Backend Technologies

These tools handle data storage, user accounts, and server-side logic behind the scenes.

- **Better Auth**  
  - A plug-and-play authentication solution that covers sign-up, sign-in, sign-out, and session management.  
  - Communicates via a single API endpoint (`/api/auth`) for all auth-related requests.

- **PostgreSQL**  
  - A reliable relational database for storing user accounts, sessions, and any future data you add (e.g., products, posts).  
  - Known for stability and powerful features like data integrity checks.

- **Drizzle ORM**  
  - A type-safe way to talk to PostgreSQL from TypeScript.  
  - Ensures your database queries match your code’s types, reducing errors and boosting developer confidence.

- **API Routes (Next.js)**  
  - Built-in server functions inside the `app/api` folder that let your frontend and backend live in the same codebase.  
  - Used for authentication and any custom endpoints you add later.

Together, these choices give you a secure, type-safe backend that integrates smoothly with the frontend and scales as your needs grow.

---

## Infrastructure and Deployment

This section explains how the application runs on your machine and in the cloud.

- **Docker & Docker Compose**  
  - Docker isolates your app and the database in containers so everyone has the same setup.  
  - Docker Compose ties the Next.js app and PostgreSQL database together with a single `docker-compose.yaml` file.

- **.env Files**  
  - Store secrets (like database URLs and auth keys) in an `.env` file.  
  - Keeps sensitive details out of your code and makes it easy to switch between development and production settings.

- **Version Control: Git & GitHub**  
  - Tracks every change to your code, so you can rewind mistakes or collaborate with others.  
  - GitHub offers issue tracking, pull requests, and code reviews.

- **Continuous Deployment: Vercel**  
  - A hosting platform designed for Next.js.  
  - Automatically builds and deploys your app when you push changes to your GitHub repository.

These tools ensure that from your local machine to a live site, the app runs consistently, updates smoothly, and scales when traffic increases.

---

## Third-Party Integrations

External services wired into the project to add extra capabilities without building them yourself.

- **Better Auth**  
  - Manages user authentication so you don’t write your own login system from scratch.

- **shadcn/ui & Radix UI**  
  - Provides accessible building blocks for your UI, saving you time on design and accessibility concerns.

- **next-themes**  
  - Handles theme switching and persistence with minimal setup.

Each integration speeds up development and brings in battle-tested functionality, so you can focus on your unique features.

---

## Security and Performance Considerations

We’ve built in several measures to keep the app safe and fast:

- **Authentication Security**  
  - Better Auth handles password hashing, session cookies, and secure token flows.  
  - Database adapter in Drizzle stores sessions and user data securely.

- **Environment Variables**  
  - Secrets never live in your code.  
  - `.env.example` shows what you need, and `.env` holds your actual keys locally.

- **Type Safety**  
  - TypeScript plus Drizzle ORM reduces runtime errors by catching type mismatches and missing fields before you even run the app.

- **Server-Side Rendering (SSR) & Static Generation (SSG)**  
  - Next.js decides what to render on the server or at build time, delivering a faster initial load and better SEO.

- **Code Splitting & Lazy Loading**  
  - Next.js automatically splits your code so users only load what they need, speeding up page loads.

- **Docker Isolation**  
  - Containers sandbox your app dependencies, reducing the chance of conflicts and ensuring consistency across environments.

- **Performance Best Practices**  
  - Use `next/image` for optimized images (recommended as you add images).  
  - Monitor bundle sizes and remove unused dependencies over time.

These strategies help keep user data safe, maintain fast response times, and provide a smooth, secure experience.

---

## Conclusion and Overall Tech Stack Summary

The **codeguide-starter** template brings together a modern, reliable set of tools that let you:

- Get a **complete authentication flow** up and running with Better Auth and PostgreSQL.
- Build a **dynamic, type-safe backend** using Drizzle ORM and Next.js API routes.
- Craft a **sleek, responsive frontend** with Next.js, TypeScript, Tailwind CSS, and shadcn/ui.
- Deploy consistently via **Docker** locally and **Vercel** in production.
- Keep your code **clean, maintainable, and secure** with environment variables, type checking, and best-in-class libraries.

This carefully chosen stack cuts down setup time, enforces solid engineering practices, and leaves you with a flexible foundation ready for new features. Whether you’re building an internal tool or a public-facing site, **codeguide-starter** has you covered and ready to go in minutes.