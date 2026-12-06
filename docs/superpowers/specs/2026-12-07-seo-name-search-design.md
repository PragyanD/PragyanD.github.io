# SEO for the name search — design

Date: 2026-12-07

## Intent

Someone who searches "Pragyan Das" on Google should find this site. Today the
page gives Google little to tie it to that name.

## What's wrong today

- The `<title>` is `PDOS`. No name in the headline Google shows.
- The HTML body is empty of text. The boot screen types itself in with timers
  and every app is `dynamic(..., { ssr: false })`. The `<h1>` with the name is
  inside `<noscript>`, which Google skips because it runs JavaScript.
- `pages/index.js` has two `<Head>` blocks. Under 768px the mobile one replaces
  the desktop one, and it holds only a title. Google crawls with a phone-sized
  viewport, so in the rendered page the description, canonical, Open Graph tags
  and structured data all disappear.
- The `Person` structured data is minimal (name, job title, two links).
- `sitemap.xml` has a March `lastmod`.

Already fine: description, canonical, OG image (1200x630), Search Console
verification tag, `robots.txt`.

## Goals

- The name is in the title, the `<h1>` and the first text of the HTML that the
  server sends, with no JavaScript needed.
- Bio, experience, projects, education, skills and profile links are readable
  in that same HTML.
- Head tags are identical on mobile and desktop.
- Structured data tells Google this is the profile page of one person.
- The domain lives in one constant, ready for a custom domain later.

## Non-goals

- No visible change to the desktop OS or the mobile layout.
- No `/about` page.
- No refactor of the apps to read from shared data (see "Left as is").
- No changes to the FocusStar pages or the deploy workflow.
- Buying or configuring the domain.

## Anti-goal

Text in the HTML that says something the visible site does not. The content
layer carries the same facts as the About, Experience and Projects apps and
nothing else. No keyword lists.

## Approaches considered

1. **Content layer in the homepage** (picked). Server-render a semantic profile
   as the page's base layer; the boot screen and desktop, which are fixed and
   opaque, draw on top. Strongest for the homepage; visitors don't see the
   layer directly.
2. **Separate `/about` page.** Fully visible, but the homepage stays thin and
   Google may rank `/about` instead.
3. **Both.** Most coverage, most to keep in sync.
4. **Tags only.** Smallest, but the page still has nothing to read.

Picked 1 in conversation on 2026-12-07.

## Decisions made by Pragyan

- Content goes in the homepage (approach 1).
- Title: `Pragyan Das | PDOS`.
- Domain: stay on `pragyand.github.io` for now; a custom domain will be bought
  later, so the switch has to be cheap.

## Design

**`lib/site.js`** (new). `SITE_URL`, the title, the description, and the
profile data the content layer and structured data need: name, role, bio,
experience, projects, education, skills, certification, links. Values are
copied from the existing apps.

**`components/SeoContent.js`** (new). Plain semantic markup rendered on the
server: `<main>` with `<h1>Pragyan Das</h1>`, role, bio, then `<h2>` sections
for Experience, Projects, Education, Skills and Links (GitHub, LinkedIn,
resume PDF). It is visually hidden with the standard screen-reader clip
pattern, and its links are taken out of the Tab order so keyboard focus never
lands on something nobody can see. Screen readers do get it, which gives them
a readable profile ahead of the desktop UI.

Changed during planning (2026-12-07): the first draft put the layer behind the
OS as a fixed box and marked it `inert`. The desktop root has no background
colour, only the wallpaper image, so the text would have shown through until
the image loaded. The clip pattern cannot flash. On phone widths the component
unmounts, because the mobile layout already shows the same profile visibly.

**`pages/index.js`.** One shared `<Head>` above the mobile/desktop branch, built
from `lib/site.js`. `SeoContent` renders in the server HTML and on desktop. The
`<noscript>` block becomes a small style (in `_document.js`) that hides the
boot overlay, un-hides the profile and lets the page scroll, so a visitor
without JavaScript sees the profile instead of a black screen.

**Structured data.** One JSON-LD graph: `ProfilePage` whose `mainEntity` is a
`Person` (name, job title, description, image `profilePic.jpg`, `alumniOf`
UW-Madison, `knowsAbout` from skills, `sameAs` GitHub and LinkedIn), plus a
`WebSite` named `PDOS`. Email is left out of structured data.

**`public/sitemap.xml`.** Trailing-slash URL to match the canonical, today's
`lastmod`.

**Domain switch.** `robots.txt` and `sitemap.xml` are static files, so the
switch is `SITE_URL` plus those two files plus a `CNAME`. A test fails if
either file disagrees with `SITE_URL`.

## Tests

- `SeoContent` renders one `<h1>` with the name and each section heading.
- `robots.txt` and `sitemap.xml` contain `SITE_URL`.
- The JSON-LD graph parses and has a `Person` named Pragyan Das.

## Verification

`next build` and `next export`, then read `out/index.html`: title, one `<h1>`
with the name, bio text, canonical, JSON-LD present without JavaScript. Load
the page in a browser at desktop and phone width and confirm nothing looks
different and the head tags survive the mobile switch.

## Left as is

Bio, experience and project data already live in four places (`AboutApp`,
`TaskManagerApp`, `ProjectsApp`, `MobileLayout`). `lib/site.js` becomes a
fifth copy. Pointing the apps at it is a worthwhile cleanup but a separate
change.

## Outside the code (for Pragyan)

- Search Console: resubmit the sitemap and request indexing of the homepage
  after deploy.
- Link to the site from the LinkedIn and GitHub profiles (website field, bio).
- Use the exact name "Pragyan Das" on those profiles so Google connects them.
