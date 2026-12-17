# Next.js — Question Bank (50 Questions)

Topic 12 (Database: MongoDB & Mongoose) and topic 15 (asked only as MCQs in the exam) are not included. Topics 19 and 20 are not part of the theory exam.

---

## Part 1 — Foundations

### 01. Introduction to Next.js

**1.** What is Next.js? Explain any four of its key features, giving a suitable example of each. **[3]**

**2.** What is the difference between a library and a framework? Explain why React is called a library and Next.js is called a framework, with examples. **[3]**

**3.** What problems does a traditional React single-page application (SPA) have? How does Next.js solve them? **[3]**

### 02. Project Setup & Structure

**4.** What is the `public/` folder? How are the files inside it accessed in the browser? Explain with an example. **[3]**

**5.** With a suitable diagram, explain the folder and file structure of a Next.js App Router project, and describe the purpose of each important folder and configuration file. **[6]**

**6.** Compare the Pages Router and the App Router with a folder structure of each. Explain the special files used in each router, and when each router should be used. **[6]**

### 03. Routing and Navigation

**7.** What is the difference between catch-all `[...slug]` and optional catch-all `[[...slug]]` routes? Give example URLs that each one matches. **[3]**

**8.** What are route groups `(group)`? Explain how they help organize routes without changing the URL, with a folder structure. **[3]**

**9.** What is the difference between the `<Link>` component and the HTML `<a>` tag? Why should `<Link>` be used for navigation inside a Next.js application? **[3]**

**10.** Explain file-based routing in the App Router with folder structures and examples. Your answer should cover: (i) static routes and nested routes, (ii) dynamic routes such as `[id]`, and how the page reads the route parameter, (iii) catch-all `[...slug]` and optional catch-all `[[...slug]]` routes, (iv) navigation using `<Link>` and `useRouter()`. **[6]**

### 04. Layouts

**11.** What is layout persistence? What stays the same when a user moves between pages that share a layout? **[3]**

**12.** How is a nested layout created? Explain with an example of a dashboard layout that has a sidebar. **[3]**

**13.** What are layouts in the Next.js App Router? Explain the root layout and nested layouts with suitable examples and a folder structure. **[6]**

---

## Part 2 — Rendering & Data

### 05. Server & Client Components

**14.** Explain Server Components and Client Components with an example of each. When should you use a Client Component instead of a Server Component? **[3]**

**15.** What is the `"use client"` directive? Explain with an example why hooks such as `useState` and event handlers such as `onClick` can be used only in Client Components. **[3]**

**16.** How can a Server Component pass data to a Client Component? What kind of data can be passed as props? **[3]**

### 06. Data Fetching & UI States

**17.** Explain the special files `loading.tsx`, `error.tsx` and `not-found.tsx` with an example of each, and state when each one is shown to the user. **[3]**

**18.** What is the difference between server-side and client-side data fetching? Explain with an example of each, and state which one is preferred for loading the initial data of a page. **[3]**

**19.** What is `<Suspense>`? How is it used to show a loading UI for one slow section of a page? Explain with an example. **[3]**

**20.** Explain data fetching in Server Components with examples. Cover fetching data with `async`/`await`, fetching independent data in parallel, showing a loading UI with `loading.tsx` and `<Suspense>`, and handling errors and missing data. **[6]**

### 07. Rendering

**21.** What is the difference between static rendering and dynamic rendering? Give two examples of pages for each. **[3]**

**22.** What is Incremental Static Regeneration (ISR)? Explain with an example of a blog page that updates every hour. **[3]**

**23.** What is `generateStaticParams`? Explain how it is used to pre-render dynamic routes, with an example. **[3]**

**24.** Explain the rendering methods in Next.js: Client-Side Rendering (CSR), Server-Side Rendering (SSR), Static Site Generation (SSG, including `generateStaticParams`) and Incremental Static Regeneration (ISR). For each method, explain how it works with an example and one suitable use case, and end with a comparison table. **[6]**

### 08. Caching & Revalidation

**25.** What is the difference between `revalidatePath()` and `revalidateTag()`? When should each one be used? **[3]**

**26.** Explain the `fetch` cache options `cache: "force-cache"`, `cache: "no-store"` and `next: { revalidate }` with an example of each. **[3]**

**27.** Explain caching and revalidation in Next.js. Your answer should cover: (i) what caching is and why Next.js caches data and pages, (ii) time-based revalidation using `export const revalidate`, with an example, (iii) on-demand revalidation using `revalidatePath()` and `revalidateTag()`, with an example of each, (iv) the difference between time-based and on-demand revalidation. **[6]**

**28.** Explain the caching layers in Next.js (Request Memoization, Data Cache, Full Route Cache and Client Router Cache) with a simple diagram and an example of each. **[6]**

---

## Part 3 — Forms & Backend

### 09. Forms & Validation

**29.** Why is server-side validation needed even when client-side validation is used? **[3]**

**30.** What is React Hook Form? Explain `register`, `handleSubmit` and `formState.errors` with an example of a login form. **[3]**

**31.** What is Zod? Explain how to create a Zod schema for a registration form (name, email, password), how the data is validated, and how errors are shown to the user. Also explain how React Hook Form is used with Zod, with examples. **[6]**

### 10. Server Actions

**32.** What is the difference between expected errors and unexpected errors in Server Actions? Explain how each should be handled, with examples. **[3]**

**33.** How can a Server Action be called outside a form, for example from a button click? Explain with an example. **[3]**

**34.** What are Server Actions? Explain the following with examples: (i) the `"use server"` directive and where Server Actions can be defined, (ii) using a Server Action with a `<form>`, (iii) validating the form data inside a Server Action, (iv) showing errors and a pending state using `useActionState`, (v) revalidating data and redirecting the user after a successful change. **[6]**

### 11. Backend & API Route Handlers

**35.** How does a Route Handler read route parameters, query parameters and the request body? Explain with examples. **[3]**

**36.** Explain the common HTTP status codes 200, 201, 400, 401, 404 and 500, and when a Route Handler should return each one. **[3]**

**37.** What is a Route Handler, and how does it differ from a Server Action? Using a products API as an example: (i) design the file and folder structure for the products API and its dynamic product route, (ii) explain the CRUD operations `GET` (list all and get one), `POST` (create), `PATCH` (update) and `DELETE` (delete), with suitable status codes. **[6]**

**38.** Compare Server Actions and Route Handlers in detail. Cover how each is defined and called, who can use each, which HTTP methods each supports, and when each should be used. End with a comparison table. **[6]**

---

## Part 4 — Auth & State

### 13. Authentication & Authorization

**39.** What is the difference between authentication and authorization? Explain with examples, and explain why authorization must always be checked on the server. **[3]**

**40.** What are cookies, and why are they used to store sessions? Explain the secure cookie options `httpOnly`, `secure`, `sameSite` and `maxAge`, with an example of a session cookie. **[3]**

**41.** Explain the common authentication approaches used in web applications, such as session-based and token-based (JWT) authentication. **[3]**

### 14. State Management

**42.** What is the difference between local state and global state? Explain with examples, and explain why a library such as Zustand is used for global state. **[3]**

**43.** What is Zustand? Explain how a Zustand store is created and used in a component, with an example such as a theme or counter store. **[3]**

---

## Part 5 — Advanced & Production

### 16. Images, Fonts & Performance

**44.** Explain `next/image` and `next/font` with an example of each, and describe the performance benefits that each one provides. **[3]**

**45.** What is code splitting? Explain how dynamic imports using `next/dynamic` reduce the bundle size, with an example. **[3]**

### 17. SEO & Metadata

**46.** Explain the Metadata API in Next.js. Explain static metadata using the `metadata` object and dynamic metadata using `generateMetadata()`, with an example of each. **[3]**

**47.** What are `sitemap.ts` and `robots.ts` in Next.js? Explain the purpose of each in SEO, with an example of each. **[3]**

**48.** What are Open Graph tags? Why are they important when a page is shared on social media? Explain with an example. **[3]**

### 18. Proxy & Request Interception

**49.** What is `proxy.ts` in Next.js 16? Explain the difference between a redirect and a rewrite, and how the `matcher` config is used, with an example. **[3]**

**50.** Explain how `proxy.ts` can redirect users who are not logged in to the login page, with an example. Why should a proxy be kept lightweight? **[3]**
