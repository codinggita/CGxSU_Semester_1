# Next.js — Question Bank (100 Questions)

Topic 12 (Database: MongoDB & Mongoose) and topic 15 (asked only as MCQs in the exam) are not included. Topics 19 and 20 are not part of the theory exam.

---

## Part 1 — Foundations

### 01. Introduction to Next.js

**1.** ⭐ What is the difference between a library and a framework? Explain why React is called a library and Next.js is called a framework, with examples. **[3]**

**2.** What problems does a traditional React single-page application (SPA) have? How does Next.js solve them? **[3]**

**3.** How does Next.js support both frontend and backend development in a single project? Explain with examples. **[3]**

**4.** ⭐ What is Next.js? Explain any six key features of Next.js with suitable examples, and explain when you should choose Next.js instead of plain React. **[6]**

**5.** Compare React and Next.js in terms of routing, rendering, data fetching, SEO and backend support. Explain each point with an example and end with a comparison table. **[6]**

### 02. Project Setup & Structure

**6.** Explain the purpose of the `src/`, `components/`, `lib/` and `hooks/` folders in a Next.js project, with a folder structure. **[3]**

**7.** How do you create a new Next.js project using `create-next-app`? Explain the main options it asks for and the important files it creates. **[3]**

**8.** What is the `public/` folder? How are the files inside it accessed in the browser? Explain with an example. **[3]**

**9.** Explain the purpose of `next.config.ts`, `package.json`, `tsconfig.json` and `.env.local` in a Next.js project. **[3]**

**10.** ⭐ Compare the Pages Router and the App Router with a folder structure of each. Explain the special files used in each router, and when each router should be used. **[6]**

**11.** ⭐ Explain the folder and file structure of a Next.js App Router project with a suitable diagram. Describe the purpose of each important folder and configuration file. **[6]**

### 03. Routing and Navigation

**12.** What is the difference between catch-all `[...slug]` and optional catch-all `[[...slug]]` routes? Give example URLs that each one matches. **[3]**

**13.** What are route groups `(group)`? Explain how they help organize routes without changing the URL, with a folder structure. **[3]**

**14.** ⭐ Explain dynamic routes such as `[id]` with a folder structure. How does a page read the route parameter? Explain with an example. **[3]**

**15.** What is the difference between the `<Link>` component and the HTML `<a>` tag? Why should `<Link>` be used for navigation inside a Next.js application? **[3]**

**16.** ⭐ Explain file-based routing in the App Router with folder structures and examples. Cover static and nested routes, dynamic routes, catch-all routes, and navigation using `<Link>`, `useRouter()` and `redirect()`. **[6]**

**17.** ⭐ Explain dynamic routing in the App Router with folder structures and examples. Cover dynamic segments such as `[id]`, catch-all and optional catch-all routes, and the difference between `<Link>`, `useRouter()` and `redirect()` for navigation. **[6]**

### 04. Layouts

**18.** What is layout persistence? What stays the same when a user moves between pages that share a layout? **[3]**

**19.** How is a nested layout created? Explain with an example of a dashboard layout that has a sidebar. **[3]**

**20.** What is the root layout? Why must it contain the `<html>` and `<body>` tags? Explain with an example. **[3]**

**21.** How can a navbar and a footer be shared across all pages using a layout? Explain with an example. **[3]**

**22.** ⭐ What are layouts in the App Router? Explain the root layout and nested layouts, and how different sections of a website (public pages, user dashboard, admin panel) can use different layouts, with a folder structure and examples. **[6]**

---

## Part 2 — Rendering & Data

### 05. Server & Client Components

**23.** ⭐ Explain Server Components and Client Components with an example of each. When should you use a Client Component instead of a Server Component? **[3]**

**24.** ⭐ What is the `"use client"` directive? Explain with an example why hooks such as `useState` and event handlers such as `onClick` can be used only in Client Components. **[3]**

**25.** How can a Server Component pass data to a Client Component? What kind of data can be passed as props? **[3]**

**26.** What are the benefits of Server Components? Explain any four benefits. **[3]**

**27.** What are the limitations of Server Components? Explain what they cannot do and why. **[3]**

**28.** Compare Server Components and Client Components in detail: where they run, data fetching, interactivity, bundle size and access to secrets. Explain how both are used together, including the `children` pattern, with examples. **[6]**

### 06. Data Fetching & UI States

**29.** ⭐ Explain the special files `loading.tsx`, `error.tsx` and `not-found.tsx` with an example of each. When is each one shown to the user? **[3]**

**30.** ⭐ What is the difference between server-side and client-side data fetching? Explain with an example of each, and state which one is preferred for loading the initial data of a page. **[3]**

**31.** Why must `error.tsx` be a Client Component? What does the `reset()` function do? **[3]**

**32.** What is `<Suspense>`? How is it used to show a loading UI for one slow section of a page? Explain with an example. **[3]**

**33.** What is the difference between `not-found.tsx` and `error.tsx`? When is each one shown to the user? **[3]**

**34.** Explain data fetching in Server Components with examples. Cover fetching data with `async`/`await`, fetching independent data in parallel, showing a loading UI with `loading.tsx` and `<Suspense>`, and handling errors and missing data. **[6]**

**35.** ⭐ Explain UI states in Next.js with examples and a folder structure. Cover the loading state (`loading.tsx` and `<Suspense>`), the error state (`error.tsx` and `reset()`), and the not-found state (`not-found.tsx` and `notFound()`). **[6]**

### 07. Rendering

**36.** ⭐ What is the difference between static rendering and dynamic rendering? Give two examples of pages for each. **[3]**

**37.** What is Incremental Static Regeneration (ISR)? Explain with an example of a blog page that updates every hour. **[3]**

**38.** Why are SSR and SSG better than CSR for SEO? Explain with examples. **[3]**

**39.** What is Client-Side Rendering (CSR)? When should CSR be used in a Next.js application? Explain with an example. **[3]**

**40.** What is `generateStaticParams`? Explain how it is used to pre-render dynamic routes, with an example. **[3]**

**41.** How can you check whether a page is rendered statically or dynamically? Explain with an example using `Date.now()`. **[3]**

**42.** ⭐ Explain the rendering methods in Next.js: CSR, SSR, SSG and ISR. For each method, explain how it works, give one example and one suitable use case. End with a comparison table. **[6]**

**43.** ⭐ What is the difference between static rendering and dynamic rendering in Next.js? Explain how Next.js decides whether a page is static or dynamic, how `generateStaticParams` pre-renders dynamic routes, and how ISR keeps static pages up to date, with examples. **[6]**

**44.** How do you choose the right rendering strategy for a page in Next.js? Explain the questions you should ask, and give an example page for SSG, ISR, SSR and CSR. **[6]**

### 08. Caching & Revalidation

**45.** What is caching? Why does Next.js cache data and pages? **[3]**

**46.** What is the difference between time-based revalidation and on-demand revalidation? Give an example of each. **[3]**

**47.** What is the difference between `revalidatePath()` and `revalidateTag()`? When should each one be used? **[3]**

**48.** What is the Data Cache? How is it different from the Full Route Cache? **[3]**

**49.** Explain the `fetch` cache options `cache: "force-cache"`, `cache: "no-store"` and `next: { revalidate }` with an example of each. **[3]**

**50.** ⭐ Explain caching and revalidation in Next.js. Cover what caching is, time-based revalidation using `export const revalidate`, on-demand revalidation using `revalidatePath()` and `revalidateTag()`, and the difference between the two, with examples. **[6]**

**51.** ⭐ Explain the caching layers in Next.js (Request Memoization, Data Cache, Full Route Cache and Client Router Cache) with a simple diagram and an example of each. **[6]**

**52.** Explain the common caching mistakes in Next.js applications and the best practices to avoid them, with examples. **[6]**

---

## Part 3 — Forms & Backend

### 09. Forms & Validation

**53.** Why is server-side validation needed even when client-side validation is used? **[3]**

**54.** Explain the HTML validation attributes `required`, `minLength`, `maxLength`, `pattern` and `type="email"` with an example form. **[3]**

**55.** What is the difference between client-side validation and server-side validation? Give an example of each. **[3]**

**56.** What is React Hook Form? Explain `register`, `handleSubmit` and `formState.errors` with an example of a login form. **[3]**

**57.** Why is accessibility important in forms? Explain how to make a form accessible, with an example. **[3]**

**58.** What is Zod? Explain how to create a Zod schema for a registration form (name, email, password), how the data is validated, and how errors are shown to the user. Also explain how React Hook Form is used with Zod, with examples. **[6]**

**59.** Explain form handling and validation in Next.js with examples. Cover HTML forms, client-side and server-side validation, showing error messages, and handling submission states such as loading and success. **[6]**

### 10. Server Actions

**60.** What are Server Actions? Explain with a simple example of adding a todo item. **[3]**

**61.** Why must a Server Action validate its data and check authentication, even when it is called only from your own form? **[3]**

**62.** How do you refresh data and redirect the user after a Server Action completes successfully? Explain with an example. **[3]**

**63.** What is the difference between expected errors and unexpected errors in Server Actions? Explain how each should be handled, with examples. **[3]**

**64.** How can a Server Action be called outside a form, for example from a button click? Explain with an example. **[3]**

**65.** ⭐ What are Server Actions? Explain the following with examples: the `"use server"` directive, using a Server Action with a `<form>`, validating form data inside the action, showing errors and a pending state using `useActionState`, and revalidating data and redirecting the user after a successful change. **[6]**

**66.** ⭐ Explain with examples how Server Actions are used to create, update and delete data, how they return success and error results, and the difference between expected errors and unexpected errors. **[6]**

### 11. Backend & API Route Handlers

**67.** What is a Route Handler? How is it different from a Server Action? **[3]**

**68.** When should you use a Route Handler instead of a Server Action? Explain with three examples. **[3]**

**69.** How does a Route Handler read route parameters, query parameters and the request body? Explain with examples. **[3]**

**70.** Explain the HTTP methods `GET`, `POST`, `PATCH` and `DELETE`, and how each one is handled in a Route Handler. **[3]**

**71.** Explain the common HTTP status codes 200, 201, 400, 401, 404 and 500, and when a Route Handler should return each one. **[3]**

**72.** ⭐ What is a Route Handler, and how is it different from a Server Action? Explain with a suitable example of a products API. Design the file and folder structure for `/api/products` and `/api/products/[id]`, and explain the CRUD operations `GET`, `POST`, `PATCH` and `DELETE` with suitable status codes. **[6]**

**73.** ⭐ Explain the recommended backend folder structure of a Next.js application with a suitable diagram. Describe the purpose of each folder, and explain where Route Handlers, Server Actions, models and database code should be placed. **[6]**

**74.** Compare Server Actions and Route Handlers in detail. Cover how each is defined and called, who can use each, which HTTP methods each supports, and when each should be used. End with a comparison table. **[6]**

---

## Part 4 — Auth & State

### 13. Authentication & Authorization

**75.** ⭐ What is the difference between authentication and authorization? Explain with examples, and explain why authorization must always be checked on the server. **[3]**

**76.** ⭐ What are cookies, and why are they used to store sessions? Explain the secure cookie options `httpOnly`, `secure`, `sameSite` and `maxAge`, with an example of a session cookie. **[3]**

**77.** What is Auth.js (NextAuth)? Explain its main features and the types of providers it supports. **[3]**

**78.** Explain the common authentication approaches used in web applications, such as session-based and token-based (JWT) authentication. **[3]**

**79.** How can pages and Server Actions be protected so that only logged-in users can use them? Explain with examples. **[3]**

### 14. State Management

**80.** ⭐ What is the difference between local state and global state? Explain with examples, and explain why a library such as Zustand is used for global state. **[3]**

**81.** ⭐ What is Zustand? Explain how a Zustand store is created and used in a component, with an example such as a theme or counter store. **[3]**

**82.** What is the difference between server state and client state? Give examples of each. **[3]**

**83.** How is Zustand state saved in `localStorage` using the `persist` middleware? Explain with an example of a cart store. **[3]**

**84.** Compare Zustand and Redux Toolkit. When would you choose each one? **[3]**

---

## Part 5 — Advanced & Production

### 16. Images, Fonts & Performance

**85.** ⭐ Explain `next/image` and `next/font` with an example of each. What performance benefits does each one provide? **[3]**

**86.** ⭐ What is code splitting? Explain how dynamic imports using `next/dynamic` reduce the bundle size, with an example. **[3]**

**87.** Why does web performance matter? Explain how a slow website affects users and SEO. **[3]**

**88.** What causes large JavaScript bundles in a Next.js application, and how can they be reduced? **[3]**

**89.** Explain the performance features of Next.js with examples: `next/image`, `next/font`, code splitting and dynamic imports, and avoiding unnecessary Client Components. **[6]**

### 17. SEO & Metadata

**90.** ⭐ What are `sitemap.ts` and `robots.ts` in Next.js? Explain the purpose of each in SEO, with an example of each. **[3]**

**91.** What are Open Graph tags? Why are they important when a page is shared on social media? Explain with an example. **[3]**

**92.** ⭐ Explain the Metadata API in Next.js. Explain static metadata using the `metadata` object and dynamic metadata using `generateMetadata()`, with an example of each. **[3]**

**93.** What is a canonical URL? Why is it important for SEO? Explain with an example. **[3]**

**94.** Why should private pages, such as a user dashboard, not be indexed by search engines? How can you prevent them from being indexed? **[3]**

**95.** ⭐ Explain SEO and metadata in Next.js with examples. Cover static metadata using the `metadata` object, dynamic metadata using `generateMetadata()`, Open Graph tags, and `sitemap.ts` and `robots.ts`. **[6]**

### 18. Proxy & Request Interception

**96.** ⭐ What is the difference between a redirect and a rewrite in `proxy.ts`? Explain with an example of each. **[3]**

**97.** ⭐ Explain how `proxy.ts` can redirect users who are not logged in to the login page, with an example. Why should a proxy be kept lightweight? **[3]**

**98.** ⭐ What is the `matcher` config in `proxy.ts`? Explain with examples of paths to include and paths to exclude. **[3]**

**99.** What is the difference between `proxy.ts` and a Route Handler? When should each one be used? **[3]**

**100.** What is `proxy.ts` in Next.js 16? Explain why it is used, the difference between a proxy and a Route Handler, redirect vs rewrite, and the `matcher` config, with examples. **[6]**

