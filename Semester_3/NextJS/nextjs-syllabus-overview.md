# Next.js — Syllabus Overview

A quick overview of all 20 topics in the Next.js course: what each topic covers.

**Framework version:** Next.js 16 (App Router), React 19, TypeScript

---

## Part 1 — Foundations

### 01. Introduction to Next.js
- What Next.js is; library vs framework
- React vs Next.js; problems with a traditional React SPA
- Key features: file-based routing, rendering strategies, Server/Client Components, API routes, built-in optimizations, SEO, loading/error UI, TypeScript support
- When to use Next.js

### 02. Project Setup & Structure
- Pages Router vs App Router — comparison and when to use each
- Creating a project with `create-next-app`
- App Router structure: `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`
- Pages Router structure: `pages/api`, `_app.tsx`, `_document.tsx`, `404.tsx`
- `src/`, `components/`, `lib/`, `hooks/`, `public/`
- Configuration files: `next.config.ts`, `package.json`

### 03. Routing and Navigation
- File-based routing: static, nested and dynamic routes
- Catch-all `[...slug]` and optional catch-all `[[...slug]]` routes
- Route groups `(group)`
- Navigation with `<Link>` and programmatic navigation (`useRouter`, `redirect`)

### 04. Layouts
- Root layout and shared UI
- Nested layouts and layout hierarchy
- Layout persistence (state kept between navigations)
- Different layouts for different sections; best practices

---

## Part 2 — Rendering & Data

### 05. Server & Client Components
- Server Components (default) and Client Components
- The `"use client"` and `"use server"` directives
- Using Server and Client Components together
- Passing data and `children` to Client Components
- Server vs Client Components comparison; best practices

### 06. Data Fetching & UI States
- Server-side vs client-side data fetching
- Loading states: `loading.tsx` and `<Suspense>`
- Error handling: `error.tsx`, error boundaries, `reset()`
- Not found: `not-found.tsx` and `notFound()`
- Parallel fetching; keeping secrets on the server

### 07. Rendering
- Static rendering vs dynamic rendering
- CSR, SSR, SSG and ISR — how each works in the App Router
- `generateStaticParams` for dynamic routes
- Choosing a rendering strategy
- Rendering, SEO and performance

### 08. Caching & Revalidation
- Caching layers: Data Cache, Full Route Cache, Client Router Cache, Request Memoization
- Fetch cache options
- Time-based revalidation with `revalidate`
- On-demand revalidation with `revalidatePath()` and `revalidateTag()`
- Common caching mistakes; best practices

---

## Part 3 — Forms & Backend

### 09. Forms & Validation
- HTML forms and form handling
- Client-side vs server-side validation; HTML validation attributes
- Form errors and submission states
- Schema validation with Zod
- React Hook Form, and React Hook Form with Zod
- Form accessibility

### 10. Server Actions
- What Server Actions are; the `"use server"` directive
- Using a Server Action with a form; server-side mutations
- Validation, authentication and authorization inside actions
- Returning errors and results; `useActionState`
- Revalidating and redirecting after a mutation
- Server Actions vs Route Handlers

### 11. Backend & API Route Handlers
- Backend APIs in Next.js
- Route Handlers (`route.ts`) in the App Router; API routes in the Pages Router
- Server Actions vs Route Handlers — when to use which
- Recommended backend structure

### 12. Database: MongoDB & Mongoose
- Installing Mongoose and configuring MongoDB
- A reusable, cached database connection
- Mongoose schemas and models
- Using Mongoose in Route Handlers and Server Actions

---

## Part 4 — Auth & State

### 13. Authentication & Authorization
- Authentication approaches; cookies and secure cookie options
- Auth.js (NextAuth)
- Storing user data in MongoDB
- Protecting pages and server-side operations
- Authorization (roles) and where it must be enforced
- Common security practices

### 14. State Management
- Local state vs server state vs global client state
- TanStack Query — basic introduction
- Zustand; Zustand vs Redux Toolkit
- Common mistakes

---

## Part 5 — Advanced & Production

### 15. Advanced Routing *(MCQs only in theory exam)*
- Parallel routes (`@slot`, `default.tsx`)
- Intercepting routes and modal routing
- Real-world use cases; common mistakes

### 16. Images, Fonts & Performance
- Why performance matters
- `next/image` and `next/font`
- Code splitting, bundle size and dynamic imports
- Avoiding unnecessary Client Components; performance checklist

### 17. SEO & Metadata
- Public vs private pages
- Metadata API: `metadata` object and `generateMetadata()`
- Open Graph and Twitter metadata; canonical URLs
- `sitemap.ts` and `robots.ts`
- Semantic HTML and structured data (JSON-LD)
- Common SEO mistakes; SEO checklist

### 18. Proxy & Request Interception
- What `proxy.ts` is (formerly `middleware.ts`) and why to use it
- Proxy vs Route Handler; redirect vs rewrite
- Authentication-related redirects
- The `matcher` config; keeping proxy lightweight

### 19. Logging & Monitoring *(not in theory exam)*
- Logging; error handling vs error monitoring
- Production error monitoring and instrumentation
- Request tracking and correlation IDs
- Performance monitoring and Core Web Vitals
- Health checks and availability monitoring

### 20. Full-Stack Application Architecture *(not in theory exam)*
- Project structure, naming conventions and code organization
- Service layer, data-access layer and repository pattern
- Validation and error handling across layers
- Feature-based organization; shared code
- Environment variables and server-only configuration
- Common architectural mistakes

---

## Course Material

| Resource | Description |
|----------|-------------|
| Topic notes | One `.md` note per topic folder |
| Interview questions | `interview_question.md` in most topic folders |
| Topic assignments | `assignment.md` in most topic folders (built into the e-commerce project) |
| [Practice assignments](nextjs-practice-assignments.md) | 30 small, industry-style practice tasks |
| [Final project](ecommerce.md) | E-commerce app with user and admin panels (topics 01–14) |
| [Theory exam practice paper](nextjs-theory-exam-sample-paper.md) | Easy-to-medium practice paper (60 marks) |
| [Theory exam sample paper](nextjs-theory-exam.md) | Easy-to-medium sample paper (60 marks) |
