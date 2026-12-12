# Next.js Practice Assignments

Small, focused tasks based on the kind of work Next.js developers get in real teams. Each one is written like a ticket you might receive at work: a short scenario, what to build, and how it will be checked.

## How to Use These

- Each assignment is **independent**. Do them in any order, in a fresh project or a single "playground" project.
- Each one should take **30 minutes to 2 hours**.
- Use the **App Router** and **TypeScript**. Use mock data (a JSON file or an array) unless the task says otherwise.
- Read the **Acceptance Criteria** before you start. Your work is "done" only when every point is true.
- **Bonus** points are optional.
- Commit each assignment separately with a clear message, e.g. `feat(jobs): add URL-based filters`.

**Levels:** 🟢 Beginner · 🟡 Intermediate · 🔴 Advanced

---

## Index

| #  | Assignment                                   | Level | Main concepts                                 |
| -- | -------------------------------------------- | ----- | --------------------------------------------- |
| 1  | Team Directory                               | 🟢    | Dynamic routes, `generateStaticParams`, `notFound` |
| 2  | Shareable Job Filters                        | 🟢    | `searchParams`, `useRouter`, URL as state      |
| 3  | Settings Area with Tabs                      | 🟢    | Nested layouts, active links                  |
| 4  | Maintenance Mode Switch                      | 🟢    | Environment variables, server vs public env   |
| 5  | Slow Dashboard, Fast First Paint             | 🟡    | `loading.tsx`, Suspense streaming, `error.tsx` |
| 6  | Keep the Bundle Small                        | 🟡    | Server vs Client Components, `children`       |
| 7  | Support Ticket Form                          | 🟡    | Server Actions, Zod, `useActionState`          |
| 8  | Instant Comments                             | 🟡    | `useOptimistic`, Server Actions               |
| 9  | Health Check Endpoint                        | 🟢    | Route Handlers, dynamic responses             |
| 10 | Rate-Limited API                             | 🟡    | Route Handlers, status codes, headers         |
| 11 | Secure Webhook Receiver                      | 🔴    | Raw request body, HMAC signatures, idempotency |
| 12 | Exchange Rate Widget                         | 🟡    | `fetch` caching, time-based revalidation      |
| 13 | CMS Publish Hook                             | 🔴    | ISR, on-demand revalidation, secrets          |
| 14 | Load More Products                           | 🟡    | Cursor pagination, Server Actions, MongoDB     |
| 15 | Draft Auto-Save                              | 🟡    | Debouncing, Server Actions, save status UI    |
| 16 | Profile Photo Upload                         | 🟡    | `FormData` files, validation, preview         |
| 17 | Export Orders as CSV                         | 🟡    | Route Handler downloads, response headers     |
| 18 | Protect the Internal Tool                    | 🟡    | `proxy.ts`, cookies, redirects, matchers      |
| 19 | Language Redirect                            | 🟡    | `proxy.ts`, `Accept-Language`, dynamic segments |
| 20 | Theme Without the Flash                      | 🟡    | Cookies in Server Components, Server Actions  |
| 21 | Photo Modal with Shareable URL               | 🔴    | Parallel + intercepting routes                |
| 22 | Fast Product Gallery                         | 🟡    | `next/image`, `next/font`, Core Web Vitals     |
| 23 | Social Share Previews                        | 🟡    | `generateMetadata`, `opengraph-image`, sitemap |
| 24 | Request IDs and Error Reporting              | 🔴    | `proxy.ts` headers, `instrumentation.ts`, `after()` |
| 25 | Streaming Text Response                      | 🔴    | Streaming Route Handlers, `ReadableStream`     |
| 26 | Cart Badge Across Pages                      | 🟢    | Zustand, `persist`, hydration                  |
| 27 | Admin Dashboard with Independent Panels      | 🟡    | Parallel routes, slot `loading`/`error`, `default.tsx` |
| 28 | Multi-Step Onboarding Form                   | 🟡    | Per-step Zod validation, Server Actions, resumable state |
| 29 | Fix the Data Leak                            | 🔴    | Data Access Layer, `server-only`, DTOs, ownership checks |
| 30 | A/B Test the Landing Page                    | 🟡    | `proxy.ts` rewrites, sticky cookies, conversion tracking |

---

## 1. Team Directory 🟢

**Scenario:** HR wants a simple internal page that lists all employees, with a profile page for each person.

**Tasks**

- Create a `data/team.ts` file with 8–10 employees (`slug`, `name`, `role`, `department`, `bio`).
- `/team` lists all employees as cards linking to `/team/[slug]`.
- `/team/[slug]` shows one employee's details.
- Pre-render all profile pages at build time with `generateStaticParams`.
- Show a custom `not-found.tsx` for an unknown slug.

**Acceptance Criteria**

- [ ] `/team/does-not-exist` shows your custom not-found page with a link back to `/team`.
- [ ] `npm run build` output shows the profile pages as pre-rendered (SSG).
- [ ] Navigation between pages uses `<Link>`, not `<a>`.

**Bonus:** Group employees by department on `/team`.

---

## 2. Shareable Job Filters 🟢

**Scenario:** On the careers page, recruiters complain that when they filter jobs and send the link to a candidate, the candidate sees all jobs. Filters must live in the URL.

**Tasks**

- Create `/jobs` with 15 mock jobs (`title`, `location`, `type`: full-time / part-time / internship, `remote`: boolean).
- Add filters for **location**, **type** and **remote** plus a text **search** box.
- Store every filter in the URL, e.g. `/jobs?type=internship&remote=true&q=react`.
- Filter the jobs on the **server** using `searchParams`.
- Update the URL from a small Client Component using `useRouter` and `useSearchParams`.

**Acceptance Criteria**

- [ ] Copying the URL into a new tab shows exactly the same filtered result.
- [ ] Browser back/forward buttons move between filter states.
- [ ] Clearing a filter removes it from the URL (no `?type=` left behind).
- [ ] An empty result shows a friendly "No jobs match your filters" message.

**Bonus:** Debounce the search box by 300 ms so the URL does not update on every keystroke.

---

## 3. Settings Area with Tabs 🟢

**Scenario:** The product needs a settings area with Profile, Security and Notifications sections. The tab bar should stay on screen while switching sections.

**Tasks**

- Create `/settings/profile`, `/settings/security`, `/settings/notifications`.
- Create `app/settings/layout.tsx` with a heading and a tab bar shared by all three pages.
- Highlight the active tab using `usePathname` (isolate this in a small Client Component).
- Visiting `/settings` should redirect to `/settings/profile`.

**Acceptance Criteria**

- [ ] The layout is a Server Component; only the tab bar is a Client Component.
- [ ] Typing in an input on one tab, then switching tabs, does not re-render the layout heading (check with a `console.log` or React DevTools).
- [ ] The active tab has a visible style and `aria-current="page"`.

---

## 4. Maintenance Mode Switch 🟢

**Scenario:** Before a database migration, the ops team needs to put the site into maintenance mode by changing one environment variable — no code change.

**Tasks**

- Add `MAINTENANCE_MODE=true|false` and `NEXT_PUBLIC_SUPPORT_EMAIL` to `.env.local`, and both names (no values) to `.env.example`.
- When `MAINTENANCE_MODE` is `true`, every page shows a maintenance message with the support email.
- Add an `ADMIN_API_KEY` server-only variable and prove it never reaches the browser.

**Acceptance Criteria**

- [ ] Changing the variable and restarting the server switches modes.
- [ ] Searching the browser's page source / JS bundles for the `ADMIN_API_KEY` value finds nothing.
- [ ] You can explain in your README why `MAINTENANCE_MODE` must **not** start with `NEXT_PUBLIC_`.

---

## 5. Slow Dashboard, Fast First Paint 🟡

**Scenario:** The analytics dashboard takes 6 seconds to load because it waits for the slowest widget. Users see a blank screen. Make the page appear immediately and let each widget load on its own.

**Tasks**

- Create `/dashboard` with three widgets: **Revenue** (2 s delay), **Active Users** (4 s delay) and **Recent Signups** (6 s delay). Simulate delays with `await new Promise(r => setTimeout(r, ms))`.
- Wrap each widget in its own `<Suspense>` with a skeleton fallback.
- Make **Recent Signups** fail randomly (throw an error 50% of the time) and handle it without breaking the other widgets.
- Add a page-level `loading.tsx` and `error.tsx` with a **Try again** button.

**Acceptance Criteria**

- [ ] The page header appears instantly; widgets pop in at about 2 s, 4 s and 6 s.
- [ ] When Recent Signups fails, Revenue and Active Users still show.
- [ ] The **Try again** button calls `reset()` and re-renders the failed part.

**Bonus:** Start all three requests in parallel and explain why sequential `await`s would make the page slower.

---

## 6. Keep the Bundle Small 🟡

**Scenario:** A blog post page ships 400 KB of JavaScript because someone put `"use client"` at the top of the page to add a Like button. Fix it.

**Tasks**

- Build `/blog/[slug]` that renders a long article from Markdown (use a Markdown library such as `marked` or `remark`).
- Start by putting `"use client"` on the whole page and note the JS size from `npm run build`.
- Refactor: keep the page and Markdown rendering on the server, and move only these into small Client Components:
  - **Like** button (local count)
  - **Copy link** button (uses `navigator.clipboard`)
  - **Show more comments** toggle that wraps server-rendered comments passed as `children`
- Compare the bundle size before and after.

**Acceptance Criteria**

- [ ] The Markdown library is **not** included in the client bundle.
- [ ] Only the three interactive components have `"use client"`.
- [ ] README includes the before/after JS size and a 3–4 line explanation.

---

## 7. Support Ticket Form 🟡

**Scenario:** Customer support wants a "Raise a ticket" form. Bots are spamming the current form, and users lose their typed text when validation fails.

**Tasks**

- Build `/support` with fields: name, email, category (select: Billing, Technical, Other), priority (radio: Low, Medium, High), message (min 20 chars).
- Submit with a **Server Action** and validate with a **Zod** schema on the server.
- Use `useActionState` to show field-level errors and a success message with a generated ticket ID (e.g. `TCK-1042`).
- Add a hidden **honeypot** field; if it is filled, silently pretend success but do not save the ticket.
- Disable the submit button while pending.

**Acceptance Criteria**

- [ ] Works with JavaScript disabled (progressive enhancement).
- [ ] Invalid submissions keep the user's typed values.
- [ ] Every input has a `<label>`, and errors use `aria-describedby`.
- [ ] Double-clicking submit creates only one ticket.

---

## 8. Instant Comments 🟡

**Scenario:** On a slow network, users click "Post" on a comment and nothing happens for 2 seconds, so they click again. The comment should appear immediately.

**Tasks**

- Build a comments section on `/posts/[id]` using a Server Action that saves to an in-memory array (add a 2 s delay).
- Use `useOptimistic` to show the new comment instantly with a faded "Sending…" style.
- If the action fails (simulate a failure when the comment contains the word `fail`), remove the optimistic comment and show an error.

**Acceptance Criteria**

- [ ] The new comment appears instantly in a pending style.
- [ ] After the server responds, the comment shows normally.
- [ ] A failed comment disappears and an error message is shown.
- [ ] The input clears right after submitting.

---

## 9. Health Check Endpoint 🟢

**Scenario:** The DevOps team needs an endpoint their monitoring tool can call every minute to know if the app is alive.

**Tasks**

- Create `GET /api/health` returning:

  ```json
  {
    "status": "ok",
    "version": "1.4.0",
    "uptimeSeconds": 3812,
    "timestamp": "2026-01-15T10:00:00.000Z",
    "checks": { "database": "ok" }
  }
  ```

- Read `version` from `package.json`.
- Simulate a database check; if it fails, return `"status": "degraded"` with HTTP **503**.
- Make sure the response is **never cached**.

**Acceptance Criteria**

- [ ] Calling the endpoint twice returns different timestamps (not cached), including after `npm run build && npm run start`.
- [ ] Returns `200` when healthy and `503` when degraded.
- [ ] Response includes `Cache-Control: no-store`.

---

## 10. Rate-Limited API 🟡

**Scenario:** Someone is hammering the public `/api/quotes` endpoint thousands of times a minute. Limit each client to 10 requests per minute.

**Tasks**

- Create `GET /api/quotes` that returns a random quote.
- Identify the client by IP (`x-forwarded-for` header, fallback `"local"`).
- Allow 10 requests per minute per IP using an in-memory `Map` (fixed window or token bucket).
- Return `429 Too Many Requests` with a JSON error after the limit.
- Add headers: `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `Retry-After`.

**Acceptance Criteria**

- [ ] The 11th request within a minute returns `429`.
- [ ] After the window resets, requests succeed again.
- [ ] Headers show correct remaining counts.
- [ ] README explains why an in-memory limiter does not work across multiple servers, and names a real alternative (e.g. Redis).

---

## 11. Secure Webhook Receiver 🔴

**Scenario:** A payment provider sends `POST` requests to your app when a payment succeeds. Attackers could fake these requests. Only accept genuine ones, and do not process the same event twice.

**Tasks**

- Create `POST /api/webhooks/payments`.
- The sender signs the **raw body** with HMAC-SHA256 using `WEBHOOK_SECRET` and sends it in an `x-signature` header.
- Read the raw body with `await request.text()`, compute the signature with Node's `crypto`, and compare with `crypto.timingSafeEqual`.
- Each event has an `id`. Store processed IDs and skip duplicates (return `200` without processing again).
- Write a small script (`scripts/send-webhook.ts`) that sends a correctly signed test event.

**Acceptance Criteria**

- [ ] Missing or wrong signature → `401`.
- [ ] Valid event → `200` and logged as processed.
- [ ] Sending the same event twice processes it only once.
- [ ] Malformed JSON with a valid signature → `400`.

---

## 12. Exchange Rate Widget 🟡

**Scenario:** The checkout page shows USD → INR exchange rates. Calling the rates API on every request costs money. Rates only need to be updated once an hour.

**Tasks**

- Fetch rates from a free public API (for example `https://open.er-api.com/v6/latest/USD`) inside a Server Component.
- Cache the response for **1 hour** using `fetch` with `next: { revalidate: 3600, tags: ["rates"] }`.
- Show the rate and the "last updated" time from the API response.
- If the API fails, show the last known value or a friendly fallback, not a crashed page.

**Acceptance Criteria**

- [ ] In production mode (`npm run build && npm run start`), refreshing the page does **not** call the API again within the hour (prove with a server log).
- [ ] An API failure does not break the page.
- [ ] README explains the difference between `force-cache`, `no-store` and `revalidate` in 3 lines.

**Bonus:** Add an admin button that calls a Server Action with `revalidateTag("rates")` to force a refresh.

---

## 13. CMS Publish Hook 🔴

**Scenario:** The marketing team edits blog posts in a headless CMS. Pages are statically generated, so edits take up to an hour to appear. They want changes live within seconds of clicking "Publish".

**Tasks**

- Create `/blog` and `/blog/[slug]` reading posts from a JSON file (acting as the CMS), with `revalidate = 3600`.
- Create `POST /api/revalidate` that the CMS would call with `{ "slug": "my-post" }`.
- Protect it with a `REVALIDATE_SECRET` sent in a header.
- Call `revalidatePath("/blog")` and `revalidatePath("/blog/[slug]")` for the changed post.

**Acceptance Criteria**

- [ ] In production mode, editing the JSON file alone does **not** change the page.
- [ ] Calling the endpoint with the right secret updates the page on the next request.
- [ ] Wrong or missing secret → `401`, and nothing is revalidated.

---

## 14. Load More Products 🟡

**Scenario:** The product list uses `?page=500` pagination, which becomes slow with large collections and shows duplicates when new products are added. Switch to cursor-based "Load more".

**Tasks**

- Seed MongoDB with at least 200 products.
- Render the first 20 products on the server.
- Add a **Load more** button that calls a Server Action `loadMoreProducts(cursor)` returning the next 20 items and the next cursor (use `_id` or `createdAt` as the cursor).
- Hide the button when there are no more products.

**Acceptance Criteria**

- [ ] No product is shown twice, even if a new product is inserted between clicks.
- [ ] The button shows a loading state and cannot be double-clicked.
- [ ] The query uses `find({ _id: { $lt: cursor } }).sort({ _id: -1 }).limit(20)` (or similar) — not `skip()`.

**Bonus:** Replace the button with infinite scroll using `IntersectionObserver`.

---

## 15. Draft Auto-Save 🟡

**Scenario:** Writers lose long articles when the browser crashes. The editor should save automatically, like Google Docs.

**Tasks**

- Build `/editor/[id]` with a title input and a large textarea.
- Save the draft with a Server Action **1 second after the user stops typing** (debounce).
- Show a status: `Saving…`, `Saved at 10:42`, or `Failed to save — retrying`.
- Warn the user with `beforeunload` if they try to leave while a save is pending.

**Acceptance Criteria**

- [ ] Typing continuously does not trigger a save on every keystroke.
- [ ] Reloading the page shows the last saved content.
- [ ] Old save requests finishing late never overwrite newer content.

---

## 16. Profile Photo Upload 🟡

**Scenario:** Users want to upload a profile photo. Support has seen users upload 50 MB PDFs renamed to `.jpg`.

**Tasks**

- Build `/profile/photo` with a file input and an instant client-side preview (`URL.createObjectURL`).
- Upload through a Server Action reading the file from `FormData`.
- Validate on the server: only `image/jpeg`, `image/png`, `image/webp`; max 2 MB.
- Save to `public/uploads/` (or a cloud service like Cloudinary for bonus) with a generated filename — never the user's filename.
- Display the saved image with `next/image`.

**Acceptance Criteria**

- [ ] A 5 MB file or a `.pdf` is rejected with a clear message.
- [ ] Validation also happens on the server (test by bypassing the client check).
- [ ] Two users uploading `photo.jpg` do not overwrite each other.

---

## 17. Export Orders as CSV 🟡

**Scenario:** The finance team wants to download orders as a spreadsheet for monthly accounting.

**Tasks**

- Create `GET /api/orders/export?from=2026-01-01&to=2026-01-31` returning a CSV file.
- Columns: Order ID, Date, Customer, Items, Total, Status.
- Set headers so the browser downloads it: `Content-Type: text/csv` and `Content-Disposition: attachment; filename="orders-2026-01.csv"`.
- Escape values containing commas, quotes or new lines correctly.
- Add a **Download CSV** button on an `/admin/orders` page.

**Acceptance Criteria**

- [ ] The file opens correctly in Excel or Google Sheets.
- [ ] A customer name like `Sharma, Rahul "RJ"` stays in one cell.
- [ ] Invalid or missing dates → `400` with a JSON error.

---

## 18. Protect the Internal Tool 🟡

**Scenario:** The `/internal` admin tool was accidentally made public. Lock it down before anything else loads.

**Tasks**

- Create `/internal`, `/internal/reports` and a public `/login`.
- On login, set an `httpOnly` cookie `session` (a fake token is fine for this task).
- Create `proxy.ts` that:
  - Redirects users without a session from any `/internal/*` page to `/login?next=/internal/...`.
  - Redirects logged-in users away from `/login` to `/internal`.
- Use a `matcher` so the proxy does **not** run for `_next/static`, images or `favicon.ico`.
- After login, send the user back to the `next` URL.

**Acceptance Criteria**

- [ ] `/internal/reports` without a cookie redirects to `/login?next=/internal/reports`.
- [ ] After login, the user lands on `/internal/reports`.
- [ ] The `next` parameter cannot redirect to another website (e.g. `?next=https://evil.com` is ignored).
- [ ] README explains why the proxy alone is not enough and server-side checks are still needed in pages and actions.

---

## 19. Language Redirect 🟡

**Scenario:** The company is launching in India and Germany. Visitors should see the site in their browser's language automatically.

**Tasks**

- Support `en`, `hi` and `de` using a `[lang]` dynamic segment: `/en`, `/hi/about`, `/de/about`.
- Store translations in `dictionaries/en.json`, `hi.json`, `de.json` and load them on the server.
- In `proxy.ts`, redirect `/` and `/about` to the best language from the `Accept-Language` header (default `en`).
- Add a language switcher that keeps the user on the same page.
- Remember the user's choice in a cookie so it wins over the browser language.

**Acceptance Criteria**

- [ ] Visiting `/about` with a German browser redirects to `/de/about`.
- [ ] Choosing Hindi in the switcher, then visiting `/`, goes to `/hi`.
- [ ] An unsupported language like `/fr` shows not-found.
- [ ] `<html lang>` matches the current language.

---

## 20. Theme Without the Flash 🟡

**Scenario:** The dark mode toggle works, but on every page load the site flashes white for a moment before turning dark. Users find it annoying.

**Tasks**

- Store the theme (`light` / `dark` / `system`) in a **cookie**, not only `localStorage`.
- Read the cookie in the root layout with `cookies()` and set the class on `<html>` on the server.
- Change the theme with a Server Action that updates the cookie.
- For `system`, follow `prefers-color-scheme`.

**Acceptance Criteria**

- [ ] Reloading a dark-themed page shows **no** white flash (test with network throttling).
- [ ] No hydration mismatch warnings in the console.
- [ ] README explains why reading `localStorage` in `useEffect` causes the flash.

---

## 21. Photo Modal with Shareable URL 🔴

**Scenario:** In the photo gallery, clicking a photo should open it in a modal (like Instagram). But if someone shares the photo link, it should open as a full page.

**Tasks**

- `/photos` shows a grid of 12 photos.
- `/photos/[id]` is a full photo page.
- Use a **parallel route** slot (`@modal`) and an **intercepting route** (`(.)photos/[id]`) so clicking a photo from the grid opens a modal while the URL changes to `/photos/[id]`.
- Close the modal with the back button, the Esc key, or by clicking outside.

**Acceptance Criteria**

- [ ] Clicking a photo opens a modal and the URL becomes `/photos/3`.
- [ ] Refreshing on `/photos/3` shows the full page, not the modal.
- [ ] Browser back closes the modal and keeps the grid's scroll position.
- [ ] A `default.tsx` exists so other routes don't break.

---

## 22. Fast Product Gallery 🟡

**Scenario:** The product page scores 45 on Lighthouse performance. The hero image is huge, fonts cause layout shift, and images jump while loading. Get it above 90.

**Tasks**

- Build a product page with a large hero image and a grid of 12 product images from a remote host (e.g. Unsplash).
- Configure `images.remotePatterns` in `next.config.ts`.
- Use `next/image` with correct `sizes`, mark the hero image as high priority (LCP), and add `placeholder="blur"` for local images.
- Load the font with `next/font` (Google or local).
- Run Lighthouse before and after.

**Acceptance Criteria**

- [ ] Images are served in modern formats (WebP/AVIF) and sized for the screen (check the Network tab).
- [ ] Cumulative Layout Shift is below 0.1.
- [ ] README includes before/after Lighthouse screenshots or scores.

---

## 23. Social Share Previews 🟡

**Scenario:** When marketing shares product links on WhatsApp and LinkedIn, the preview shows no image and the wrong title. Fix the previews and help Google find all products.

**Tasks**

- Add `generateMetadata` to `/products/[id]` with a unique title, description and canonical URL.
- Create `app/products/[id]/opengraph-image.tsx` that generates a 1200×630 image (product name, price and store name) using `ImageResponse` from `next/og`.
- Add `app/sitemap.ts` listing the home page and all product URLs.
- Add `app/robots.ts` that blocks `/admin` and `/api`.
- Add Product JSON-LD structured data on the product page.

**Acceptance Criteria**

- [ ] `/products/1/opengraph-image` returns a generated image.
- [ ] `/sitemap.xml` and `/robots.txt` work.
- [ ] Every product page has a different `<title>`.
- [ ] The JSON-LD passes Google's Rich Results Test (or Schema.org validator) without errors.

---

## 24. Request IDs and Error Reporting 🔴

**Scenario:** A customer reports "the page crashed" but the team can't find the error in thousands of log lines. Every request should get an ID that appears in logs and on the error page, so support can search for it.

**Tasks**

- In `proxy.ts`, generate a request ID (`crypto.randomUUID()`) and pass it as an `x-request-id` request header and response header.
- Create a small logger (`lib/logger.ts`) that prints **JSON** lines: `{ level, message, requestId, path, timestamp }`.
- Use `after()` from `next/server` to log each page view **after** the response is sent.
- Add `instrumentation.ts` with `onRequestError` to log every server error with its request ID.
- Show the request ID on the `error.tsx` page: "Something went wrong. Reference: 7f3a…".

**Acceptance Criteria**

- [ ] Every log line is valid JSON and contains a `requestId`.
- [ ] Triggering an error shows a reference ID that matches a line in the server logs.
- [ ] Logging does not slow down the response (it happens in `after()`).
- [ ] No passwords, tokens or full card numbers appear in the logs.

---

## 25. Streaming Text Response 🔴

**Scenario:** The product team is adding an AI assistant. AI answers take 10+ seconds, so they must appear word by word as they are generated, like ChatGPT. Build the streaming part first with a fake generator.

**Tasks**

- Create `POST /api/assistant` that accepts `{ "question": "..." }`.
- Return a streaming response using `ReadableStream` that sends a prepared answer word by word with a 50 ms delay between words.
- Build a `/assistant` chat page that reads the stream with `response.body.getReader()` and shows text as it arrives.
- Add a **Stop** button that cancels the request with `AbortController`.

**Acceptance Criteria**

- [ ] Text appears progressively, not all at once.
- [ ] **Stop** ends the stream and the server stops sending.
- [ ] An empty question returns `400`.
- [ ] Sending a new question while one is streaming is disabled.

**Bonus:** Replace the fake generator with a real LLM API (keep the API key in a server-only env variable).

---

## 26. Cart Badge Across Pages 🟢

**Scenario:** Users add items to the cart on the product page, but the cart count in the header does not update until they refresh. It also resets when they close the tab.

**Tasks**

- Create a Zustand store `useCartStore` with `items`, `addItem`, `removeItem` and a derived total count.
- Persist the store to `localStorage` using the `persist` middleware.
- Show the count in a header badge and add **Add to cart** buttons on a product list.
- Avoid hydration mismatch: show the badge only after the store has hydrated.

**Acceptance Criteria**

- [ ] Adding an item updates the badge instantly on every page.
- [ ] The count survives a page reload and closing the tab.
- [ ] No hydration warnings in the console.
- [ ] The header itself stays a Server Component; only the badge is a Client Component.

---

## 27. Admin Dashboard with Independent Panels 🟡

**Scenario:** The admin dashboard has a stats panel, an activity feed and an alerts panel. When the activity service is slow or down, the whole dashboard shows a spinner or crashes. Each panel must load, fail and navigate on its own.

**Tasks**

- Create `/admin` with a layout that renders `children` plus three **parallel route** slots: `@stats`, `@activity` and `@alerts`.
- Simulate different delays in each slot (1 s, 3 s, 5 s) and give each slot its own `loading.tsx`.
- Make `@activity` throw an error randomly and give it its own `error.tsx` with a **Retry** button.
- Add two tabs inside the stats slot — `/admin` (Today) and `/admin/weekly` (This Week) — using `@stats/page.tsx` and `@stats/weekly/page.tsx`.
- Add `default.tsx` to every slot (and to `children` where needed).

**Acceptance Criteria**

- [ ] Each panel shows its own skeleton and appears independently.
- [ ] When `@activity` fails, the stats and alerts panels still work, and Retry reloads only the activity panel.
- [ ] Switching between the stats tabs does not reload the activity or alerts panels.
- [ ] The slot folder names do not appear in the URL (`/admin/weekly`, not `/admin/stats/weekly`).
- [ ] README explains what `@activity` and `@alerts` show after a **refresh** on `/admin/weekly` versus after **clicking** the tab, and why.

**Bonus:** Add `@adminView` and `@userView` slots and render one of them based on a role read on the server.

---

## 28. Multi-Step Onboarding Form 🟡

**Scenario:** New customers sign up through a long form and 60% of them give up halfway. Product wants a 3-step onboarding wizard, and users who close the tab should continue where they left off.

**Tasks**

- Build `/onboarding/account`, `/onboarding/company` and `/onboarding/plan` as three steps with a progress bar.
  - **Account:** name, email
  - **Company:** company name, team size (select), role
  - **Plan:** Free / Pro / Business (radio), accept terms (checkbox)
- Write one Zod schema per step and validate each step with a Server Action before moving to the next.
- Save progress on the server (an in-memory store or MongoDB, keyed by a cookie ID).
- Block skipping ahead: opening `/onboarding/plan` before finishing earlier steps redirects to the first incomplete step.
- On the last step, show a summary of all answers with **Edit** links before the final **Finish** button.

**Acceptance Criteria**

- [ ] Each step shows field-level errors and keeps typed values when validation fails.
- [ ] Closing the tab and returning resumes at the correct step with saved answers filled in.
- [ ] Typing a later step's URL directly redirects back to the first incomplete step.
- [ ] The final Server Action validates **all** steps again with a combined schema before finishing.

---

## 29. Fix the Data Leak 🔴

**Scenario:** A security audit found two problems in the notes app: the browser receives every user's `passwordHash` in the page data, and any logged-in user can delete another user's note by changing the ID in the request. Fix both.

**Tasks**

- Start with a small notes app: a `User` (`name`, `email`, `passwordHash`, `role`) and `Note` (`title`, `body`, `ownerId`). Use a fake session (a cookie holding the user ID) if you have no auth yet.
- Reproduce the bugs first:
  - Pass the full user object from the database to a Client Component and find `passwordHash` in the browser (React DevTools or page source).
  - Call the delete Server Action with another user's note ID and confirm it succeeds.
- Create a **Data Access Layer** in `lib/dal/` with `import "server-only"` at the top of each file.
  - `getCurrentUser()` reads the session on the server.
  - `getMyNotes()` and `deleteNote(id)` always filter by the current user's ID.
  - Return **DTOs** — plain objects with only the fields the UI needs (`{ id, name }`, never `passwordHash`).
- Update pages and Server Actions to use only the DAL, never the models directly.

**Acceptance Criteria**

- [ ] `passwordHash` no longer appears anywhere in the browser.
- [ ] Deleting another user's note returns an error and the note stays in the database.
- [ ] Importing a DAL file into a Client Component causes a build error (thanks to `server-only`).
- [ ] README shows the bug, the fix, and explains why hiding a button in the UI is not a security fix.

---

## 30. A/B Test the Landing Page 🟡

**Scenario:** Marketing has two versions of the landing page — one with a "Start free trial" hero, one with a product video hero. They want half the visitors to see each version on the **same URL** (`/`) and to know which one gets more sign-ups.

**Tasks**

- Create two landing pages: `app/variants/a/page.tsx` and `app/variants/b/page.tsx`, each with a **Sign up** button.
- In `proxy.ts`, for requests to `/`:
  - If the visitor has no `ab-landing` cookie, randomly assign `a` or `b` (50/50) and set the cookie for 30 days.
  - **Rewrite** (not redirect) the request to `/variants/a` or `/variants/b`, so the browser URL stays `/`.
- Allow forcing a variant for QA with `/?variant=b` (and update the cookie).
- Record events with a Route Handler `POST /api/ab-events` (`{ variant, event: "view" | "signup" }`) stored in memory or MongoDB.
- Build `/admin/ab-results` showing views, sign-ups and conversion rate (%) for each variant.
- Prevent direct access to `/variants/*` by redirecting those URLs to `/`.

**Acceptance Criteria**

- [ ] The address bar always shows `/`, never `/variants/a`.
- [ ] A returning visitor always sees the same variant (cookie is sticky).
- [ ] Clearing cookies and visiting about 20 times shows a roughly even split on the results page.
- [ ] `/?variant=b` shows variant B and keeps it on the next visit.
- [ ] README explains the difference between `NextResponse.rewrite()` and `NextResponse.redirect()`, and why a redirect would be the wrong choice here.

**Bonus:** Make the split configurable with an environment variable (for example `AB_LANDING_B_PERCENT=20`).

---

## Submission Guidelines

- One GitHub repository, with each assignment in its own route folder or branch.
- A `README.md` listing which assignments you completed, how to run them, and any answers the tasks ask for.
- `.env.example` with variable names only — **never commit real secrets**.
- `npm run build` must pass without errors.
