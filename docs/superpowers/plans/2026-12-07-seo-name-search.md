# SEO for the Name Search Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the homepage's server-sent HTML say who Pragyan Das is, so a search for the name can find it.

**Architecture:** One data module (`lib/site.js`) feeds a shared `<Head>`, a JSON-LD graph, and a server-rendered profile component (`components/SeoContent.js`). The profile is visually hidden with the standard screen-reader clip pattern, so it cannot flash behind the desktop while the wallpaper loads; a `<noscript>` style un-hides it and hides the boot overlay.

**Tech Stack:** Next.js 13.4.5 pages router with `next export`, React 18, Tailwind, Jest + Testing Library. No TypeScript. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-07-seo-name-search-design.md`

## Global Constraints

- Title is exactly `Pragyan Das | PDOS`.
- `SITE_URL` is exactly `https://pragyand.github.io` (no trailing slash); canonical and sitemap URL are `SITE_URL + "/"`.
- Profile text is copied from `AboutApp`, `TaskManagerApp`, `ProjectsApp`. Nothing is added that those apps don't say.
- Email stays out of JSON-LD.
- No visible change to the desktop OS or the mobile layout.
- Don't touch the apps' own data, the FocusStar pages, or `.github/workflows`.
- No commits until Pragyan asks. Never push.

## Review Focus

1. Phone-width render: description, canonical and JSON-LD must still be in `<head>` after the mobile layout mounts. Checked in the browser in Task 4.
2. Keyboard Tab must not land on a link nobody can see. Test in Task 2.
3. A visitor without JavaScript must see the profile, not a black boot screen. Checked in Task 4 against the exported HTML with scripts stripped.
4. The profile must not show through the desktop before the wallpaper image loads (the desktop root has no background colour). Covered by the clip pattern; checked in Task 4.
5. JSON-LD `@id` references must resolve inside the graph. Test in Task 1.

---

### Task 1: Site constants, profile data, structured data

**Files:**
- Create: `lib/site.js`
- Modify: `public/sitemap.xml`
- Test: `__tests__/seo.test.js`

**Interfaces:**
- Produces: `SITE_URL`, `SITE_NAME` (`"PDOS"`), `SITE_TITLE`, `SITE_DESCRIPTION`, `PROFILE` (`name`, `role`, `bio`, `image`, `links.{github,linkedin,resume,email}`, `experience[]`, `projects[]`, `education`, `skills[]`, `certifications[]`), and `buildJsonLd()` returning `{ "@context", "@graph": [WebSite, ProfilePage, Person] }`.

- [ ] Write failing tests: `SITE_TITLE === "Pragyan Das | PDOS"`; `buildJsonLd()` has exactly one `Person` with `name === "Pragyan Das"`, a `ProfilePage` whose `mainEntity["@id"]` is that person's `@id`, every `{"@id"}` reference resolves to a node, and `JSON.stringify` of it does not contain the email; `public/robots.txt` and `public/sitemap.xml` both contain `SITE_URL`, and the sitemap `<loc>` is `SITE_URL + "/"`.
- [ ] Run `npx jest __tests__/seo.test.js` and see them fail on the missing module.
- [ ] Implement `lib/site.js`; set sitemap `<loc>` to the trailing-slash URL and `lastmod` to `2026-12-07`.
- [ ] Run the tests and see them pass.

### Task 2: Server-rendered profile

**Files:**
- Create: `components/SeoContent.js`
- Modify: `styles/globals.css` (add `.seo-content`)
- Test: `__tests__/seo.test.js`

**Interfaces:**
- Consumes: `PROFILE` from Task 1.
- Produces: default export `SeoContent()`, no props, root `<main class="seo-content">`.

- [ ] Write failing tests: exactly one `h1`, text `Pragyan Das`; `h2`s `About`, `Experience`, `Projects`, `Education`, `Skills`, `Links`; every company and project name from `PROFILE` appears; links to GitHub, LinkedIn and `/Pragyans_Resume.pdf` exist; every `<a>` has `tabindex="-1"`.
- [ ] Run and see them fail.
- [ ] Implement the component with plain elements only (no `next/image`, no client state) and add the `.seo-content` clip rule to `globals.css`.
- [ ] Run and see them pass.

### Task 3: Wire it into the page

**Files:**
- Modify: `pages/index.js` (one shared `<Head>`, mount `SeoContent` when not mobile, drop the old `<noscript>` block)
- Modify: `pages/_document.js` (`<noscript><style>` that hides `.boot-screen`, un-clips `.seo-content`, lets the page scroll)
- Modify: `components/BootSequence.js` (add class `boot-screen` to the root element, nothing else)

- [ ] Move every head tag into one `<Head>` rendered above the mobile/desktop branch, sourced from `lib/site.js`; add `<meta name="robots" content="index, follow, max-image-preview:large">`.
- [ ] Render `SeoContent` before the OS when `isMobile` is false. On mobile the mobile layout is the visible profile, so the hidden copy unmounts.
- [ ] Run `npx jest` and `npm run lint`; both clean.

### Task 4: Verify

- [ ] `npx next build && npx next export`; in `out/index.html` confirm: `<title>Pragyan Das | PDOS</title>`, one `<h1>` with the name outside `<noscript>`, bio text, canonical `https://pragyand.github.io/`, and JSON-LD that parses.
- [ ] Serve the export and load it at desktop width: boot and desktop look as before, no console errors or hydration warnings, no profile text visible while the wallpaper loads.
- [ ] Load at phone width: mobile layout as before; `<head>` still has description, canonical and JSON-LD.
- [ ] Load a copy with `<script>` tags stripped: the profile is readable and scrolls.
