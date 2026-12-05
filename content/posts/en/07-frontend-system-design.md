---
title: "Frontend System Design: Choosing How Each Page Renders, Caches, Loads and Gets Measured"
seoTitle: "Frontend System Design: SSG, ISR, SSR, CSR and CDN"
slug: frontend-system-design
description: "Pick SSG, ISR, SSR or CSR per page, set CDN caching, lazy load, split state and track Web Vitals (INP replaced FID), with Next.js examples."
keywords: "frontend system design, SSG, ISR, SSR, CSR, hybrid rendering, CDN cache, lazy loading, state management, service worker, Core Web Vitals, INP, Next.js"
tags: "Frontend, Next.js, Performance, React, Web"
date: 2026-12-06
---

# Frontend System Design: Choosing How Each Page Renders, Caches, Loads and Gets Measured

Take a product page in an online store. The name and description barely change, the price changes a few times a day, stock changes with every order, and the cart in the corner is different for every visitor. Those four kinds of data change at four different rates, and each rate suits its own way of rendering and caching. So "should this page use SSR or SSG?" is usually the wrong question: a real page rarely needs just one.

Most frontend system design decisions come down to two questions: how fast does the data change, and how long can users live with a stale copy? The examples below use Next.js App Router (version 16), but the ideas carry over to Nuxt, Astro or SvelteKit.

## Four ways to render, and when to use each

The difference is when and where the HTML gets made.

| | HTML is made | Fits | Cost |
|---|---|---|---|
| SSG | At build time | Articles, docs, landing pages | Content only updates on rebuild |
| ISR | At build, then refreshed on a timer or on events | Product pages, categories, news | Users sometimes see an old copy |
| SSR | On every request, on the server | Per-user pages or data that changes by the second | Compute per request; TTFB depends on the database |
| CSR | In the browser, with JavaScript | Dashboards behind login, heavy interactive parts | Near-empty initial HTML, large JS bundle |

SSG builds HTML up front, so the server only returns files, which can sit on a CDN and cost almost no compute. The blog you are reading works this way: post pages use `generateStaticParams` to list every slug at build time and set `dynamicParams = false` so unknown slugs return 404 instead of rendering on demand. Adding a post means rebuilding and redeploying, which is nothing with a few dozen posts. Build time grows with page count, so sites with tens of thousands of pages usually prebuild only the popular ones and leave the rest to ISR.

ISR is often described as "rebuilding only the affected pages". According to the [Next.js ISR docs](https://nextjs.org/docs/app/guides/incremental-static-regeneration), once a page is past its `revalidate` time, the next request still gets the cached copy immediately while Next.js regenerates the page in the background. Only the request after that sees the new version. If regeneration fails, the last successful version keeps being served. A page nobody visits never gets refreshed.

```tsx
// app/products/[id]/page.tsx
export const revalidate = 300 // seconds; after 5 minutes the next request triggers a background rebuild

export async function generateStaticParams() {
  // Prebuild only best sellers; other ids are generated on first request, then cached
  const top = await getTopProducts(100)
  return top.map((p) => ({ id: String(p.id) }))
}
```

Waiting 5 minutes is too slow for something like editing a price in an admin page. Use event-based revalidation for that:

```ts
// app/admin/actions.ts
'use server'
import { revalidatePath } from 'next/cache'

export async function updatePrice(id: string, price: number) {
  await db.product.update({ where: { id }, data: { price } })
  // Marks the page stale. The new version is generated on the next request, not right now.
  revalidatePath(`/products/${id}`)
}
```

SSR renders HTML on the server for every request. Users get real content right away and bots can read it, but every view costs a code run and a database call. TTFB for an SSR page includes the slowest query plus render time, so one query missing an index can slow down the whole page.

CSR sends a near-empty HTML shell and lets JavaScript fetch data and draw the UI. Navigation feels smooth and the server does little work, but users stare at a blank shell or skeleton for longer, especially on slower phones. "Google can't read CSR pages" goes too far: [Google renders JavaScript](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) with Chromium, the page just passes through an extra rendering queue. Social media bots building link previews, and many other crawlers, don't run JavaScript, so meta tags and main content should still be in the HTML.

## Mixing approaches in one app

Hybrid rendering is the name for using a different approach per route, or even per part of a page. Next.js App Router does this out of the box. A route that doesn't read cookies, headers or search params is rendered statically at build. A route that does becomes dynamic. After `next build`, the output table marks each route as static (○), SSG with params (●) or dynamic (ƒ). Reading that table after every build catches a static route that turned dynamic because someone called `cookies()` in a layout.

Back to the product page: one reasonable split is product info and price on ISR with event-based revalidation, stock fetched from an API on the client after the page appears, and the cart as a client component reading from the session. Next.js 16 has [Cache Components](https://nextjs.org/docs/app/getting-started/cache-components) for mixing static and dynamic parts inside one route. The trade-off is that each part has its own data source and cache lifetime, so write down how stale each part is allowed to be, or a few months later nobody will remember why the page price disagrees with the cart.

## CDNs and cache headers

A CDN keeps copies of your content at many locations close to users. Someone in Ho Chi Minh City gets files from a server in Singapore or in Vietnam instead of from the origin in the US. A CDN is essentially a caching reverse proxy, the same family I covered in [forward proxy vs reverse proxy](/blog/forward-proxy-va-reverse-proxy).

The `Cache-Control` header decides what the CDN caches. Three kinds of resources need three different settings:

```text
# JS/CSS with a hash in the filename (Next.js does this for /_next/static)
Cache-Control: public, max-age=31536000, immutable

# SSR HTML that may be slightly stale
Cache-Control: public, s-maxage=60, stale-while-revalidate=300

# Pages with per-user data
Cache-Control: private, no-store
```

Hashed files can be cached forever, because new content means a new filename. Cache invalidation is hard mostly for HTML and APIs, where the URL stays the same while the content changes. That's why HTML should get a short lifetime with `stale-while-revalidate`, or event-based revalidation like the ISR example, instead of purging the whole CDN on every deploy. The most dangerous mistake is caching a page with personal data at the CDN: the next visitor sees the previous visitor's name and cart. For any page that reads a login cookie, check the response headers before enabling public caching.

## Load only what's needed now

Lazy loading splits the bundle so rarely used parts load later. In Next.js, each route is already its own chunk. What's left for you to decide is heavy components that aren't needed right away (editors, charts, maps, 3D scenes), loaded with `next/dynamic` or `React.lazy`.

The [home page](/) of this site has an animated particle background built with Three.js. The library is heavy and purely decorative, so the component loads through `next/dynamic` with `ssr: false`, and only starts loading after the `load` event once the browser is idle. Visitors with reduced motion enabled never load it:

```tsx
'use client'
import dynamic from 'next/dynamic'

const ParticleBackground = dynamic(() => import('./ParticleBackground'), { ssr: false })
// The parent only renders <ParticleBackground /> after window load + requestIdleCallback,
// and skips it when the user has prefers-reduced-motion enabled
```

Anything loaded later is delayed when the user reaches it. For buttons or modals users are almost certain to open, prefetch on hover or keep them in the main bundle. For images, `loading="lazy"` suits images below the first screen, but putting it on the largest image at the top makes LCP worse, because the browser delays exactly the image that needs to appear first.

## State: split by where the data lives

Many React projects get messy because everything goes into one global store. Split by where the data really lives, and each kind gets a tool that fits:

| Kind of state | Example | Where it goes |
|---|---|---|
| Local | Whether a popup is open, an input's value | `useState` in the component |
| URL | Filters, current page, selected tab | Search params |
| Server cache | Order list, user profile | TanStack Query, SWR, or fetch in a Server Component |
| Global client | Theme, a guest's cart | Context, Zustand, Redux |

Filters in the URL mean a shared link shows the same results and the Back button works. API data is really a copy of server state, so let a library like TanStack Query handle caching, deduplicating requests and refreshing. Copy it into Redux and you have to rebuild all of that yourself. Once those two are separated, the global client state that remains is usually small.

## Service workers: offline and version updates

A service worker is a separate script that sits between the page and the network. It can intercept requests, serve from cache when offline, receive push notifications, and it is the base of a PWA. Service workers only run over HTTPS (localhost is exempt). On iPhone, web push works only for web apps added to the Home Screen, [starting with iOS 16.4](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/).

According to the [service worker lifecycle on web.dev](https://web.dev/articles/service-worker-lifecycle), a newly installed version waits until no tabs are controlled by the old one. A user who leaves a tab open all week runs the old version all week. `self.skipWaiting()` activates the new version immediately, but an open page may still run old JS while the service worker serves new files. A safer pattern is detecting the waiting version and showing a "New version available, reload?" prompt, as in [Workbox's guide](https://developer.chrome.com/docs/workbox/handling-service-worker-updates). If your app doesn't need to work offline, think twice before adding a service worker, because its cache bugs live on users' devices and are harder to clear than CDN cache bugs.

## Measure with real user data

Core Web Vitals currently has three metrics, with "good" thresholds measured at the 75th percentile of real page loads ([web.dev](https://web.dev/articles/vitals)):

| Metric | Measures | Good at |
|---|---|---|
| LCP | When the largest content element in the viewport renders | ≤ 2.5 s |
| INP | Delay from an interaction (click, key press) to the next paint, across the whole visit | ≤ 200 ms |
| CLS | How much the layout shifts unexpectedly | ≤ 0.1 |

Plenty of material still lists FID, but [INP replaced FID](https://web.dev/blog/inp-cwv-launch) in Core Web Vitals on March 12, 2024. FID only measured the delay before the first interaction was handled. INP looks at every interaction and includes processing and repaint time, so a page with a great FID can still have a poor INP. TTFB is useful for diagnosing slow SSR, but it isn't a Core Web Vital.

Core Web Vitals are a Google ranking signal, but [Google states](https://developers.google.com/search/docs/appearance/page-experience) that good scores don't guarantee top rankings, and relevant content still comes first. Calling them a "mandatory SEO requirement" overstates it.

Measuring doesn't need paid tools. Lighthouse gives lab data, handy while fixing things but no substitute for real data. Field data comes from PageSpeed Insights and Search Console (based on the Chrome UX Report), or you can send it yourself with the `web-vitals` library. This site uses Vercel Speed Insights, which also measures from real browsers. You only need Sentry or Datadog when you want per-session detail.

## The order of decisions for a new page

1. List the data on the page and note for each kind: how often it changes, how stale it may be, and whether it's per user.
2. Shared and rarely changing: SSG. Changes hourly or on admin edits: ISR with `revalidatePath`. Per user or exact to the second: SSR, or fetch on the client.
3. Set `Cache-Control` to match, and recheck the headers of every page that reads cookies.
4. Run `next build` and read the route table to make sure nothing turned dynamic by accident.
5. Move heavy, not-needed-yet components to `next/dynamic`, but let the LCP image load immediately.
6. Place state according to the table above before reaching for a global library.
7. After launch, track LCP, INP and CLS from real users, not just from Lighthouse on your own machine.
