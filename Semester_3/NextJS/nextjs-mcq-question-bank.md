# Next.js — MCQ Question Bank

**1.** Next.js is a framework built on top of which library?

- (A) React
- (B) Vue
- (C) Svelte
- (D) Angular

**Answer: (A)** React

**2.** What is the main SEO problem of a traditional React single-page application (SPA)?

- (A) It cannot use JavaScript
- (B) It cannot run in the browser
- (C) It cannot use components
- (D) The first HTML sent to the browser is almost empty

**Answer: (D)** The first HTML sent to the browser is almost empty

**3.** Which of the following is **not** a built-in feature of Next.js?

- (A) A built-in database
- (B) File-based routing
- (C) Server-side rendering
- (D) Image optimization

**Answer: (A)** A built-in database

**4.** Which command creates a new Next.js project?

- (A) `npx next new`
- (B) `npm install next-app`
- (C) `npx create-next-app@latest`
- (D) `npm create react-next`

**Answer: (C)** `npx create-next-app@latest`

**5.** Which command starts the Next.js development server?

- (A) `npm run build`
- (B) `npm run dev`
- (C) `npm start`
- (D) `npm run serve`

**Answer: (B)** `npm run dev`

**6.** On which port does the Next.js development server run by default?

- (A) 5173
- (B) 4200
- (C) 3000
- (D) 8080

**Answer: (C)** 3000

**7.** Which command creates an optimized production build of a Next.js app?

- (A) `npm run prod`
- (B) `npm run build`
- (C) `npm run dev`
- (D) `npm run compile`

**Answer: (B)** `npm run build`

**8.** Which folder is used to serve static files such as images and the favicon?

- (A) `public/`
- (B) `assets/`
- (C) `static/`
- (D) `src/`

**Answer: (A)** `public/`

**9.** A file stored at `public/logo.png` is accessed in the browser at:

- (A) `/public/logo.png`
- (B) `/assets/logo.png`
- (C) `/static/logo.png`
- (D) `/logo.png`

**Answer: (D)** `/logo.png`

**10.** Which file is used to configure Next.js settings for a project?

- (A) `next.config.ts`
- (B) `package.json`
- (C) `.env.local`
- (D) `tsconfig.json`

**Answer: (A)** `next.config.ts`

**11.** Where are environment variables for local development usually stored?

- (A) `tsconfig.json`
- (B) `next.config.ts`
- (C) `.env.local`
- (D) `package.json`

**Answer: (C)** `.env.local`

**12.** Which environment variable should remain server-only?

- (A) `NEXT_PUBLIC_DATABASE_URL`
- (B) `NEXT_PUBLIC_API_KEY`
- (C) `NEXT_PUBLIC_API_URL`
- (D) `DATABASE_URL`

**Answer: (D)** `DATABASE_URL`

**13.** Which folder name creates a dynamic route for a product page such as `/products/101`?

- (A) `products/{id}`
- (B) `products/(id)`
- (C) `products/:id`
- (D) `products/[id]`

**Answer: (D)** `products/[id]`

**14.** Which file makes a route segment publicly accessible as a page?

- (A) `loading.tsx`
- (B) `page.tsx`
- (C) `layout.tsx`
- (D) `template.tsx`

**Answer: (B)** `page.tsx`

**15.** The file `app/about/page.tsx` is shown at which URL?

- (A) `/pages/about`
- (B) `/about`
- (C) `/app/about`
- (D) `/about/page`

**Answer: (B)** `/about`

**16.** What is the syntax of a catch-all route segment?

- (A) `@slug`
- (B) `(slug)`
- (C) `[slug]`
- (D) `[...slug]`

**Answer: (D)** `[...slug]`

**17.** What is the syntax of an optional catch-all route segment?

- (A) `[slug?]`
- (B) `((slug))`
- (C) `[[...slug]]`
- (D) `[...slug]`

**Answer: (C)** `[[...slug]]`

**18.** Which URL is matched by `app/docs/[[...slug]]/page.tsx` but **not** by `app/docs/[...slug]/page.tsx`?

- (A) `/docs`
- (B) `/docs/a/b/c`
- (C) `/docs/intro`
- (D) `/docs/intro/setup`

**Answer: (A)** `/docs`

**19.** For the URL `/shop/a/b/c` and the route `app/shop/[...slug]/page.tsx`, what is the value of `slug`?

- (A) `["shop", "a", "b", "c"]`
- (B) `"c"`
- (C) `"a/b/c"`
- (D) `["a", "b", "c"]`

**Answer: (D)** `["a", "b", "c"]`

**20.** Which route matches `/docs/react/hooks`?

- (A) `app/docs/react/page.tsx`
- (B) `app/docs/[slug]/page.tsx`
- (C) `app/docs/page.tsx`
- (D) `app/docs/[...slug]/page.tsx`

**Answer: (D)** `app/docs/[...slug]/page.tsx`

**21.** What is the syntax of a route group?

- (A) `@marketing`
- (B) `(marketing)`
- (C) `[marketing]`
- (D) `_marketing`

**Answer: (B)** `(marketing)`

**22.** What is the main purpose of a route group?

- (A) To create a dynamic segment
- (B) To hide pages from search engines
- (C) To organize routes without changing the URL
- (D) To create a parallel route slot

**Answer: (C)** To organize routes without changing the URL

**23.** A project has the file `app/(shop)/cart/page.tsx`. At which URL is this page shown?

- (A) `/(shop)/cart`
- (B) `/shop`
- (C) `/cart`
- (D) `/shop/cart`

**Answer: (C)** `/cart`

**24.** Which component is used for client-side navigation between pages?

- (A) `<Navigate>`
- (B) `<a>`
- (C) `<Route>`
- (D) `<Link>`

**Answer: (D)** `<Link>`

**25.** The `<Link>` component is imported from:

- (A) `next/router`
- (B) `next/link`
- (C) `react-router-dom`
- (D) `next/navigation`

**Answer: (B)** `next/link`

**26.** Which `useRouter()` method navigates without adding a history entry?

- (A) `router.back()`
- (B) `router.refresh()`
- (C) `router.push()`
- (D) `router.replace()`

**Answer: (D)** `router.replace()`

**27.** Which hook reads the current URL path in an App Router Client Component?

- (A) `useSearchParams()`
- (B) `useRouter()`
- (C) `usePathname()`
- (D) `useParams()`

**Answer: (C)** `usePathname()`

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

**30.** When a user moves between two pages that share a layout, the layout:

- (A) Loses all its state
- (B) Is fully reloaded from the server
- (C) Keeps its state and is not re-mounted
- (D) Is unmounted and mounted again

**Answer: (C)** Keeps its state and is not re-mounted

**31.** Which file is similar to a layout but is re-mounted on every navigation?

- (A) `template.tsx`
- (B) `page.tsx`
- (C) `default.tsx`
- (D) `layout.tsx`

**Answer: (A)** `template.tsx`

**32.** Where should a layout that applies only to the `/dashboard` section be created?

- (A) `app/dashboard/page.tsx`
- (B) `app/dashboard/layout.tsx`
- (C) `app/layout.tsx`
- (D) `app/layouts/dashboard.tsx`

**Answer: (B)** `app/dashboard/layout.tsx`

**33.** In the App Router, components are by default:

- (A) Web Components
- (B) Client Components
- (C) Server Components
- (D) Static HTML only

**Answer: (C)** Server Components

**34.** Which directive must be written at the top of a file to make it a Client Component?

- (A) `"use client"`
- (B) `"use strict"`
- (C) `"use browser"`
- (D) `"use server"`

**Answer: (A)** `"use client"`

**35.** Which of these can be used **only** in a Client Component?

- (A) Importing another component
- (B) `useState`
- (C) `fetch()`
- (D) Returning JSX

**Answer: (B)** `useState`

**36.** Which of these is allowed in a Server Component but **not** in a Client Component?

- (A) Making the component `async` and using `await` to fetch data
- (B) Using an `onClick` handler
- (C) Using `useState`
- (D) Using `useEffect`

**Answer: (A)** Making the component `async` and using `await` to fetch data

**37.** What is a main benefit of Server Components?

- (A) Less JavaScript is sent to the browser
- (B) They can handle click events
- (C) They can use `useState`
- (D) They can access `window`

**Answer: (A)** Less JavaScript is sent to the browser

**38.** Which type of component can safely use secret API keys and access the database directly?

- (A) Client Component
- (B) Neither
- (C) Server Component
- (D) Both, with no difference

**Answer: (C)** Server Component

**39.** When a file has `"use client"`, the components it imports:

- (A) Stay Server Components
- (B) Also become part of the client bundle
- (C) Cause a build error
- (D) Are ignored

**Answer: (B)** Also become part of the client bundle

**40.** Which value can be passed as a serializable prop from a Server Component to a Client Component?

- (A) A server function
- (B) A live database connection
- (C) A private API key string
- (D) A product object

**Answer: (D)** A product object

**41.** How can a Server Component be rendered inside a Client Component?

- (A) It is not possible in any way
- (B) By passing it as `children` or another prop
- (C) By using `useEffect`
- (D) By importing it directly inside the client file

**Answer: (B)** By passing it as `children` or another prop

**42.** A page fetches product data on the server, but only its cart button needs interaction. What is the best approach?

- (A) Make the entire page a Client Component
- (B) Make every component a Client Component and fetch data on the server
- (C) Move all data fetching to the browser and render the component on the server
- (D) Keep the page on the server and the button on the client

**Answer: (D)** Keep the page on the server and the button on the client

**43.** Which special file shows a fallback UI while a route segment is loading?

- (A) `suspense.tsx`
- (B) `loading.tsx`
- (C) `pending.tsx`
- (D) `fallback.tsx`

**Answer: (B)** `loading.tsx`

**44.** Which function is called inside a Server Component to show the 404 page when data is not found?

- (A) `error()`
- (B) `throw404()`
- (C) `notFound()`
- (D) `redirect()`

**Answer: (C)** `notFound()`

**45.** A product request returns a non-OK response because the product does not exist. What is the recommended way to handle it?

- (A) Display `loading.tsx` until the request succeeds
- (B) Return an empty product object and render the page
- (C) Call `notFound()` to display the nearest `not-found.tsx` UI
- (D) Throw an error so `error.tsx` handles the missing product

**Answer: (C)** Call `notFound()` to display the nearest `not-found.tsx` UI

**46.** The `error.tsx` file must be a:

- (A) Server Component
- (B) Route Handler
- (C) `async` component
- (D) Client Component

**Answer: (D)** Client Component

**47.** Which props does an `error.tsx` component receive?

- (A) `error` and `reset`
- (B) `children` and `slot`
- (C) `request` and `response`
- (D) `params` and `searchParams`

**Answer: (A)** `error` and `reset`

**48.** What does the `reset()` function in `error.tsx` do?

- (A) Logs the user out
- (B) Reloads the whole browser window
- (C) Tries to render the route segment again
- (D) Clears all cached data

**Answer: (C)** Tries to render the route segment again

**49.** An `error.tsx` file is placed inside `app/dashboard/`. Which errors does it catch?

- (A) Only errors in API routes
- (B) Errors in the whole application, including the root layout
- (C) Errors in the dashboard segment and its child segments
- (D) Only errors in the root layout

**Answer: (C)** Errors in the dashboard segment and its child segments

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

**53.** A product page fetches reviews inside an `async` Server Component wrapped in `<Suspense>`. Product details are outside the boundary. What happens if reviews take longer to load?

- (A) The entire page waits until reviews finish
- (B) The fallback appears while the product details render independently
- (C) The `loading.tsx` file automatically replaces only the reviews
- (D) The `error.tsx` fallback replaces the product details

**Answer: (B)** The fallback appears while the product details render independently

**54.** How is data fetched in a Server Component?

- (A) By making the component `async` and using `await`
- (B) By using `componentDidMount`
- (C) By using `useEffect`
- (D) By using `getInitialProps`

**Answer: (A)** By making the component `async` and using `await`

**55.** A page needs data from three independent APIs. Which method runs these requests in parallel and avoids a request waterfall?

- (A) `useEffect()`
- (B) `setTimeout()`
- (C) Several `await` statements one after another
- (D) `Promise.all()`

**Answer: (D)** `Promise.all()`

**56.** Which function is used to pre-render dynamic routes at build time?

- (A) `revalidatePath`
- (B) `getServerSideProps`
- (C) `generateStaticParams`
- (D) `generateMetadata`

**Answer: (C)** `generateStaticParams`

**57.** Which rendering method builds the page in the browser using JavaScript?

- (A) SSR
- (B) ISR
- (C) SSG
- (D) CSR

**Answer: (D)** CSR

**58.** Which rendering method regenerates a static page in the background after a set amount of time?

- (A) SSG
- (B) ISR
- (C) SSR
- (D) CSR

**Answer: (B)** ISR

**59.** In Server-Side Rendering (SSR), the HTML is generated:

- (A) On the server for every request
- (B) Only when the cache is cleared
- (C) Only in the browser
- (D) Once at build time

**Answer: (A)** On the server for every request

**60.** In Static Site Generation (SSG), the HTML is generated:

- (A) On every request
- (B) Only after the user logs in
- (C) Only in the browser
- (D) At build time

**Answer: (D)** At build time

**61.** Which rendering method is best for a blog post that rarely changes?

- (A) CSR
- (B) Rendering on every request
- (C) SSG
- (D) SSR

**Answer: (C)** SSG

**62.** Which rendering method is best for a user dashboard that shows personal data on every request?

- (A) SSG
- (B) SSR
- (C) Build-time rendering
- (D) ISR

**Answer: (B)** SSR

**63.** Which rendering method is best for a large product catalog whose prices change every few minutes?

- (A) ISR
- (B) Rendering only at build time
- (C) CSR only
- (D) SSG without revalidation

**Answer: (A)** ISR

**64.** With ISR, what does the first visitor see after the revalidation time has passed?

- (A) An error page
- (B) A blank page until the new one is ready
- (C) The loading page until the build finishes
- (D) The old page, while a new one is generated in the background

**Answer: (D)** The old page, while a new one is generated in the background

**65.** Which of these makes a route dynamically rendered?

- (A) Importing a component
- (B) Using `next/image`
- (C) Exporting `metadata`
- (D) Calling `cookies()`

**Answer: (D)** Calling `cookies()`

**66.** What does `export const dynamic = "force-dynamic"` do?

- (A) Disables the route
- (B) Renders the route only at build time
- (C) Renders the route on every request
- (D) Renders the route only in the browser

**Answer: (C)** Renders the route on every request

**67.** Which export regenerates a page at most once every 60 seconds?

- (A) `export const dynamic = 60`
- (B) `export const refresh = 60`
- (C) `export const cache = 60`
- (D) `export const revalidate = 60`

**Answer: (D)** `export const revalidate = 60`

**68.** Which function clears the cached data of a specific path on demand?

- (A) `clearCache()`
- (B) `revalidatePath()`
- (C) `refreshPath()`
- (D) `router.reload()`

**Answer: (B)** `revalidatePath()`

**69.** Which caching layer removes duplicate `fetch` calls with the same URL and options during a single server render?

- (A) Request Memoization
- (B) Data Cache
- (C) Full Route Cache
- (D) Client Router Cache

**Answer: (A)** Request Memoization

**70.** What does `revalidateTag()` do?

- (A) Clears every cache in the app
- (B) Clears the cache of a single path
- (C) Clears the cached data of all fetch requests with a given tag
- (D) Clears the browser cache

**Answer: (C)** Clears the cached data of all fetch requests with a given tag

**71.** Which method refreshes the current route's server data from a Client Component?

- (A) `window.cache.clear()`
- (B) `router.refresh()`
- (C) `revalidate()`
- (D) `router.reset()`

**Answer: (B)** `router.refresh()`

**72.** How is a tag added to a `fetch` request?

- (A) `fetch(url, { tags: ["products"] })`
- (B) `fetch(url, { revalidate: "products" })`
- (C) `fetch(url, { cache: "products" })`
- (D) `fetch(url, { next: { tags: ["products"] } })`

**Answer: (D)** `fetch(url, { next: { tags: ["products"] } })`

**73.** Which `fetch` option skips the cache and fetches fresh data on every request?

- (A) `cache: "default-store"`
- (B) `cache: "no-store"`
- (C) `cache: "force-cache"`
- (D) `cache: "always"`

**Answer: (B)** `cache: "no-store"`

**74.** How do you make a single `fetch` request revalidate every hour?

- (A) `fetch(url, { next: { revalidate: 3600 } })`
- (B) `fetch(url, { expire: 3600 })`
- (C) `fetch(url, { revalidate: "1h" })`
- (D) `fetch(url, { cache: 3600 })`

**Answer: (A)** `fetch(url, { next: { revalidate: 3600 } })`

**75.** A route contains a `fetch` configured with `next: { revalidate: 60 }`. What does this setting mean?

- (A) The entire application rebuilds every 60 seconds
- (B) The data is guaranteed to refresh exactly every 60 seconds before any request
- (C) The cached data is revalidated periodically, with a 60-second interval
- (D) The fetch result is never stored in the Data Cache

**Answer: (C)** The cached data is revalidated periodically, with a 60-second interval

**76.** What does the Data Cache store?

- (A) Session cookies
- (B) Results of `fetch` requests across requests and deployments
- (C) Data in the browser's memory
- (D) Data only for a single render

**Answer: (B)** Results of `fetch` requests across requests and deployments

**77.** What does the Full Route Cache store?

- (A) Environment variables
- (B) Only images
- (C) Data in the browser
- (D) The rendered HTML and RSC payload of static routes on the server

**Answer: (D)** The rendered HTML and RSC payload of static routes on the server

**78.** What does the Client Router Cache store?

- (A) Fetch results across deployments
- (B) Images on a CDN
- (C) Visited route segments in the browser's memory
- (D) Database records on the server

**Answer: (C)** Visited route segments in the browser's memory

**79.** While debugging stale product information, which statement correctly describes the Data Cache and the Full Route Cache?

- (A) Both caches store only fetched JSON and are interchangeable
- (B) The Data Cache stores fetched data, while the Full Route Cache stores rendered route output
- (C) The Data Cache stores browser route segments, while the Full Route Cache stores API responses
- (D) The Full Route Cache prevents duplicate requests only within a single render

**Answer: (B)** The Data Cache stores fetched data, while the Full Route Cache stores rendered route output

**80.** Which Zod method validates data and returns a success or error result **without throwing** an error?

- (A) `safeParse()`
- (B) `check()`
- (C) `parse()`
- (D) `validate()`

**Answer: (A)** `safeParse()`

**81.** Which library is commonly used with Next.js to define a schema and validate form data?

- (A) Express
- (B) Zod
- (C) Lodash
- (D) Axios

**Answer: (B)** Zod

**82.** What does Zod's `parse()` do when the data is invalid?

- (A) Throws an error
- (B) Ignores the invalid fields
- (C) Returns `false`
- (D) Returns `null`

**Answer: (A)** Throws an error

**83.** Which property of the `safeParse()` result tells whether validation passed?

- (A) `success`
- (B) `passed`
- (C) `valid`
- (D) `ok`

**Answer: (A)** `success`

**84.** Which HTML attribute makes a form field mandatory?

- (A) `mandatory`
- (B) `required`
- (C) `needed`
- (D) `validate`

**Answer: (B)** `required`

**85.** How do you read the `email` field from a `FormData` object?

- (A) `formData.read("email")`
- (B) `formData.email`
- (C) `formData.get("email")`
- (D) `formData["email"]`

**Answer: (C)** `formData.get("email")`

**86.** Which directive marks a function as a Server Action?

- (A) `"use client"`
- (B) `"use action"`
- (C) `"use server"`
- (D) `"use strict"`

**Answer: (C)** `"use server"`

**87.** Which hook is used to show errors and a pending state for a form that uses a Server Action?

- (A) `useEffect`
- (B) `useActionState`
- (C) `useState`
- (D) `useRouter`

**Answer: (B)** `useActionState`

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

**95.** Why must a Server Action validate its input and check authentication?

- (A) Server Actions are public endpoints that can be called directly
- (B) The browser validates everything automatically
- (C) Next.js validates the input automatically
- (D) Server Actions are private and cannot be called directly

**Answer: (A)** Server Actions are public endpoints that can be called directly

**96.** A Route Handler for an API endpoint must be written in a file named:

- (A) `route.ts`
- (B) `server.ts`
- (C) `handler.ts`
- (D) `api.ts`

**Answer: (A)** `route.ts`

**97.** Which function is used to return a JSON response from a Route Handler?

- (A) `res.send()`
- (B) `NextResponse.json()`
- (C) `render.json()`
- (D) `sendJSON()`

**Answer: (B)** `NextResponse.json()`

**98.** Which HTTP status code should be returned when a new product is created successfully?

- (A) 204
- (B) 200
- (C) 404
- (D) 201

**Answer: (D)** 201

**99.** How do you return JSON with status code 201 from a Route Handler?

- (A) `NextResponse.json(201, data)`
- (B) `NextResponse.status(201)`
- (C) `res.status(201).json(data)`
- (D) `NextResponse.json(data, { status: 201 })`

**Answer: (D)** `NextResponse.json(data, { status: 201 })`

**100.** How is a `GET` handler defined in a Route Handler?

- (A) `export default function get()`
- (B) `app.get("/", handler)`
- (C) `export async function GET(request)`
- (D) `export const handleGet = ()`

**Answer: (C)** `export async function GET(request)`

**101.** How is the JSON body of a request read in a Route Handler?

- (A) `await request.json()`
- (B) `JSON.parse(request)`
- (C) `request.data`
- (D) `request.body.json`

**Answer: (A)** `await request.json()`

**102.** How is the query parameter `q` read in a Route Handler?

- (A) `request.query.q`
- (B) `request.body.q`
- (C) `request.params.q`
- (D) `request.nextUrl.searchParams.get("q")`

**Answer: (D)** `request.nextUrl.searchParams.get("q")`

**103.** In `app/api/products/[id]/route.ts`, how is the `id` read?

- (A) `request.query.id`
- (B) `process.env.id`
- (C) From the second argument: `const { id } = await params`
- (D) `request.id`

**Answer: (C)** From the second argument: `const { id } = await params`

**104.** The file `app/api/products/route.ts` handles requests to which URL?

- (A) `/api/products`
- (B) `/products`
- (C) `/api/products/route`
- (D) `/app/api/products`

**Answer: (A)** `/api/products`

**105.** Can `route.ts` and `page.tsx` be placed in the same route folder?

- (A) Yes, but only in production
- (B) No, they conflict
- (C) Yes, but only in `app/api/`
- (D) Yes, always

**Answer: (B)** No, they conflict

**106.** A Next.js application needs a mutation endpoint used by its web frontend, a mobile app and an external service. Which approach fits best?

- (A) Use `useActionState()` as the shared HTTP endpoint
- (B) Use a Server Action attached to a form in the web frontend
- (C) Use `revalidatePath()` as the mutation interface
- (D) Create a Route Handler that exposes an HTTP API

**Answer: (D)** Create a Route Handler that exposes an HTTP API

**107.** Which status code means the request had invalid input?

- (A) 500
- (B) 400
- (C) 200
- (D) 301

**Answer: (B)** 400

**108.** Which status code means the user is not logged in (not authenticated)?

- (A) 409
- (B) 403
- (C) 404
- (D) 401

**Answer: (D)** 401

**109.** Which HTTP method is used to partially update a resource?

- (A) `POST`
- (B) `PATCH`
- (C) `DELETE`
- (D) `GET`

**Answer: (B)** `PATCH`

**110.** Which cookie option prevents JavaScript in the browser from reading a cookie?

- (A) `httpOnly`
- (B) `maxAge`
- (C) `secure`
- (D) `sameSite`

**Answer: (A)** `httpOnly`

**111.** Which cookie option makes sure a cookie is sent only over HTTPS?

- (A) `path`
- (B) `httpOnly`
- (C) `secure`
- (D) `sameSite`

**Answer: (C)** `secure`

**112.** Checking whether a logged-in user has the admin role before allowing them to delete a product is an example of:

- (A) Authorization
- (B) Validation
- (C) Authentication
- (D) Caching

**Answer: (A)** Authorization

**113.** What is authentication?

- (A) Validating form data
- (B) Verifying who the user is
- (C) Encrypting the database
- (D) Deciding what the user is allowed to do

**Answer: (B)** Verifying who the user is

**114.** What is authorization?

- (A) Creating a new account
- (B) Hashing a password
- (C) Deciding what a user is allowed to do
- (D) Verifying who the user is

**Answer: (C)** Deciding what a user is allowed to do

**115.** The `sameSite` cookie option mainly helps protect against:

- (A) SQL injection
- (B) Slow page loads
- (C) Image theft
- (D) CSRF attacks

**Answer: (D)** CSRF attacks

**116.** In Next.js 15 and later, how are cookies read in a Server Component?

- (A) `useCookies()` from `react`
- (B) `localStorage.getItem()`
- (C) `const cookieStore = await cookies()` from `next/headers`
- (D) `document.cookie`

**Answer: (C)** `const cookieStore = await cookies()` from `next/headers`

**117.** How should passwords be stored in the database?

- (A) Hashed, for example with bcrypt
- (B) Encoded with Base64
- (C) As plain text
- (D) Inside a cookie

**Answer: (A)** Hashed, for example with bcrypt

**118.** Which library is commonly used for global client state in a Next.js application?

- (A) Zod
- (B) Mongoose
- (C) Axios
- (D) Zustand

**Answer: (D)** Zustand

**119.** Which Zustand middleware saves the store's data in `localStorage`?

- (A) `devtools`
- (B) `storage`
- (C) `persist`
- (D) `immer`

**Answer: (C)** `persist`

**120.** Which function creates a Zustand store?

- (A) `useStore` from `next`
- (B) `create` from `zustand`
- (C) `createStore` from `react`
- (D) `makeStore` from `zustand`

**Answer: (B)** `create` from `zustand`

**121.** Which function updates the state inside a Zustand store?

- (A) `set`
- (B) `dispatch`
- (C) `update`
- (D) `setState` from React

**Answer: (A)** `set`

**122.** Which function reads the current state inside a Zustand action?

- (A) `select`
- (B) `read`
- (C) `fetch`
- (D) `get`

**Answer: (D)** `get`

**123.** Does Zustand require a Provider component to wrap the app?

- (A) No
- (B) Yes, always
- (C) Yes, but only in production
- (D) Yes, but only in layouts

**Answer: (A)** No

**124.** What is local state?

- (A) State shared across the whole app
- (B) Data stored in the database
- (C) Data stored in cookies
- (D) State that belongs to a single component, usually created with `useState`

**Answer: (D)** State that belongs to a single component, usually created with `useState`

**125.** What is global state?

- (A) Environment variables
- (B) State that is shared across many components
- (C) State stored only on the server
- (D) State used by one component only

**Answer: (B)** State that is shared across many components

**126.** How is a parallel route slot named in the App Router?

- (A) `(analytics)`
- (B) `_analytics`
- (C) `@analytics`
- (D) `[analytics]`

**Answer: (C)** `@analytics`

**127.** Which file is rendered in a parallel route slot when no matching page is found for the current URL?

- (A) `not-found.tsx`
- (B) `default.tsx`
- (C) `fallback.tsx`
- (D) `page.tsx`

**Answer: (B)** `default.tsx`

**128.** What do parallel routes allow you to do?

- (A) Run two servers at once
- (B) Create two root layouts
- (C) Render more than one page in the same layout at the same time
- (D) Fetch data in parallel

**Answer: (C)** Render more than one page in the same layout at the same time

**129.** How does a layout receive the content of a parallel route slot such as `@team`?

- (A) As a prop named `team`
- (B) Only through `children`
- (C) Through an environment variable
- (D) Through React Context

**Answer: (A)** As a prop named `team`

**130.** Do parallel route slots such as `@analytics` appear in the URL?

- (A) Yes, as a query parameter
- (B) Yes, but only in production
- (C) Yes, always
- (D) No

**Answer: (D)** No

**131.** Which convention intercepts a route at the same level?

- (A) `(...)`
- (B) `(..)`
- (C) `(.)`
- (D) `[.]`

**Answer: (C)** `(.)`

**132.** Which component is used to display optimized images in Next.js?

- (A) `<Img>` from `next/media`
- (B) `<Picture>` from `next/picture`
- (C) `<img>` from HTML
- (D) `<Image>` from `next/image`

**Answer: (D)** `<Image>` from `next/image`

**133.** Which function is used to lazy-load a component, so that its code is downloaded only when it is needed?

- (A) `loadComponent()` from `next/load`
- (B) `dynamic()` from `next/dynamic`
- (C) `defer()` from `next/script`
- (D) `lazyImport()` from `next/lazy`

**Answer: (B)** `dynamic()` from `next/dynamic`

**134.** How does `next/image` help prevent layout shift?

- (A) By requiring `width` and `height` (or `fill`) so space is reserved
- (B) By loading every image first
- (C) By removing images on mobile
- (D) By converting images to text

**Answer: (A)** By requiring `width` and `height` (or `fill`) so space is reserved

**135.** By default, images below the visible part of the page are loaded by `next/image`:

- (A) Only after the user clicks them
- (B) Never
- (C) All at once when the page loads
- (D) Lazily, when they come near the viewport

**Answer: (D)** Lazily, when they come near the viewport

**136.** Which `next.config.ts` option allows images from an external domain?

- (A) `images.cdn`
- (B) `images.remotePatterns`
- (C) `externalImages`
- (D) `images.allowAll`

**Answer: (B)** `images.remotePatterns`

**137.** How does `next/font/google` load Google Fonts?

- (A) Downloads the fonts at build time and serves them from your own domain
- (B) Loads them only on mobile
- (C) Loads them from Google on every request
- (D) Converts them to images

**Answer: (A)** Downloads the fonts at build time and serves them from your own domain

**138.** What is a main benefit of `next/font`?

- (A) It translates text
- (B) It adds animations to text
- (C) It removes all CSS
- (D) No layout shift from fonts and no extra request to Google from the browser

**Answer: (D)** No layout shift from fonts and no extra request to Google from the browser

**139.** Which function is used to create dynamic page titles and descriptions based on route parameters?

- (A) `generateMetadata`
- (B) `setTitle`
- (C) `useMetadata`
- (D) `getStaticProps`

**Answer: (A)** `generateMetadata`

**140.** Which file tells search engines which pages they are allowed to crawl?

- (A) `manifest.ts`
- (B) `sitemap.ts`
- (C) `robots.ts`
- (D) `metadata.ts`

**Answer: (C)** `robots.ts`

**141.** Which file gives search engines a list of the URLs on your website?

- (A) `layout.tsx`
- (B) `sitemap.ts`
- (C) `robots.ts`
- (D) `route.ts`

**Answer: (B)** `sitemap.ts`

**142.** How is static metadata added to a page or layout?

- (A) `document.title = "..."`
- (B) `useMetadata({ ... })`
- (C) `<Head>` from `next/head` in the App Router
- (D) `export const metadata = { ... }`

**Answer: (D)** `export const metadata = { ... }`

**143.** What do Open Graph tags control?

- (A) Which users can log in
- (B) How a link preview looks when the page is shared on social media
- (C) Which pages are cached
- (D) How fast the page loads

**Answer: (B)** How a link preview looks when the page is shared on social media

**144.** How do you make every page title end with "| My Shop"?

- (A) `title: "My Shop" + page`
- (B) `title: { suffix: "My Shop" }`
- (C) `title: { template: "%s | My Shop", default: "My Shop" }`
- (D) `titleSuffix: "My Shop"`

**Answer: (C)** `title: { template: "%s | My Shop", default: "My Shop" }`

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
