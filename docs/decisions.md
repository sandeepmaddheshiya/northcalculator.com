# Architecture decision records

Short ADRs. Status: Proposed → Accepted (after owner approval) → Superseded.

## ADR-001: Stack as specified in BRIEF §2

- **Status:** Accepted 2026-11-23
- **Decision:** Next.js 16.4.6 (App Router), React 19.3, TypeScript 6.0.3 strict (TS 7 / tsgo skipped until the ESLint and Next.js type tooling officially support it) + `noUncheckedIndexedAccess`, Tailwind v4 with a CSS-variable token layer, next-intl, Vitest, Playwright, Lighthouse CI, pnpm.
- **Why:** This stack was already decided in the brief. We confirm the exact versions in Phase 1 against npm, using no version released less than 2 weeks before.

## ADR-002: Headless primitives = Radix UI (selective), native elements first

- **Status:** Accepted 2026-11-23
- **Decision:** Use native `<input>`, `<select>`, `<details>` wherever they're accessible enough. Import individual Radix primitives only for popover, dialog, tabs and toggle-group.
- **Why:** Per-primitive packages keep the 90 KB JS budget achievable. React Aria is excellent but its dependency graph is heavier on the calculator island.

## ADR-003: Taxonomy is flat, one category per calculator

- **Status:** Accepted 2026-11-23
- **Decision:** URLs are `/{locale}/{category}/{slug}`. Subcategories are only on-page groupings.
- **Why:** URLs stay stable as the catalogue grows, and there are no duplicate URLs from cross-listing. See taxonomy-and-wave1.md.

## ADR-004: Number handling

- **Status:** Accepted 2026-11-23
- **Decision:** Money and percentages that compound use decimal.js. Physics and everyday maths use `number` with an explicit per-calculator rounding policy. mathjs is lazy-loaded only for the scientific calculator. Parsing uses a locale-aware parser that accepts `1,234.56`, `1.234,56`, `1 234,56` and `12,34,567` (Indian grouping).
- **Why:** This avoids floating-point money bugs without paying for decimal.js on every page.

## ADR-005: Date arithmetic is calendar-date based

- **Status:** Accepted 2026-11-23
- **Decision:** Age, date difference and add-days work on plain calendar dates (Y-M-D), never on epoch ms. This avoids DST and time zone off-by-one errors. Time-zone conversion uses `Intl` / IANA tzdb. We evaluate the `Temporal` polyfill in Phase 1 and use native `Temporal` where available.

## ADR-006: Indian English formatting inside the `en` locale

- **Status:** Accepted 2026-11-23
- **Decision:** `en` content is shared, but number formatting follows the user's region preference (auto-suggested, stored locally): `en-US`, `en-GB` or `en-IN` (lakh/crore). This doesn't create separate URLs. Regional calculators (India income tax, UK take-home) are separate pages with their own slugs.
- **Why:** India is about 27% of the market leader's traffic. Separate `en-IN` URLs would duplicate content.

## ADR-007: Currency data provider (all currencies)

- **Status:** Accepted 2026-11-23 (owner asked for all country currencies; supersedes the ECB-only proposal)
- **Decision:** The primary source is the ExchangeRate-API open endpoint (`open.er-api.com`, no key, 160+ ISO 4217 currencies, updated daily, attribution link required). The fallback is the `@fawazahmed0/currency-api` daily JSON (served from jsDelivr). At build time a snapshot is embedded so the page renders a real default result without JS. On the client, the page refreshes from the primary source and falls back to the secondary source, then to the snapshot. The UI shows the rate timestamp and source and says "reference rates, updated daily", never "live". A daily Cloudflare deploy-hook rebuild keeps the snapshot fresh.
- **Why:** No free source with full currency coverage offers intraday rates. Daily reference rates, stated honestly, are good enough for a converter.

## ADR-008: Crawlers and AI bots allowed

- **Status:** Accepted
- **Decision:** robots.txt allows Googlebot, Bingbot, GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot and Google-Extended, per the brief. It blocks `/api/`, `/dev/`, internal search and the search index.
- **Deviation from BRIEF §9:** URLs with calculator-state query parameters are **not** blocked in robots.txt. Every such URL carries a canonical to the clean URL. Google's guidance is that robots-blocking a URL hides its canonical tag and can leave the URL indexed without content, so the canonical tag is the correct tool here.

## ADR-009: Logo

- **Status:** Accepted 2026-11-23
- **Decision:** The owner's logo (`brand/northcalculator-logo-source.png`, 2172×724 raster) is the brand mark. In Phase 1 we redraw it as a clean SVG (a full lockup, a mark-only version, and a 16/32 px favicon simplification) and take brand colours from it. Sampled colours: navy ≈ `#021B3A`, blue ≈ `#0A5CC0` → `#0A6FE0`. The compass "N" motif is the owner's chosen mark and appears in the logo only, not as decoration across the site (BRIEF §7).

## ADR-010: Hosting = Cloudflare Pages, fully static export

- **Status:** Accepted 2026-11-23 (owner: Cloudflare Pages)
- **Decision:** `output: 'export'` produces a static site that Cloudflare Pages serves from `out/`. There is no Node server, middleware or ISR. Consequences:
  - Locale routing is static (`/en/...`), and `/` 301-redirects to `/en` through `public/_redirects`. There is no IP or Accept-Language redirect, which matches the brief anyway.
  - Security headers come from `public/_headers`. Static export can't use per-request nonces, so a post-build script computes SHA-256 hashes of each page's inline scripts and injects a per-page `<meta http-equiv="Content-Security-Policy">`. `frame-ancestors` (which a meta tag can't carry) is set in `_headers`.
  - Changing data (currency) is refreshed client-side, with a build-time snapshot and a daily scheduled rebuild (ADR-007).
  - OG images, the sitemap, robots and llms.txt are generated at build time.
- **Why:** Static output is the fastest and cheapest option, and it keeps us host-agnostic. If we ever need a server, we can move to `@opennextjs/cloudflare` (Workers) without changing app code.

## ADR-011: Reviewer and publishing policy

- **Status:** Accepted 2026-11-23 (owner decision)
- **Decision:** The owner is the reviewer for all pages for now and will review them one by one after deploying. Every calculator has `review: { status: 'pending' | 'reviewed', reviewer, date }`. Pages are built and deployed regardless. The page shows an honest status: while pending, it says "Formulas verified against cited sources by automated tests; editorial review pending". Once reviewed, it shows "Reviewed by {name} on {date}". We never show a reviewed date for a page nobody has reviewed. A build flag `NOINDEX_UNREVIEWED_YMYL` (default `false`, per the owner) can noindex pending YMYL pages if we need it later.

## ADR-012: No keyword tools; demand from live SERP observation

- **Status:** Accepted 2026-11-23 (owner)
- **Decision:** Prioritise by public SERP evidence (autocomplete, People Also Ask, competitor coverage, public third-party snapshots). After launch, re-prioritise using Search Console.

## ADR-013: No analytics at launch

- **Status:** Superseded by ADR-032 on 2026-12-05 (owner: "leave it" on 2026-11-23)
- **Decision:** Ship without analytics or cookies, so no consent banner is needed. Optional later: Cloudflare Web Analytics, which is cookieless.

## ADR-014: Typography = IBM Plex Sans + IBM Plex Mono

- **Status:** Accepted 2026-11-23
- **Decision:** Plex Sans for UI and text, and Plex Mono for formulas, units, step working and data tables. Both are self-hosted through `next/font`. Script coverage uses the Plex sister families per locale (Devanagari, Arabic, Thai, JP, KR), which keeps one consistent voice across scripts. Plex has true tabular and lining figures.
- **Why:** Plex was drawn as an engineer's typeface. That fits the "precision instrument" concept, and it has the widest matched script family of any open superfamily. Two families total, within budget.

## ADR-015: JavaScript budget vs the framework floor

- **Status:** Accepted 2026-11-23 as option 1 (owner asked to proceed through all phases; may override). Budgets: content pages ≤ 150 KB gz total JS, calculator pages ≤ 180 KB, own calculator chunk ≤ 30 KB. CWV budgets remain release blockers.
- **Context:** BRIEF §10 sets ≤ 90 KB gz initial JS _including the framework_. Measured on this repo (2026-11-23): a page with **zero** client components loads **129 KB gz** on Next.js 16.4 + React 19.3 (React DOM ≈ 70 KB, App Router runtime ≈ 45 KB, router and Turbopack runtime ≈ 14 KB). Legacy polyfills (38 KB) are `nomodule`, so modern browsers skip them and they're excluded. Our own code adds about 11 KB (header search, theme toggle, icons). We already removed next-intl's client runtime (−16 KB) by passing pre-translated labels to islands.
- **Real-world impact measured:** Lighthouse mobile (simulated 4G, mid-tier CPU) scores **100/100/100/100**, with LCP 0.90 s, CLS 0.000 and TBT 40–84 ms. All CWV budgets in BRIEF §10 pass by a wide margin.
- **Options:**
  1. **Keep Next.js and redefine the budget** as framework floor + own code: total ≤ 150 KB gz on content pages, ≤ 180 KB on calculator pages, with own code ≤ 20 KB per content page and each calculator chunk ≤ 30 KB (unchanged). The CWV budgets stay as release blockers. _(Recommended: the CWV targets that users and Google actually experience are already met, and the brief's architecture stays intact.)_
  2. **Switch to Astro + Preact islands:** about 15–40 KB per page, so the 90 KB budget holds easily, but it means rebuilding the foundation and departs from BRIEF §2.
  3. **Keep Next.js and try to strip React from content pages:** not possible with the App Router. Every page hydrates the React runtime.

## ADR-016: English spelling

- **Status:** Accepted 2026-11-23
- **Decision:** The `en` locale uses US spelling ("math", "color"), matching the largest English search market (and the leading competitor). UK/IN users get region-aware number formatting (ADR-006), not separate spelling.

## ADR-017: Money in integer minor units instead of decimal.js (amends ADR-004)

- **Status:** Accepted 2026-11-23
- **Decision:** Money amounts that accumulate (amortization schedules, balances, totals) are held as integers in the currency's minor unit (cents, paise; 0 digits for JPY, 3 for BHD, taken from `Intl.NumberFormat`). Rates and growth factors use IEEE doubles. Every value that becomes money is rounded half-up to the minor unit at a documented step. Integer arithmetic is exact up to 2^53 minor units (about 90 trillion dollars), so `0.1 + 0.2` style errors can't occur. This drops decimal.js and saves about 12 KB gz on every money page.

## ADR-018: Own expression parser for the scientific calculator

- **Status:** Accepted 2026-11-23
- **Decision:** A recursive-descent parser (`src/engine/expr.ts`, about 4 KB) instead of mathjs (about 170 KB gz). There's no `eval`. Input is capped at 500 characters and 100 nesting levels, and factorial at 170! (the largest that fits a double). The calculator uses double precision (IEEE 754), and results are shown to 12 significant digits to hide binary noise. This is documented on the page. mathjs stays reserved for Wave 2 tools that need matrices or symbolic maths, and will be lazy-loaded there.

## ADR-019: Calculator content as typed TSX modules, not MDX

- **Status:** Accepted 2026-11-23
- **Decision:** Each calculator has a `content.<locale>.tsx` module that exports a typed `CalculatorContent` object (name, summary, UI labels, how-it-works, examples, guidance, FAQs). Type-checking guarantees every locale provides every section. Example prose receives the computed results, so the numbers in the text come from `compute()`. No MDX toolchain is needed.

## ADR-020: Client islands live in a client-side loader map

- **Status:** Accepted 2026-11-24
- **Context:** Importing each calculator's island from server code (the registry) made Turbopack put every island into the shared layout chunk. With one calculator, every page, including About, loaded its 12 KB island and compute code. With 100 calculators, every page would have loaded all of them.
- **Decision:** `src/calculators/islands.tsx` is a `'use client'` module that maps calculator id → `next/dynamic(() => import('./…/Island'))`. Server code renders `<CalculatorIslandFor id=…>` and never imports island files. Each island is its own chunk, server-rendered at build time and loaded only on its page. The content gate fails if a registered calculator has no island entry. `scripts/check-bundle.mjs` now counts chunks referenced from the RSC payload too, and enforces `calculatorChunkGzipBytes` (30 KB) on the JS a calculator page loads beyond a content page.

## ADR-021: Localised text outputs via `ctx.t` and `Intl.PluralRules`

- **Status:** Accepted 2026-11-24
- **Decision:** `ComputeContext.t(key, values)` fills the calculator's own UI strings, so `compute()` can return localised text such as "36 years, 6 months, 9 days". Plural forms are chosen with `Intl.PluralRules(locale)` (`unit.year.one`, `unit.year.other`, plus `few`/`many` for locales that need them). The island, the page (worked examples) and the OG route all pass the same strings, so prose, tool and image always agree. No ICU runtime is shipped to the client.

## ADR-022: Exact values over printed textbook values

- **Status:** Accepted 2026-11-24
- **Context:** Reference tests use worked examples from OpenStax, NIST, NHLBI and the ECB. Several printed values differ from the exact result in the last cent: the textbook rounded or truncated an intermediate value, or the page has a typo.
- **Decision:** Tests assert the exact value, computed independently in Python's `decimal` module at 40 digits, and the comment records the printed value and the reason. Known discrepancies: OpenStax Contemporary Mathematics Ex 6.101 ($528.50 vs exact $528.4946…), 6.114 ($649.95 vs $649.9427…), 6.41b and 6.42 (truncated, not rounded), 6.43 (truncated), 6.111 (total is payment × 360, while the ledger's last payment clears the rounding residue); Ex 6.56 is wrong in the book ($11,219.53 and $11,239.53 printed, exact $11,139.54) and is not used. Contemporary Mathematics Ex 6.11b is internally inconsistent ($36.70 − $29.52 printed as $7.38, then 29.52 ÷ 36.70 used as the discount rate); the correct answer is 19.56%, and Ex 6.14 is used as the reference instead. Ex 6.33 rounds interest up ($100.9726 → $100.98), a lender convention; we round half-up. The NHLBI BMI table repeats 232 lb at 4′11″/BMI 48 (should be about 237); that cell is skipped.

## ADR-023: Calculator conventions decided in Phase 2

- **Status:** Accepted 2026-11-24
- **BMI:** the category is taken from the BMI rounded to one decimal (the value shown), so 24.96 shows as 25.0 and is "Overweight". Imperial inputs use the exact definitions, not the 703 shortcut. WHO international categories by default, with the WHO 2004 Asian action points (23.0, 27.5, 32.5, 37.5) as an option.
- **Age:** month steps keep the birth day-of-month, clamped to month length (31 Jan → 28 Feb is one month), matching Python's `dateutil`. 29 February births use 28 Feb by default, with 1 Mar as an option. Fixed an engine bug where the 1 March rule could report "12 months".
- **GPA:** UC Berkeley's published 4.0 scale. Honors and AP/IB bonuses default to +0.5 and +1.0 but are editable, because schools set them and no national rule exists (College Board). Resolves open question Q8. A CBSE CGPA conversion, if built, will be its own page.
- **Mortgage:** PMI ends when the _scheduled_ balance (without extra payments) reaches 78% of the original value, per the US Homeowners Protection Act. Canadian semi-annual compounding is an option.
- **Loan:** APR with fees follows Regulation Z Appendix J (monthly IRR × 12). The EU/UK APRC, (1 + i)^12 − 1, is shown alongside.
- **Currency (amends ADR-007):** `pnpm build` runs `scripts/fetch-rates.mjs` first, so every deploy embeds that day's snapshot. If the fetch fails, the committed snapshot is kept. A custom-rate mode shows a provider's markup against the reference rate.

## ADR-024: Embeddable calculators

- **Status:** Accepted 2026-11-24
- **Decision:** `/embed/{locale}/{id}` renders a calculator alone, without site chrome, for iframes on other sites. Embed pages are `noindex` with a canonical to the main calculator page, link back to it, and share links point to the main page (`canonicalPath`). `public/_headers` detaches the site-wide `Content-Security-Policy` and `X-Frame-Options` for `/embed/*` and sets `frame-ancestors *`, because Cloudflare joins repeated headers with a comma, and browsers would enforce both policies. Every calculator page shows the iframe snippet. Verify the headers after deploy (seo-launch-checklist §2).

## ADR-025: No Web Workers yet

- **Status:** Accepted 2026-11-24
- **Context:** BRIEF §3 asks that compute can run in a Web Worker.
- **Decision:** Compute functions stay pure and DOM-free, so they _can_ move to a worker, but none needs to. The slowest current case (a 50-year amortization with extra payments, or the average of 10,000 values) completes in well under 5 ms, far below the 50 ms responsiveness target, and a worker would add a chunk and message-passing overhead to every calculator. Revisit for Wave 2 tools with heavy iteration (Monte Carlo, large matrices).

## ADR-026: Locale rollout waits for human review

- **Status:** Accepted 2026-11-24
- **Decision:** Phase 4 delivers the tooling (`pnpm i18n:status`, key-parity check, `docs/i18n-rollout.md`) but no new live locale. BRIEF §8 forbids publishing machine-translated or unreviewed pages, and no fluent reviewers are available yet. Every locale stays `planned` (not routed) until a reviewer signs it off.

## ADR-027: Random tools use a seeded generator and a reroll action

- **Status:** Accepted 2026-11-24
- **Context:** The random number generator and dice roller need fresh randomness, but compute functions must stay pure and deterministic (tests, SSR, embeds, history).
- **Decision:** Randomness enters only as an input. A definition can declare `reroll: { input, labelKey }`; the generic island then shows a button that writes a 128-bit seed from `crypto.getRandomValues` into that input, and draws one on first load when the URL has no seed. The input is `hidden` (kept in state and the URL, not rendered). Compute turns the seed into numbers with xoshiro128** (verified against the reference test vector) and unbiased rejection sampling. A shared link reproduces the exact draw. The tools are not for security purposes and say so.

## ADR-028: Island loader map split by category, with postbuild preloads

- **Status:** Accepted 2026-11-26 (refines ADR-020)
- **Context:** The single client map in `islands.tsx` compiles to one `next/dynamic` entry plus one chunk-loader module per calculator, about 0.1 KB gz each, mostly incompressible chunk hashes. Every calculator page and embed downloaded the whole map: 8 KB gz of the 30 KB own-code budget at 168 calculators. Each new calculator pushed unrelated embeds closer to the limit, and the empirical-formula embed reached 30.0 KB without being changed.
- **Decision:** `islands.tsx` maps category → `dynamic(() => import('./islands/{category}'))`, and each `islands/{category}.tsx` maps id → `dynamic(() => import('../{category}/{id}/Island'))`. `CalculatorIslandFor` takes `category` and `id`. A page loads the 13-entry top map, its own category's map and its island. Next.js only emits preloads for the first `dynamic` level, so `scripts/postbuild.mjs` reads the island props (`"category":…,"id":…`) from each page's RSC payload. It then finds that id's chunk list in the compiled category map the page loads and injects `<link rel="preload" as="script">` for the island chunks. The lookup is per page, because the map is compiled once per route with different shared chunks. It fails the build if any calculator page's island cannot be resolved, so a change in compiler output cannot silently bring back the waterfall. `check:bundle` sees the preloaded chunks and counts them as before. `pnpm new:calculator` adds entries to the category file and creates the file (plus its top-level entry) for a category's first calculator. The content gate checks both levels.
- **Consequences:** The largest embed fell from 30.0 KB to 25.4 KB own JS, and calculator pages lost about 1.5 KB. The map cost now grows with the size of a calculator's category, not the whole site. Playwright showed no duplicate chunk downloads and no unused-preload warnings on pages or embeds. If one category grows very large, it can be split further the same way.

## ADR-029: Trust pages state only what has happened

- **Status:** Accepted 2026-12-01 (owner request; refines ADR-011)
- **Context:** The About page, editorial policy and methodology said a person checks every fact and formula and credits the reviewer, while every calculator page said its review was pending. An audit found more overclaims: ten or more tests each (15 calculators have 9), decimal.js money (ADR-017 replaced it with integer minor units), sources no calculator cites, yearly re-reviews that have not happened, and “primary sources” where many are textbooks.
- **Decision:** These pages describe current practice, including that AI tools help write text, code and tests and that pages are published before a person reviews them. The pending label reads “results tested automatically, not yet reviewed by a person (review pending)”. Numbers and promises that tests do not enforce are left out. Each static page has its own “last updated” date (`SITE.pageUpdated`).
- **Consequences:** The About page’s review statement must match the review records (updated in ADR-030). Wording that adds a claim needs evidence in code or in review records. The internal rule of at least ten tests still stands, and 15 calculators need one more.

## ADR-030: Bulk review recorded on the owner's confirmation

- **Status:** Accepted 2026-12-01 (owner; applies ADR-011)
- **Context:** The owner, the sole reviewer, confirmed on 2026-12-01 that they have reviewed every calculator page published so far (174).
- **Decision:** All 174 are marked reviewed by the owner, dated 2026-12-01, the day of the confirmation. Versions and `contentUpdated` stay the same, because a review that changes nothing is not a content update and must not re-date the sitemap. New calculators start as `pending`, including any new unit converter, whose status is shared in `quantity-page.ts`.
- **Consequences:** The label is a statement by the owner and does not claim professional credentials. Health and finance pages would still benefit from a qualified reviewer. The About page states the cut-off date.

## ADR-031: Internal linking rules

- **Status:** Accepted 2026-12-01 (owner request)
- **Context:** Every calculator was reachable from the home page and its category page, but 51 of 174 had no link from another calculator, 28 had one, and no page linked to another inside its text. New calculators linked to older ones and were rarely linked back.
- **Decision:** Each calculator lists 5 or 6 related calculators, and at least three other calculators must link to it. A page may add `seeAlso` sentences with one `{link}` each, shown after the guidance, when another calculator fits better. Category pages have a short “Which one do you need?” guide (`src/content/linking.ts`). The home page features ten calculators under “Good places to start”, not “popular”, because that would be a claim about traffic. `src/calculators/linking.test.ts` enforces the rules.
- **Consequences:** Adding a calculator means adding it to the related lists of at least three others. Link sentences describe only what the target does. Navigation links do not change a calculator's version or content date.

## ADR-032: Microsoft Clarity usage analytics

- **Status:** Accepted 2026-12-05 (owner asked to add the Clarity tag, project `zo31z3dbhh`)
- **Decision:** Load Microsoft's standard Clarity tag inline in the locale layout (`src/lib/clarity.ts`, production builds only), so postbuild hashes it into the per-page CSP. CSP allows `https://www.clarity.ms` and `https://*.clarity.ms` in `script-src`, and `https://*.clarity.ms` and `https://c.bing.com` in `connect-src` and `img-src` (Microsoft's Clarity CSP page). Embeds never load it: they run on other people's sites.
- **Privacy:** the calculator island and the search dialog carry `data-clarity-mask="True"`, so inputs and results are not recorded. The privacy policy and About page say Clarity is used and which cookies it may set.
- **Consent:** there is no consent banner. Microsoft enforces Consent Mode for EEA, UK and Swiss visitors (no cookies without a consent signal). The owner should turn cookies off in Clarity under Settings → Setup so no visitor gets Clarity cookies; if a banner is added later, send consent through the Clarity Consent API.

## ADR-033: Depth over breadth while Google re-assesses the site

- **Status:** Accepted 2026-12-06 (owner: "ok do those")
- **Context:** On 2026-11-28 Google dropped indexed pages from 104 to 21 ("Crawled – currently not indexed": 144, source "Google systems"). The live site has no technical blocker. The pattern matches Google's helpful-content and scaled-content guidance: about 170 pages on many topics published in two days on a new domain with no links.
- **Decision:** No new calculators until pages return to the index. Improve the pages that had real search demand first (fraction, time duration, time, date, volume, slope, ratio, discount, percentage change): everyday worked examples, an optional `reference` table (`RefTable`, exact values via `engine/expansion.ts`) and an optional `checks` list that describes only tests that exist in compute.test.ts. Every AI-assisted page states how it was made (`draftedAi`), as Google's guidance on generated content suggests. The home page's START_HERE leads with the improved pages. No pages are noindexed: the owner wants them indexed.
- **Review:** improved pages are version 1.1.0; the owner reviewed them on 2026-12-06 and their review date was updated.
