# Next.js — MCQ Question Bank

**1.** Next.js is a framework built on top of which library?

- (A) React
- (B) Vue
- (C) Svelte
- (D) Angular

**Answer: (A)** React

**2.** Which company created and maintains Next.js?

- (A) Microsoft
- (B) Google
- (C) Meta
- (D) Vercel

**Answer: (D)** Vercel

**3.** React is best described as a:

- (A) CSS framework
- (B) JavaScript library for building user interfaces
- (C) database management system
- (D) full-stack web framework

**Answer: (B)** JavaScript library for building user interfaces

**4.** Next.js is best described as a:

- (A) CSS library for styling components
- (B) NoSQL database
- (C) React framework for building full-stack web applications
- (D) testing tool for React apps

**Answer: (C)** React framework for building full-stack web applications

**5.** What is the main SEO problem of a traditional React single-page application (SPA)?

- (A) It cannot use JavaScript
- (B) It cannot run in the browser
- (C) It cannot use components
- (D) The first HTML sent to the browser is almost empty

**Answer: (D)** The first HTML sent to the browser is almost empty

**6.** Which of the following is **not** a built-in feature of Next.js?

- (A) A built-in database
- (B) File-based routing
- (C) Server-side rendering
- (D) Image optimization

**Answer: (A)** A built-in database

**7.** Which command creates a new Next.js project?

- (A) `npx next new`
- (B) `npm install next-app`
- (C) `npx create-next-app@latest`
- (D) `npm create react-next`

**Answer: (C)** `npx create-next-app@latest`

**8.** Which command starts the Next.js development server?

- (A) `npm run build`
- (B) `npm run dev`
- (C) `npm start`
- (D) `npm run serve`

**Answer: (B)** `npm run dev`

**9.** On which port does the Next.js development server run by default?

- (A) 5173
- (B) 4200
- (C) 3000
- (D) 8080

**Answer: (C)** 3000

**10.** Which command creates an optimized production build of a Next.js app?

- (A) `npm run prod`
- (B) `npm run build`
- (C) `npm run dev`
- (D) `npm run compile`

**Answer: (B)** `npm run build`

**11.** Which command runs the production server after the app has been built?

- (A) `npm run dev`
- (B) `npm run preview`
- (C) `npm run build`
- (D) `npm start`

**Answer: (D)** `npm start`

**12.** Which folder is used to serve static files such as images and the favicon?

- (A) `public/`
- (B) `assets/`
- (C) `static/`
- (D) `src/`

**Answer: (A)** `public/`

**13.** Which file is used to configure Next.js settings for a project?

- (A) `next.config.ts`
- (B) `package.json`
- (C) `.env.local`
- (D) `tsconfig.json`

**Answer: (A)** `next.config.ts`

**14.** Where are environment variables for local development usually stored?

- (A) `tsconfig.json`
- (B) `next.config.ts`
- (C) `.env.local`
- (D) `package.json`

**Answer: (C)** `.env.local`

**15.** Which folder name creates a dynamic route for a product page such as `/products/101`?

- (A) `products/{id}`
- (B) `products/(id)`
- (C) `products/:id`
- (D) `products/[id]`

**Answer: (D)** `products/[id]`

**16.** Which file makes a route segment publicly accessible as a page?

- (A) `loading.tsx`
- (B) `page.tsx`
- (C) `layout.tsx`
- (D) `template.tsx`

**Answer: (B)** `page.tsx`

**17.** The file `app/about/page.tsx` is shown at which URL?

- (A) `/pages/about`
- (B) `/about`
- (C) `/app/about`
- (D) `/about/page`

**Answer: (B)** `/about`

**18.** Which URL is matched by `app/blog/[slug]/page.tsx`?

- (A) `/blog/hello-world`
- (B) `/hello-world`
- (C) `/blog/2024/hello-world`
- (D) `/blog`

**Answer: (A)** `/blog/hello-world`

**19.** What is the syntax of a catch-all route segment?

- (A) `@slug`
- (B) `(slug)`
- (C) `[slug]`
- (D) `[...slug]`

**Answer: (D)** `[...slug]`

**20.** What is the syntax of an optional catch-all route segment?

- (A) `[slug?]`
- (B) `((slug))`
- (C) `[[...slug]]`
- (D) `[...slug]`

**Answer: (C)** `[[...slug]]`

**21.** Which URL is matched by `app/docs/[[...slug]]/page.tsx` but **not** by `app/docs/[...slug]/page.tsx`?

- (A) `/docs`
- (B) `/docs/a/b/c`
- (C) `/docs/intro`
- (D) `/docs/intro/setup`

**Answer: (A)** `/docs`

**22.** For the URL `/shop/a/b/c` and the route `app/shop/[...slug]/page.tsx`, what is the value of `slug`?

- (A) `["shop", "a", "b", "c"]`
- (B) `"c"`
- (C) `"a/b/c"`
- (D) `["a", "b", "c"]`

**Answer: (D)** `["a", "b", "c"]`

**23.** What is the syntax of a route group?

- (A) `@marketing`
- (B) `(marketing)`
- (C) `[marketing]`
- (D) `_marketing`

**Answer: (B)** `(marketing)`

**24.** What is the main purpose of a route group?

- (A) To create a dynamic segment
- (B) To hide pages from search engines
- (C) To organize routes without changing the URL
- (D) To create a parallel route slot

**Answer: (C)** To organize routes without changing the URL

**25.** Which folder name creates a private folder that is not routable?

- (A) `[components]`
- (B) `(components)`
- (C) `_components`
- (D) `@components`

**Answer: (C)** `_components`

**26.** Which component is used for client-side navigation between pages?

- (A) `<Navigate>`
- (B) `<a>`
- (C) `<Route>`
- (D) `<Link>`

**Answer: (D)** `<Link>`

**27.** The `<Link>` component is imported from:

- (A) `next/router`
- (B) `next/link`
- (C) `react-router-dom`
- (D) `next/navigation`

**Answer: (B)** `next/link`

**28.** Which file is required in every App Router project and must contain the `<html>` and `<body>` tags?

- (A) `app/layout.tsx`
- (B) `app/page.tsx`
- (C) `pages/_document.tsx`
- (D) `app/template.tsx`

**Answer: (A)** `app/layout.tsx`

**29.** Which prop does a layout receive to render the page or nested layout inside it?

- (A) `page`
- (B) `children`
- (C) `content`
- (D) `slot`

**Answer: (B)** `children`

**30.** What must the root layout contain?

- (A) Only a `<head>` tag
- (B) A `<div id="root">` element
- (C) A `<main>` tag only
- (D) The `<html>` and `<body>` tags

**Answer: (D)** The `<html>` and `<body>` tags

**31.** When a user moves between two pages that share a layout, the layout:

- (A) Loses all its state
- (B) Is fully reloaded from the server
- (C) Keeps its state and is not re-mounted
- (D) Is unmounted and mounted again

**Answer: (C)** Keeps its state and is not re-mounted

**32.** Which file is similar to a layout but is re-mounted on every navigation?

- (A) `template.tsx`
- (B) `page.tsx`
- (C) `default.tsx`
- (D) `layout.tsx`

**Answer: (A)** `template.tsx`

**33.** Where should a layout that applies only to the `/dashboard` section be created?

- (A) `app/dashboard/page.tsx`
- (B) `app/dashboard/layout.tsx`
- (C) `app/layout.tsx`
- (D) `app/layouts/dashboard.tsx`

**Answer: (B)** `app/dashboard/layout.tsx`

**34.** How is a nested layout combined with its parent layout?

- (A) The parent layout is ignored
- (B) Both layouts are shown side by side
- (C) The nested layout replaces the root layout
- (D) The nested layout is wrapped inside the parent layout

**Answer: (D)** The nested layout is wrapped inside the parent layout

**35.** In the App Router, components are by default:

- (A) Web Components
- (B) Client Components
- (C) Server Components
- (D) Static HTML only

**Answer: (C)** Server Components

**36.** Which directive must be written at the top of a file to make it a Client Component?

- (A) `"use client"`
- (B) `"use strict"`
- (C) `"use browser"`
- (D) `"use server"`

**Answer: (A)** `"use client"`

**37.** Where must the `"use client"` directive be written?

- (A) Inside the component's return statement
- (B) In `next.config.ts`
- (C) At the top of the file, before the imports
- (D) At the end of the file

**Answer: (C)** At the top of the file, before the imports

**38.** Which of these can be used **only** in a Client Component?

- (A) Importing another component
- (B) `useState`
- (C) `fetch()`
- (D) Returning JSX

**Answer: (B)** `useState`

**39.** Which of these is allowed in a Server Component but **not** in a Client Component?

- (A) Making the component `async` and using `await` to fetch data
- (B) Using an `onClick` handler
- (C) Using `useState`
- (D) Using `useEffect`

**Answer: (A)** Making the component `async` and using `await` to fetch data

**40.** Where do Server Components run?

- (A) In a service worker
- (B) Only on the user's device
- (C) Only in the browser
- (D) Only on the server

**Answer: (D)** Only on the server

**41.** What is a main benefit of Server Components?

- (A) Less JavaScript is sent to the browser
- (B) They can handle click events
- (C) They can use `useState`
- (D) They can access `window`

**Answer: (A)** Less JavaScript is sent to the browser

**42.** Which type of component can safely use secret API keys and access the database directly?

- (A) Client Component
- (B) Neither
- (C) Server Component
- (D) Both, with no difference

**Answer: (C)** Server Component

**43.** Which browser API can be used **only** in a Client Component?

- (A) The `fs` module
- (B) `cookies()` from `next/headers`
- (C) `headers()` from `next/headers`
- (D) `localStorage`

**Answer: (D)** `localStorage`

**44.** When a file has `"use client"`, the components it imports:

- (A) Stay Server Components
- (B) Also become part of the client bundle
- (C) Cause a build error
- (D) Are ignored

**Answer: (B)** Also become part of the client bundle

**45.** Which special file shows a fallback UI while a route segment is loading?

- (A) `suspense.tsx`
- (B) `loading.tsx`
- (C) `pending.tsx`
- (D) `fallback.tsx`

**Answer: (B)** `loading.tsx`

**46.** Which function is called inside a Server Component to show the 404 page when data is not found?

- (A) `error()`
- (B) `throw404()`
- (C) `notFound()`
- (D) `redirect()`

**Answer: (C)** `notFound()`

**47.** The `error.tsx` file must be a:

- (A) Server Component
- (B) Route Handler
- (C) `async` component
- (D) Client Component

**Answer: (D)** Client Component

**48.** Which props does an `error.tsx` component receive?

- (A) `error` and `reset`
- (B) `children` and `slot`
- (C) `request` and `response`
- (D) `params` and `searchParams`

**Answer: (A)** `error` and `reset`

**49.** What does the `reset()` function in `error.tsx` do?

- (A) Logs the user out
- (B) Reloads the whole browser window
- (C) Tries to render the route segment again
- (D) Clears all cached data

**Answer: (C)** Tries to render the route segment again

**50.** Which file handles errors that happen in the root layout?

- (A) `error.tsx`
- (B) `root-error.tsx`
- (C) `not-found.tsx`
- (D) `global-error.tsx`

**Answer: (D)** `global-error.tsx`

**51.** `loading.tsx` works by wrapping the page in a React:

- (A) Fragment
- (B) `<Suspense>` boundary
- (C) Context provider
- (D) Error boundary

**Answer: (B)** `<Suspense>` boundary

**52.** Which prop of `<Suspense>` sets the UI shown while content is loading?

- (A) `fallback`
- (B) `placeholder`
- (C) `pending`
- (D) `loading`

**Answer: (A)** `fallback`

**53.** How is data fetched in a Server Component?

- (A) By making the component `async` and using `await`
- (B) By using `componentDidMount`
- (C) By using `useEffect`
- (D) By using `getInitialProps`

**Answer: (A)** By making the component `async` and using `await`

**54.** Which function is used to pre-render dynamic routes at build time?

- (A) `revalidatePath`
- (B) `getServerSideProps`
- (C) `generateStaticParams`
- (D) `generateMetadata`

**Answer: (C)** `generateStaticParams`

**55.** Which rendering method builds the page in the browser using JavaScript?

- (A) SSR
- (B) ISR
- (C) SSG
- (D) CSR

**Answer: (D)** CSR

**56.** Which rendering method regenerates a static page in the background after a set amount of time?

- (A) SSG
- (B) ISR
- (C) SSR
- (D) CSR

**Answer: (B)** ISR

**57.** In Server-Side Rendering (SSR), the HTML is generated:

- (A) On the server for every request
- (B) Only when the cache is cleared
- (C) Only in the browser
- (D) Once at build time

**Answer: (A)** On the server for every request

**58.** In Static Site Generation (SSG), the HTML is generated:

- (A) On every request
- (B) Only after the user logs in
- (C) Only in the browser
- (D) At build time

**Answer: (D)** At build time

**59.** Which rendering method is best for a blog post that rarely changes?

- (A) CSR
- (B) Rendering on every request
- (C) SSG
- (D) SSR

**Answer: (C)** SSG

**60.** Which rendering method is best for a user dashboard that shows personal data on every request?

- (A) SSG
- (B) SSR
- (C) Build-time rendering
- (D) ISR

**Answer: (B)** SSR

**61.** Which rendering method is best for a large product catalog whose prices change every few minutes?

- (A) ISR
- (B) Rendering only at build time
- (C) CSR only
- (D) SSG without revalidation

**Answer: (A)** ISR

**62.** Which of these makes a route dynamically rendered?

- (A) Importing a component
- (B) Using `next/image`
- (C) Exporting `metadata`
- (D) Calling `cookies()`

**Answer: (D)** Calling `cookies()`

**63.** What does `export const dynamic = "force-dynamic"` do?

- (A) Disables the route
- (B) Renders the route only at build time
- (C) Renders the route on every request
- (D) Renders the route only in the browser

**Answer: (C)** Renders the route on every request

**64.** What does `export const dynamic = "force-static"` do?

- (A) Turns the page into a Client Component
- (B) Forces the route to be rendered statically
- (C) Forces the route to be rendered on every request
- (D) Removes the page from the build

**Answer: (B)** Forces the route to be rendered statically

**65.** Which export regenerates a page at most once every 60 seconds?

- (A) `export const dynamic = 60`
- (B) `export const refresh = 60`
- (C) `export const cache = 60`
- (D) `export const revalidate = 60`

**Answer: (D)** `export const revalidate = 60`

**66.** Which function clears the cached data of a specific path on demand?

- (A) `clearCache()`
- (B) `revalidatePath()`
- (C) `refreshPath()`
- (D) `router.reload()`

**Answer: (B)** `revalidatePath()`

**67.** Which caching layer removes duplicate `fetch` calls with the same URL and options during a single server render?

- (A) Request Memoization
- (B) Data Cache
- (C) Full Route Cache
- (D) Client Router Cache

**Answer: (A)** Request Memoization

**68.** What does `revalidateTag()` do?

- (A) Clears every cache in the app
- (B) Clears the cache of a single path
- (C) Clears the cached data of all fetch requests with a given tag
- (D) Clears the browser cache

**Answer: (C)** Clears the cached data of all fetch requests with a given tag

**69.** How is a tag added to a `fetch` request?

- (A) `fetch(url, { tags: ["products"] })`
- (B) `fetch(url, { revalidate: "products" })`
- (C) `fetch(url, { cache: "products" })`
- (D) `fetch(url, { next: { tags: ["products"] } })`

**Answer: (D)** `fetch(url, { next: { tags: ["products"] } })`

**70.** Which `fetch` option skips the cache and fetches fresh data on every request?

- (A) `cache: "default-store"`
- (B) `cache: "no-store"`
- (C) `cache: "force-cache"`
- (D) `cache: "always"`

**Answer: (B)** `cache: "no-store"`

**71.** Which `fetch` option always uses cached data when it is available?

- (A) `cache: "reload"`
- (B) `cache: "skip"`
- (C) `cache: "force-cache"`
- (D) `cache: "no-store"`

**Answer: (C)** `cache: "force-cache"`

**72.** How do you make a single `fetch` request revalidate every hour?

- (A) `fetch(url, { next: { revalidate: 3600 } })`
- (B) `fetch(url, { expire: 3600 })`
- (C) `fetch(url, { revalidate: "1h" })`
- (D) `fetch(url, { cache: 3600 })`

**Answer: (A)** `fetch(url, { next: { revalidate: 3600 } })`

**73.** What does the Data Cache store?

- (A) Session cookies
- (B) Results of `fetch` requests across requests and deployments
- (C) Data in the browser's memory
- (D) Data only for a single render

**Answer: (B)** Results of `fetch` requests across requests and deployments

**74.** What does the Full Route Cache store?

- (A) Environment variables
- (B) Only images
- (C) Data in the browser
- (D) The rendered HTML and RSC payload of static routes on the server

**Answer: (D)** The rendered HTML and RSC payload of static routes on the server

**75.** What does the Client Router Cache store?

- (A) Fetch results across deployments
- (B) Images on a CDN
- (C) Visited route segments in the browser's memory
- (D) Database records on the server

**Answer: (C)** Visited route segments in the browser's memory

**76.** Which Zod method validates data and returns a success or error result **without throwing** an error?

- (A) `safeParse()`
- (B) `check()`
- (C) `parse()`
- (D) `validate()`

**Answer: (A)** `safeParse()`

**77.** Which library is commonly used with Next.js to define a schema and validate form data?

- (A) Express
- (B) Zod
- (C) Lodash
- (D) Axios

**Answer: (B)** Zod

**78.** What does Zod's `parse()` do when the data is invalid?

- (A) Throws an error
- (B) Ignores the invalid fields
- (C) Returns `false`
- (D) Returns `null`

**Answer: (A)** Throws an error

**79.** How is an object schema created in Zod?

- (A) `z.model({ ... })`
- (B) `z.schema({ ... })`
- (C) `z.object({ ... })`
- (D) `z.form({ ... })`

**Answer: (C)** `z.object({ ... })`

**80.** How do you get a TypeScript type from a Zod schema?

- (A) `typeof schema.type`
- (B) `z.type(schema)`
- (C) `schema.toType()`
- (D) `z.infer<typeof schema>`

**Answer: (D)** `z.infer<typeof schema>`

**81.** Which property of the `safeParse()` result tells whether validation passed?

- (A) `success`
- (B) `passed`
- (C) `valid`
- (D) `ok`

**Answer: (A)** `success`

**82.** Which HTML attribute makes a form field mandatory?

- (A) `mandatory`
- (B) `required`
- (C) `needed`
- (D) `validate`

**Answer: (B)** `required`

**83.** Which HTML attribute sets the minimum number of characters in a text field?

- (A) `minChars`
- (B) `min`
- (C) `minLength`
- (D) `size`

**Answer: (C)** `minLength`

**84.** Which HTML attribute checks a field's value against a regular expression?

- (A) `match`
- (B) `format`
- (C) `regex`
- (D) `pattern`

**Answer: (D)** `pattern`

**85.** Which directive marks a function as a Server Action?

- (A) `"use client"`
- (B) `"use action"`
- (C) `"use server"`
- (D) `"use strict"`

**Answer: (C)** `"use server"`

**86.** Which hook is used to show errors and a pending state for a form that uses a Server Action?

- (A) `useEffect`
- (B) `useActionState`
- (C) `useState`
- (D) `useRouter`

**Answer: (B)** `useActionState`

**87.** Where do Server Actions run?

- (A) In a service worker
- (B) In the CDN
- (C) In the browser
- (D) On the server

**Answer: (D)** On the server

**88.** How is a Server Action connected to a form?

- (A) `<form action={createTodo}>`
- (B) `<form method={createTodo}>`
- (C) `<form href={createTodo}>`
- (D) `<form onSubmit={createTodo}>`

**Answer: (A)** `<form action={createTodo}>`

**89.** When a Server Action is used as a form action, what does it receive?

- (A) A `Response` object
- (B) A `Request` object
- (C) A `FormData` object
- (D) A JSON string

**Answer: (C)** A `FormData` object

**90.** `useActionState` is imported from:

- (A) `react`
- (B) `next/server`
- (C) `next/form`
- (D) `next/navigation`

**Answer: (A)** `react`

**91.** Which hook gives the pending status of the `<form>` it is used inside?

- (A) `useParams`
- (B) `useRouter`
- (C) `useEffect`
- (D) `useFormStatus`

**Answer: (D)** `useFormStatus`

**92.** Which HTTP method is used to call a Server Action?

- (A) `PUT`
- (B) `POST`
- (C) `DELETE`
- (D) `GET`

**Answer: (B)** `POST`

**93.** What happens when `"use server"` is written at the top of a file?

- (A) The directive is ignored
- (B) The file becomes a Route Handler
- (C) The file runs only in the browser
- (D) Every exported function in the file becomes a Server Action

**Answer: (D)** Every exported function in the file becomes a Server Action

**94.** Which JavaScript method is used to pass an extra argument, such as a product id, to a Server Action?

- (A) `reduce()`
- (B) `filter()`
- (C) `bind()`
- (D) `map()`

**Answer: (C)** `bind()`

**95.** A Route Handler for an API endpoint must be written in a file named:

- (A) `route.ts`
- (B) `server.ts`
- (C) `handler.ts`
- (D) `api.ts`

**Answer: (A)** `route.ts`

**96.** Which function is used to return a JSON response from a Route Handler?

- (A) `res.send()`
- (B) `NextResponse.json()`
- (C) `render.json()`
- (D) `sendJSON()`

**Answer: (B)** `NextResponse.json()`

**97.** Which HTTP status code should be returned when a new product is created successfully?

- (A) 204
- (B) 200
- (C) 404
- (D) 201

**Answer: (D)** 201

**98.** `NextResponse` is imported from:

- (A) `next/navigation`
- (B) `next/server`
- (C) `next/api`
- (D) `next/response`

**Answer: (B)** `next/server`

**99.** How is a `GET` handler defined in a Route Handler?

- (A) `export default function get()`
- (B) `app.get("/", handler)`
- (C) `export async function GET(request)`
- (D) `export const handleGet = ()`

**Answer: (C)** `export async function GET(request)`

**100.** How is the JSON body of a request read in a Route Handler?

- (A) `await request.json()`
- (B) `JSON.parse(request)`
- (C) `request.data`
- (D) `request.body.json`

**Answer: (A)** `await request.json()`

**101.** How is the query parameter `q` read in a Route Handler?

- (A) `request.query.q`
- (B) `request.body.q`
- (C) `request.params.q`
- (D) `request.nextUrl.searchParams.get("q")`

**Answer: (D)** `request.nextUrl.searchParams.get("q")`

**102.** In `app/api/products/[id]/route.ts`, how is the `id` read?

- (A) `request.query.id`
- (B) `process.env.id`
- (C) From the second argument: `const { id } = await params`
- (D) `request.id`

**Answer: (C)** From the second argument: `const { id } = await params`

**103.** The file `app/api/products/route.ts` handles requests to which URL?

- (A) `/api/products`
- (B) `/products`
- (C) `/api/products/route`
- (D) `/app/api/products`

**Answer: (A)** `/api/products`

**104.** Can `route.ts` and `page.tsx` be placed in the same route folder?

- (A) Yes, but only in production
- (B) No, they conflict
- (C) Yes, but only in `app/api/`
- (D) Yes, always

**Answer: (B)** No, they conflict

**105.** Which status code means the request had invalid input?

- (A) 500
- (B) 400
- (C) 200
- (D) 301

**Answer: (B)** 400

**106.** Which status code means the user is not logged in (not authenticated)?

- (A) 409
- (B) 403
- (C) 404
- (D) 401

**Answer: (D)** 401

**107.** Which cookie option prevents JavaScript in the browser from reading a cookie?

- (A) `httpOnly`
- (B) `maxAge`
- (C) `secure`
- (D) `sameSite`

**Answer: (A)** `httpOnly`

**108.** Which cookie option makes sure a cookie is sent only over HTTPS?

- (A) `path`
- (B) `httpOnly`
- (C) `secure`
- (D) `sameSite`

**Answer: (C)** `secure`

**109.** Checking whether a logged-in user has the admin role before allowing them to delete a product is an example of:

- (A) Authorization
- (B) Validation
- (C) Authentication
- (D) Caching

**Answer: (A)** Authorization

**110.** What is authentication?

- (A) Validating form data
- (B) Verifying who the user is
- (C) Encrypting the database
- (D) Deciding what the user is allowed to do

**Answer: (B)** Verifying who the user is

**111.** What is authorization?

- (A) Creating a new account
- (B) Hashing a password
- (C) Deciding what a user is allowed to do
- (D) Verifying who the user is

**Answer: (C)** Deciding what a user is allowed to do

**112.** The `sameSite` cookie option mainly helps protect against:

- (A) SQL injection
- (B) Slow page loads
- (C) Image theft
- (D) CSRF attacks

**Answer: (D)** CSRF attacks

**113.** In what unit is the `maxAge` cookie option set?

- (A) Minutes
- (B) Seconds
- (C) Days
- (D) Milliseconds

**Answer: (B)** Seconds

**114.** In Next.js 15 and later, how are cookies read in a Server Component?

- (A) `useCookies()` from `react`
- (B) `localStorage.getItem()`
- (C) `const cookieStore = await cookies()` from `next/headers`
- (D) `document.cookie`

**Answer: (C)** `const cookieStore = await cookies()` from `next/headers`

**115.** How should passwords be stored in the database?

- (A) Hashed, for example with bcrypt
- (B) Encoded with Base64
- (C) As plain text
- (D) Inside a cookie

**Answer: (A)** Hashed, for example with bcrypt

**116.** Which library is commonly used for global client state in a Next.js application?

- (A) Zod
- (B) Mongoose
- (C) Axios
- (D) Zustand

**Answer: (D)** Zustand

**117.** Which Zustand middleware saves the store's data in `localStorage`?

- (A) `devtools`
- (B) `storage`
- (C) `persist`
- (D) `immer`

**Answer: (C)** `persist`

**118.** Which function creates a Zustand store?

- (A) `useStore` from `next`
- (B) `create` from `zustand`
- (C) `createStore` from `react`
- (D) `makeStore` from `zustand`

**Answer: (B)** `create` from `zustand`

**119.** Which function updates the state inside a Zustand store?

- (A) `set`
- (B) `dispatch`
- (C) `update`
- (D) `setState` from React

**Answer: (A)** `set`

**120.** Which function reads the current state inside a Zustand action?

- (A) `select`
- (B) `read`
- (C) `fetch`
- (D) `get`

**Answer: (D)** `get`

**121.** Does Zustand require a Provider component to wrap the app?

- (A) No
- (B) Yes, always
- (C) Yes, but only in production
- (D) Yes, but only in layouts

**Answer: (A)** No

**122.** What is local state?

- (A) State shared across the whole app
- (B) Data stored in the database
- (C) Data stored in cookies
- (D) State that belongs to a single component, usually created with `useState`

**Answer: (D)** State that belongs to a single component, usually created with `useState`

**123.** What is global state?

- (A) Environment variables
- (B) State that is shared across many components
- (C) State stored only on the server
- (D) State used by one component only

**Answer: (B)** State that is shared across many components

**124.** How is a parallel route slot named in the App Router?

- (A) `(analytics)`
- (B) `_analytics`
- (C) `@analytics`
- (D) `[analytics]`

**Answer: (C)** `@analytics`

**125.** Which file is rendered in a parallel route slot when no matching page is found for the current URL?

- (A) `not-found.tsx`
- (B) `default.tsx`
- (C) `fallback.tsx`
- (D) `page.tsx`

**Answer: (B)** `default.tsx`

**126.** What do parallel routes allow you to do?

- (A) Run two servers at once
- (B) Create two root layouts
- (C) Render more than one page in the same layout at the same time
- (D) Fetch data in parallel

**Answer: (C)** Render more than one page in the same layout at the same time

**127.** How does a layout receive the content of a parallel route slot such as `@team`?

- (A) As a prop named `team`
- (B) Only through `children`
- (C) Through an environment variable
- (D) Through React Context

**Answer: (A)** As a prop named `team`

**128.** Do parallel route slots such as `@analytics` appear in the URL?

- (A) Yes, as a query parameter
- (B) Yes, but only in production
- (C) Yes, always
- (D) No

**Answer: (D)** No

**129.** Which convention intercepts a route at the same level?

- (A) `(...)`
- (B) `(..)`
- (C) `(.)`
- (D) `[.]`

**Answer: (C)** `(.)`

**130.** Which component is used to display optimized images in Next.js?

- (A) `<Img>` from `next/media`
- (B) `<Picture>` from `next/picture`
- (C) `<img>` from HTML
- (D) `<Image>` from `next/image`

**Answer: (D)** `<Image>` from `next/image`

**131.** Which function is used to lazy-load a component, so that its code is downloaded only when it is needed?

- (A) `loadComponent()` from `next/load`
- (B) `dynamic()` from `next/dynamic`
- (C) `defer()` from `next/script`
- (D) `lazyImport()` from `next/lazy`

**Answer: (B)** `dynamic()` from `next/dynamic`

**132.** How does `next/image` help prevent layout shift?

- (A) By requiring `width` and `height` (or `fill`) so space is reserved
- (B) By loading every image first
- (C) By removing images on mobile
- (D) By converting images to text

**Answer: (A)** By requiring `width` and `height` (or `fill`) so space is reserved

**133.** By default, images below the visible part of the page are loaded by `next/image`:

- (A) Only after the user clicks them
- (B) Never
- (C) All at once when the page loads
- (D) Lazily, when they come near the viewport

**Answer: (D)** Lazily, when they come near the viewport

**134.** Which `next.config.ts` option allows images from an external domain?

- (A) `images.cdn`
- (B) `images.remotePatterns`
- (C) `externalImages`
- (D) `images.allowAll`

**Answer: (B)** `images.remotePatterns`

**135.** What does the `fill` prop on `<Image>` do?

- (A) Fills the image with a color
- (B) Makes the image full screen
- (C) Makes the image fill its parent element
- (D) Repeats the image

**Answer: (C)** Makes the image fill its parent element

**136.** How does `next/font/google` load Google Fonts?

- (A) Downloads the fonts at build time and serves them from your own domain
- (B) Loads them only on mobile
- (C) Loads them from Google on every request
- (D) Converts them to images

**Answer: (A)** Downloads the fonts at build time and serves them from your own domain

**137.** What is a main benefit of `next/font`?

- (A) It translates text
- (B) It adds animations to text
- (C) It removes all CSS
- (D) No layout shift from fonts and no extra request to Google from the browser

**Answer: (D)** No layout shift from fonts and no extra request to Google from the browser

**138.** Which function is used to create dynamic page titles and descriptions based on route parameters?

- (A) `generateMetadata`
- (B) `setTitle`
- (C) `useMetadata`
- (D) `getStaticProps`

**Answer: (A)** `generateMetadata`

**139.** Which file tells search engines which pages they are allowed to crawl?

- (A) `manifest.ts`
- (B) `sitemap.ts`
- (C) `robots.ts`
- (D) `metadata.ts`

**Answer: (C)** `robots.ts`

**140.** Which file gives search engines a list of the URLs on your website?

- (A) `layout.tsx`
- (B) `sitemap.ts`
- (C) `robots.ts`
- (D) `route.ts`

**Answer: (B)** `sitemap.ts`

**141.** How is static metadata added to a page or layout?

- (A) `document.title = "..."`
- (B) `useMetadata({ ... })`
- (C) `<Head>` from `next/head` in the App Router
- (D) `export const metadata = { ... }`

**Answer: (D)** `export const metadata = { ... }`

**142.** What do Open Graph tags control?

- (A) Which users can log in
- (B) How a link preview looks when the page is shared on social media
- (C) Which pages are cached
- (D) How fast the page loads

**Answer: (B)** How a link preview looks when the page is shared on social media

**143.** How do you make every page title end with "| My Shop"?

- (A) `title: "My Shop" + page`
- (B) `title: { suffix: "My Shop" }`
- (C) `title: { template: "%s | My Shop", default: "My Shop" }`
- (D) `titleSuffix: "My Shop"`

**Answer: (C)** `title: { template: "%s | My Shop", default: "My Shop" }`

**144.** How is a canonical URL set in the Metadata API?

- (A) `alternates: { canonical: "https://example.com/page" }`
- (B) `robots: { canonical: "..." }`
- (C) `openGraph: { canonical: "..." }`
- (D) `canonical: true`

**Answer: (A)** `alternates: { canonical: "https://example.com/page" }`

**145.** In Next.js 16, the file used to intercept requests before they reach a route is named:

- (A) `middleware.ts`
- (B) `interceptor.ts`
- (C) `guard.ts`
- (D) `proxy.ts`

**Answer: (D)** `proxy.ts`

**146.** Which config option limits `proxy.ts` to run only on specific paths?

- (A) `include`
- (B) `matcher`
- (C) `paths`
- (D) `routes`

**Answer: (B)** `matcher`

**147.** What is the name of the function exported from `proxy.ts` in Next.js 16?

- (A) `middleware`
- (B) `intercept`
- (C) `proxy`
- (D) `handler`

**Answer: (C)** `proxy`

**148.** Where is the `proxy.ts` file placed?

- (A) In the project root (or `src/`), at the same level as `app/`
- (B) Inside `app/api/`
- (C) Inside every route folder
- (D) Inside `public/`

**Answer: (A)** In the project root (or `src/`), at the same level as `app/`

**149.** Which function lets the request continue to its route without changes?

- (A) `NextResponse.pass()`
- (B) `NextResponse.skip()`
- (C) `NextResponse.next()`
- (D) `NextResponse.continue()`

**Answer: (C)** `NextResponse.next()`

**150.** How do you redirect a user to `/login` from `proxy.ts`?

- (A) `NextResponse.redirect(new URL("/login", request.url))`
- (B) `window.location = "/login"`
- (C) `router.push("/login")`
- (D) `redirect("/login")` from `react`

**Answer: (A)** `NextResponse.redirect(new URL("/login", request.url))`
