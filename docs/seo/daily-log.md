# OCCTA daily website and search-visibility log

Written by the unattended daily SEO job. Newest entry at the bottom. Each run
reads this first so work isn't repeated.

## How the job works (read first)

- **Rotation for live checks:** take the sorted, de-duplicated `<loc>` URLs from
  `public/sitemap.xml` + `public/sitemap-learning.xml` (1-based line numbers).
  Each day check the lines where `line % 7 == weekday` (Mon=0 … Sun=6), plus the
  core pages (/, /broadband, /sim, /learn, /pricing, robots.txt, sitemap.xml).
- **Live fetching:** WebFetch refuses an occta.co.uk URL unless it first appeared
  in a WebSearch result in the same session (otherwise it waits ~5 minutes for an
  approval nobody gives, then blocks further fetches). Run WebSearch with
  `allowed_domains: ["occta.co.uk","www.occta.co.uk"]` first, then fetch the
  returned links. Search only surfaces ~12 of ~300 pages, so most live checks
  have to lean on the built-site audit below.
- **Built-site audit:** the crawlable HTML is the committed `seo-snapshots/*.json`
  (baked into the build by `vite-plugin-seo-snapshots.ts`), so the job audits
  those directly: titles, descriptions, H1 count, canonical, robots, JSON-LD,
  alt text, internal-link targets, sitemap coverage.
- **Local build is not possible in this workspace:** `package-lock.json` resolves
  packages from Lovable's mirror (europe-west4-npm.pkg.dev), which the workspace
  can't reach, and installing from the public registry instead was refused. The
  pull request's CI run (`npm ci`, typecheck, lint, unit tests, production build
  with the HTML prerender and `seo-check-dist`) is the build gate before merging.
- **Rampify data credits:** 200 total, never topped up. Max 10 a week, only for
  choosing article topics.
- **Live checks via Rampify scan_page (16 Dec):** scan_page fetches any page on
  the site fresh, with no WebFetch search-first restriction, and returns status,
  title, description, schema types and the page text. All 44 rotation pages
  worked this way. It doesn't fetch files (robots.txt, sitemaps). Delegate the
  rotation to a subagent so the page text stays out of the main context.
- **Publishing (16 Dec):** after the SEO Snapshots commit lands, call Lovable
  get_project and wait until `latest_commit_sha` equals that commit before
  deploy_project. A deploy started before the sync republishes the old code.
  Verify with scan_page about 3 minutes after the deploy. If the change still
  isn't live after about 5 minutes, call deploy_project once more (on 16 and
  17 Dec the first deploy never showed, and the next went live in 3-4
  minutes).

---

## 2026-12-12 (Saturday) — run 1

Reading taken: first run, so this log was created. Not a Monday and Rampify's
last full scan finished 16 hours earlier (277 pages), so no crawl_site today.

### Search Console (Rampify, 28 days to 9 Dec 2026)

- Clicks **80**, impressions **92,120**, average position **34.9**, CTR 0.09%.
- 90-day trend: weekly impressions up 177% (about 9.4k to 26.0k a week); weekly
  clicks flat at about 11-24.
- Biggest pages by impressions: /guides/cheap-sim-only-deals 21,697 (4 clicks,
  pos 47.6); /guides/no-contract-broadband-uk 8,841 (11 clicks, pos 25.2);
  /learn/best-sim-only-deals-uk 8,161 (1 click, pos 33.3); /business 7,322
  (0, pos 43.7); /broadband 6,730 (1, pos 37.5); /guides/broadband-for-students
  6,084 (2, pos 19.8); /compare/no-contract-broadband 4,853 (6, pos 35.3).
- /broadband-no-credit-check ranks **#5** for "broadband no credit check" (389
  impressions) and "no credit check broadband" (221) but got 0 clicks from them.
- Rising queries: student broadband/wifi (0 to ~127 a week), fttp broadband,
  business telecoms, SIM-only deal terms.
- Cannibalisation: "no contract broadband" (2,122 impressions) is split across 5
  pages; "rolling contract broadband" across 6; "best/cheap sim only deals"
  across /guides/cheap-sim-only-deals and /learn/best-sim-only-deals-uk;
  "business broadband" across /business and /business/broadband.

### Impression drops investigated

- /learn/digital-landline-power-cut: fell from ~1,100 to ~2 impressions a day
  on 5 Nov. 15,262 of its 90-day impressions came from one query ("digital
  landline power cut risk") while position stayed about 7-8, so demand for that
  query collapsed; nothing on the page changed. No fix needed.
- /guides/router-lights-and-broadband-troubleshooting: Search Console now says
  "Crawled - currently not indexed" (dropped about 20 Nov). Page loads fine, has
  a self canonical and schema. Likely overlap with /help/router-lights-explained,
  /guides/why-your-wifi-is-slow and other Wi-Fi guides. Backlog.
- /learn/broadband-speed-test-uk (9 Oct), /broadband-without-landline (8 Nov),
  /no-contract-broadband-uk (22 Nov), /business (2 Dec) also dropped. Not yet
  investigated. Backlog.

### Checks run

- **Rampify get_issues:** 78 issues (0 critical, 40 warnings, 38 info): 28
  "crawled - not indexed" (mostly city pages such as /broadband-reading,
  -derby, -blackpool, plus /contact, /billing-explained, /broadband/flex,
  /broadband/contract-saver), 7 "discovered - not indexed", 5 unknown to
  Google, 24 short meta descriptions, 8 schema-type suggestions, 1 short title
  (/legal/occta-care-terms), trailing slash not redirected (/broadband and
  /broadband/ both 200), /business/billing noindex with canonical to "/".
- **Live site (WebFetch):** the first attempt was blocked (see "How the job
  works"). Via search links, 12 pages fetched: /, /broadband,
  /broadband-no-credit-check, /learn/digital-landline-power-cut,
  /guides/router-lights-and-broadband-troubleshooting,
  /guides/broadband-for-students, /learn/best-sim-only-deals-uk,
  /guides/cheap-sim-only-deals, /learn/broadband-speed-guide,
  /learn/direct-debit-explained loaded fully. /sim-plans returned a head-only
  shell (client redirect to /sim). /guides/no-contract-broadband-uk came back
  as a stored copy. The other 41 rotation pages could not be surfaced; covered
  by the snapshot audit only.
- **Live content checks (on the 10 full pages):** no Price Lock 24 called "no
  contract", no card or phone payment offered, OCCTA Care described as tech
  support (not insurance), Digital Voice described as needing OCCTA broadband,
  plan speeds shown as "up to", with "where available" on Ultrafast and Gigabit.
- **Prices seen live:** Price Lock 24 Essential up to 80Mbps £34.99, Superfast
  up to 330Mbps £43.99, Ultrafast up to 550Mbps £51.99, Gigabit up to 1000Mbps
  £57.99; Flex 30 £37.99 / £45.99 / £52.99 / £57.99; Digital Voice from £4.95;
  SIM "Indicative from £12.00/mo" (home page).
- **Built-site audit (343 snapshots, 304 sitemap URLs):** every sitemap URL
  has a snapshot; no noindex on public pages; one H1 on every page; JSON-LD
  parses everywhere; no images without alt text; canonicals self-referencing
  except /guides/how-to-switch-broadband-uk (deliberately to
  /guides/how-to-switch-broadband). Found: 39 meta descriptions cut off
  mid-sentence by the 160-character trim; 3 short titles (/help/esim-setup,
  /help/move-home, /legal/occta-care-terms); /order in the sitemap; header nav
  (all pages) linking to /sim-plans, which only client-redirects to /sim.
- **robots.txt:** allows public pages, blocks private areas, lists both
  sitemaps plus the KB sitemap. OK.
- **CI:** CI and the SEO Snapshots workflow have failed at "Install
  dependencies" on every run since 6 Dec (package.json bumped
  vite-plugin-hmr-gate to ^1.8.3 without updating package-lock.json), so the
  crawlable snapshots haven't refreshed since 1 Dec, including the scheduled
  7 Dec run.

### Price and content inconsistencies (reported, not changed)

1. SIM from-price: home page "Indicative from £12.00/mo" (pricing engine) vs
   /learn/best-sim-only-deals-uk "OCCTA plans start from £8/mo." (hard-coded in
   src/data/learnPages.ts) vs a `product:price:amount` of 7.99 in the /sim-plans
   prerender (vite-plugin-prerender.ts).
2. Gigabit costs £57.99 on both Price Lock 24 and Flex 30
   (src/lib/pricing/chargedPrices.ts), while every other tier charges more for
   Flex 30, and the pricing unit-test fixtures use £58.99 for Gigabit Flex 30.
3. /broadband says "Setup from £0 where available for a limited time" with no
   end date; elsewhere "Setup from £0 where available".
4. /broadband-no-credit-check shows "✓ No commitment" on the same page as
   "Price Lock 24 has a 24-month minimum term".
5. /learn/broadband-speed-guide gives two different ranges for a 2-4 person
   household (50-100Mbps and 50-150Mbps).
6. SIM guide pages carry the broadband `product:price:amount` 34.99 in their
   head tags.

### Changes shipped

Pull request: https://github.com/wolvjackinc-commits/hello-occta-chat/pull/172,
CI green (npm ci, typecheck, lint, unit tests, production build + prerender +
seo-check-dist), squash-merged as
[1a155ee](https://github.com/wolvjackinc-commits/hello-occta-chat/commit/1a155ee8080392f183abecca1e54786c21d7b841).
The SEO Snapshots workflow then ran successfully for the first time since
1 Dec and committed
[bd40d73](https://github.com/wolvjackinc-commits/hello-occta-chat/commit/bd40d73a114a621d77fa0e79b5ce6006a58b321e)
(345 snapshot files refreshed). Published with Lovable deploy_project
(deployment 340d93be-b9aa-59b4-a1e2-b491aeceace0).

Verified live after publishing: Rampify scan_page fetched /learn/what-is-fttp
and /guides/broadband-for-students fresh (HTTP 200, new titles, descriptions
and canonicals). WebFetch showed the new /guides/no-contract-broadband-uk
title, description and corrected wording, and the /sim header link on
/guides/broadband-for-working-from-home. Pages WebFetch had already fetched
earlier in the run kept returning its cached old copy, so use Rampify
scan_page to verify pages that were fetched before publishing.

1. **Build fix:** package-lock.json synced to vite-plugin-hmr-gate 1.8.3 so
   `npm ci` works again in CI and in the SEO Snapshots workflow.
2. **Internal links and sitemap:** header nav, home SIM tile and SIM guide CTA
   now link to /sim instead of the /sim-plans client redirect; lead-capture
   privacy link to /privacy; /order removed from sitemap.xml.
3. **Titles and descriptions:** /guides/no-contract-broadband-uk ("No Contract
   Broadband UK: 30-Day Rolling Explained") and /guides/broadband-for-students
   ("Student Broadband & Wi-Fi UK: Avoid Long Contracts"), with complete
   descriptions under 160 characters; the Flex 30 guide's "cancel at any time
   without penalty" corrected to match its own 30-day notice wording;
   `fitMetaDescription` now ends on a full sentence (or adds "…"), fixing 39
   cut-off descriptions once snapshots refresh. Unit tests added.

### Article

- **Refreshed /learn/what-is-fttp** (same URL, about 1,000 words, 8 sections,
  6 FAQs, 6 sources). Targets "fttp broadband", "what is fttp", "fttp fibre",
  "fttp vs fttc". Sources: Ofcom Connected Nations 2026, Ofcom jargon buster,
  Openreach full fibre page, Openreach All IP FAQs, Openreach installation
  guide, Ofcom landline guidance. Links to the postcode check, /broadband, the
  ONT and installation guides, the speed guide and Digital Home Phone. Already
  in sitemap.xml (lastmod bumped) and llms.txt.

### Rampify data credits

200 of 200 left (none used this week).

### Backlog (next runs)

- From about 26 Dec, compare CTR with today's baseline (28 days to 9 Dec):
  /guides/no-contract-broadband-uk 11 clicks / 8,841 impressions;
  /guides/broadband-for-students 2 / 6,084; /learn/what-is-fttp 2 / 1,645
  (pos 40.2).
- /broadband-no-credit-check: #5 for "broadband no credit check" but 0 clicks;
  the title ("Broadband Eligibility & Ordering Requirements") doesn't match the
  search. Needs Saurabh to confirm what checks OCCTA actually runs before the
  title can say so accurately.
- Student guide: strengthen content (when to order before term, whose name the
  account is in, splitting the bill, moving out) for the growing student
  queries. Remove "follow the accepted 2026.10.1 terms" jargon.
- Consolidation plan (needs approval, prepare as a PR): no-contract cluster
  (/guides/no-contract-broadband-uk, /compare/no-contract-broadband,
  /no-contract-broadband-uk, /blog/no-contract-broadband-what-it-means,
  /broadband) and SIM-only cluster (/guides/cheap-sim-only-deals vs
  /learn/best-sim-only-deals-uk).
- Router-lights guide "crawled - not indexed": differentiate from the help
  article or plan a merge.
- Investigate drops: /learn/broadband-speed-test-uk, /broadband-without-landline,
  /no-contract-broadband-uk, /business.
- 24 short meta descriptions (Rampify list) and 3 short titles.
- Only emit `product:price:amount` on product pages (SIM guides show 34.99).
- 28 city pages "crawled - not indexed": likely thin/near-duplicate; don't add
  more; consider a consolidation proposal.
- Trailing-slash duplicates (/broadband and /broadband/ both 200): needs a
  hosting redirect rule; check whether Lovable hosting honours _redirects.
- Header uses /sim now; the customer app (AppBottomNav etc.) still links to
  /sim-plans (not crawled, low priority).
- Article ideas from queries: broadband with no setup fee / upfront costs
  (check overlap with /broadband-no-upfront-cost first), unlimited data SIM.
- Authority /learn articles carry their Article, BreadcrumbList and FAQPage
  JSON-LD twice (once in the head, once in the body); learnPages explainers
  only once. Find where the second copy comes from and drop it.
- After the snapshot refresh, 28 descriptions end in "…" (they were longer
  than 160 characters and have no sentence break that fits). Shorten the
  source descriptions for the highest-impression ones first.

---

## 2026-12-16 (Wednesday) — run 2

Reading taken: no runs logged on 13, 14 or 15 Dec, so Monday's crawl and two
rotation days were missed. Today ran Wednesday's rotation (line % 7 == 2) plus
the core pages, and started the missed weekly crawl_site after publishing. The
student guide refresh counts as today's content piece. It lives under /guides,
not /learn, because a new /learn page would compete with the guide Google
already ranks for those searches.

### Search Console (Rampify, 28 days to 13 Dec 2026)

- Clicks **73**, impressions **100,161**, average position **34.2**, CTR 0.07%
  (12 Dec run: 80 / 92,120 / 34.9 for the 28 days to 9 Dec).
- Weekly impressions are still rising (about 9.8k to 26.9k a week over 90
  days). Weekly clicks are flat at 12-23.
- Biggest pages: /guides/cheap-sim-only-deals 24,437 impressions (1 click, pos
  47.9); /guides/no-contract-broadband-uk 9,228 (10, pos 23.3);
  /learn/best-sim-only-deals-uk 7,640 (1, pos 29.4); /broadband 7,593 (1, pos
  36.6); /business 7,513 (0, pos 44.3); /guides/broadband-for-students 6,215
  (2, pos 18.5); /compare/no-contract-broadband 5,798 (7, pos 33.9).
- Student queries on page 2 with 0 clicks: "student broadband" 488 (pos 15.6),
  "student broadband deals" 415 (22.9), "student wifi deals" 357 (18.9),
  "student wifi" 289 (15.5), "broadband deals for students" 281 (20.4).
- /broadband-no-credit-check: 1,644 impressions, 3 clicks, pos 9.8 (#5-6 for
  "broadband no credit check" but 0 clicks from it).

### Impression drops checked

- /business (440 to about 100 a day from 2 Dec): /business/broadband rose
  from about 57 to 320 a day from 30 Nov. Google moved "business broadband"
  searches between the two pages. Canonical, robots and snapshot are fine, so
  this isn't a technical fault. Title split proposed in the consolidation plan.
- /broadband-without-landline (155 to 14 a day from 8 Nov): "Submitted and
  indexed", HTTP 200, no on-page issue. A ranking shift, nothing to fix.
- /learn/broadband-speed-test-uk (9 Oct): the "speed test" query had one 357-
  impression week and then stopped. Demand moved away; nothing to fix.

### Checks run

- **Rampify get_issues:** 88 (0 critical, 45 warnings, 43 info). Since 12 Dec:
  33 "crawled - not indexed" (was 28; mostly city pages, plus /contact,
  /sim, /privacy-policy, /broadband/flex, three /help pages), 8 discovered not
  indexed, 8 unknown to Google, 23 short descriptions, 9 schema-type
  suggestions (/help, /blog, /business/industries/*), 1 short title
  (/legal/occta-care-terms, fixed today), trailing slash not redirected.
- **Live site, 47 pages:** / and /broadband fetched with WebFetch.
  /sim-plans returns a head-only shell (product price meta 7.99). /learn and
  44 rotation pages fetched with Rampify scan_page: all HTTP 200, one H1
  each, no error pages. robots.txt and sitemap.xml were checked from the
  deployed source (scan_page doesn't fetch files, and WebFetch refuses URLs
  that weren't found by a search first).
- **Live content findings:** /no-contract-broadband-uk (the Flex 30 page)
  shows "Broadband from £34.99" in its hero and description, but £34.99 is the
  Price Lock 24 price and Flex 30 starts at £37.99 (PR #175, needs approval).
  Four city pages said "Is installation free? Yes" and two said "No hidden
  fees — the price you see is the price you pay" (fixed today). Grammar
  glitches on 7 city pages (fixed). /30-day-sim-only and /data-only-sim say
  SIM plans "aren't open for online ordering right now" while headed "Live
  plans". /guides/what-broadband-speed-do-i-need says full fibre is
  "symmetric or near-symmetric" (OCCTA Business Fibre 550 is 550/75). No Price
  Lock 24 called "no contract", no card or phone payment, Care not called
  insurance, Digital Voice needs broadband and power, speeds say "up to".
- **Prices seen live (unchanged since 12 Dec):** Price Lock 24 £34.99 /
  £43.99 / £51.99 / £57.99; Flex 30 £37.99 / £45.99 / £52.99 / £57.99 (up to
  80 / 330 / 550 / 1000Mbps, the last two where available); Digital Voice from
  £4.95; SIM "Indicative from £12.00/mo" on the home page but "from £8/mo" on
  /learn (still open from 12 Dec). Business Fibre 550 from £49.99 ex VAT and
  Business Gigabit from £59.99 ex VAT (/business/leased-lines); Care £4.99 and
  £8.99 a month; refer-a-friend £25/£10.
- **Snapshot audit (342 snapshots, 303 sitemap URLs):** every sitemap URL has a
  snapshot; no noindex on public pages; one H1 per page; JSON-LD parses;
  no images missing alt text. Found: 46 descriptions ending in "…"; 12 short
  help or legal titles; `product:price:amount` 34.99 on 341 pages, from a
  default in index.html; 39 snapshot pages outside the XML sitemaps (help
  articles probably covered by the KB sitemap, plus 10 /blog and 8 /guides
  pages); one internal link to /guides/switching-broadband-provider-uk, which
  has no route (TOPIC_LINKS key only, to check).
- **Local build:** not possible again (lockfile resolves from Lovable's
  mirror; installing from the public npm registry was refused). The PR's CI
  was the build gate.

### Changes shipped

Pull request: https://github.com/wolvjackinc-commits/hello-occta-chat/pull/174.
CI passed (npm ci, typecheck, lint, 671 unit tests, production build,
prerender of 342 routes, seo-check-dist on 341 sitemap URLs). Squash-merged as
[e36f359](https://github.com/wolvjackinc-commits/hello-occta-chat/commit/e36f359405b8bd752857c496a27b1932f7b090be).
The SEO Snapshots workflow then committed
[a8112fd](https://github.com/wolvjackinc-commits/hello-occta-chat/commit/a8112fd5509b955f257e09aa00e236af1e815af5)
(206 snapshot files refreshed).

Follow-up: https://github.com/wolvjackinc-commits/hello-occta-chat/pull/177,
squash-merged as
[4945ab8](https://github.com/wolvjackinc-commits/hello-occta-chat/commit/4945ab82341cb957fb332a859898109dfd1dbe9d).
The refreshed snapshots still had `product:price:amount` 34.99 on 284 pages.
The home prerender route wrote it into dist/index.html, the SPA shell that
every other route is rendered from, so #177 removes the price from that route
only. The SEO Snapshots workflow then committed
[fce7b36](https://github.com/wolvjackinc-commits/hello-occta-chat/commit/fce7b36583349a60e9482e0999753e4a1458a63d)
(219 files). Product price meta is now on 98 pages only: the home page,
/broadband, the keyword landings, the city pages, /no-contract-broadband-uk
and /landline (4.95).

**Publishing (lesson for future runs):** the first deploy_project call
(c375890b) ran before Lovable had synced the snapshot commit (Lovable's
last_edited_at was a minute after the call), so it republished the old code.
The second (00555199), made once get_project showed latest_commit_sha
a8112fd5, went live within about 3 minutes. Before deploying, check that
get_project's latest_commit_sha matches the commit you want. After the #177 snapshot commit synced, deploy d751a04e did not show live
after about 12 minutes. A fourth call (cbd6c484) went live within about 3
minutes. If a deploy doesn't show within about 5 minutes, deploy once more.

Verified live with Rampify scan_page after the second deploy: the
/guides/broadband-for-students refresh (1,865 words on the page, Article +
FAQPage + BreadcrumbList schema, "Useful pages", "Sources", "Last checked 16
December 2026"); the /legal/occta-care-terms title and full description; the
corrected Plymouth "Is installation free?" answer; the home page loads
normally (HTTP 200, same prices). After the fourth deploy, WebFetch showed no `product:` meta on
/learn/broadband-comparison-checklist-uk and /compare/occta-vs-ee, and
`product:price:amount` 4.95 still present on /landline. The new
/learn/leaving-bt description is live.

1. **Content:** /guides/broadband-for-students (details under Article).
2. **Descriptions and titles:** complete descriptions instead of "…" on
   /guides/cheap-sim-only-deals, /business (price wording unchanged),
   /learn/leaving-bt, /fixed-price-broadband and /legal/occta-care-terms ("Not
   insurance." was being cut). New search titles for /legal/occta-care-terms
   (through a `seoTitle` prop, so the on-page heading and terms are unchanged),
   /help/esim-setup and /help/move-home.
3. **City pages:** "an Exeter / Edinburgh / Aberdeen / Oxford / Ipswich /
   Inverness"; "OCCTA serves Stirling and Stirling"; "a price terms" (3).
   The installation-free claims (Plymouth, Aberdeen, Dundee, Huddersfield) and
   no-hidden-fees claims (Northampton, Blackpool) now use the wording other
   city pages already had.
4. **Product price meta:** removed the site-wide `product:price:amount` 34.99
   default from index.html, which had put the broadband price on SIM,
   business, help and legal pages. Product pages still set their own price.

### Waiting for Saurabh

- PR #175 (https://github.com/wolvjackinc-commits/hello-occta-chat/pull/175):
  the Flex 30 page shows the Flex 30 from-price (£37.99) instead of £34.99.
- PR #176 (https://github.com/wolvjackinc-commits/hello-occta-chat/pull/176):
  consolidation plan (no-contract cluster, SIM-only pair, business titles,
  city pages). Docs only.

### Article

- **Refreshed /guides/broadband-for-students** (same URL; about 400 to about
  1,600 words, 8 sections, 8 FAQs with FAQPage schema). Targets "student
  broadband", "student broadband deals", "student wifi (deals)", "broadband
  for students", "9 month broadband". Sources: Ofcom choosing broadband
  (speed figures), Ofcom contracts (contract summary), Ofcom social tariffs,
  Netflix recommended speeds. OCCTA facts checked live today: Flex 30 notice,
  ETF, cease charges and router return (/guides/no-contract-broadband-uk);
  Price Lock 24 term (/, /broadband); speed bands and BYO router £0
  (/broadband); Direct Debit or bank transfer only (/support); nominated
  contacts (/help/authorised-account-holder); home moves (/help/move-home); go-
  live email and 18+ at engineer visits (/help/order-to-activation-timeline).
  Links to /order (address check), /broadband, the speed and mesh guides and
  two help pages. The search title and description are unchanged from 12 Dec,
  to keep the CTR baseline. Sitemap lastmod bumped. Guides can now show
  "Useful pages" and "Sources" lists.

### Rampify data credits

200 of 200 left (none used this week). crawl_site started at about 06:45 UTC (site check 0e5ef319), standing in for the
missed Monday crawl. It ran against the second deploy, so the product-meta
follow-up shows from the next scan.

### Backlog (next runs)

- From about 26 Dec, compare CTR with the 12 Dec baselines:
  /guides/no-contract-broadband-uk 11 / 8,841; /guides/broadband-for-students
  2 / 6,084 (now refreshed: watch the student queries' positions too);
  /learn/what-is-fttp 2 / 1,645.
- On approval of PR #176, implement the chosen sections (content merge,
  redirects, sitemap, internal links). Section 3 (business titles) is
  metadata only and can go ahead without approval: /business for "business
  telecoms", /business/broadband for "business broadband".
- /broadband-no-credit-check title: still needs Saurabh to say what checks
  OCCTA runs.
- SIM from-price: £12.00 (home), £8 (/learn/best-sim-only-deals-uk, in
  src/data/learnPages.ts), 7.99 (/sim-plans prerender meta). Needs a decision.
- /guides/what-broadband-speed-do-i-need: thin (250 words); the
  "symmetric" claim and "It usually isn't — your Wi-Fi is" answer need
  correcting. Candidate refresh.
- Thin pages from the rotation: /guides/fibre-vs-full-fibre-explained (277
  words, 924 impressions, pos 39), /business/bundles (253 words, reads like
  internal notes), /help/authorised-account-holder, /help/data-and-privacy-requests,
  /help/parental-controls-and-safety.
- 41 descriptions still end in "…" (after today's 5): next are
  /no-contract-broadband-uk (covered by PR #175), /compare/occta-vs-* (4),
  /care pages (4), /business/industries/* (5), legal pages.
- Schema types: CollectionPage for /help and /blog, Service for
  /business/industries/*.
- City intros: "flexible monthly tie-ins" (Leeds) and "a price that won't
  change" (Leeds, not true of Flex 30). Wording check across all cities.
- Authority /learn articles carry their JSON-LD twice (from 12 Dec).
- /blog/monthly-rolling-vs-long-contracts links to
  /guides/switching-broadband-provider-uk, which has no route. Find where the
  blog body is stored first; if it's in the database, use the
  occta-db-change-check skill.
- Router-lights guide "crawled - not indexed": differentiate or merge.
- Trailing-slash duplicates: _redirects is honoured, so test a rule for
  /broadband/ to /broadband 301 in a separate PR (risk of loops; check hosting
  first).
- Article ideas: broadband with no setup fee or upfront costs (check overlap
  with /broadband-no-upfront-cost), unlimited data SIM (only if SIM ordering
  reopens).

---

## 2026-12-17 (Thursday) — run 3

Reading taken: Thursday rotation (line % 7 == 3, 43 pages) plus the core
pages. Not a Monday, and the last crawl_site started on 16 Dec, so the crawl
decision was made after publishing (see below). Today's content piece is a
refresh of /guides/broadband-for-gaming, the page Google already serves for the
growing gaming searches, rather than a new /learn page that would compete with
it.

### Search Console (Rampify, 28 days to 14 Dec 2026)

- Clicks **77**, impressions **101,586**, average position **34.1**, CTR 0.08%
  (16 Dec run: 73 / 100,161 / 34.2 for the 28 days to 13 Dec).
- Weekly impressions about 26.8k-27.1k for the last three weeks (flat at the
  new level); weekly clicks 20-27.
- Biggest pages: /guides/cheap-sim-only-deals 24,967 impressions (1 click, pos
  48.1); /guides/no-contract-broadband-uk 9,388 (12, pos 22.7); /broadband
  7,684 (1, pos 36.2); /business 7,582 (0, pos 44.5);
  /learn/best-sim-only-deals-uk 7,532 (1, pos 28.6);
  /guides/broadband-for-students 6,113 (3, pos 18.2);
  /compare/no-contract-broadband 6,060 (9, pos 33.4); /business/broadband
  4,926 (0, pos 38.3); /guides/broadband-for-gaming 2,559 (1, pos 23.7).
- Queries view (weekly): 564 queries with 40+ impressions. Growing: student
  queries (all pos 15-22, 0-1 clicks), "business telecoms" (7 to 101 a week,
  pos 72), "fttp broadband" (22 to 97 a week, pos 34), gaming ("gaming
  broadband" 0 to 54 a week pos 33, "broadband for gaming" 0 to 45 pos 32,
  "broadband for gamers" 0 to 40 pos 31), "broadband no set up fee" / "no
  setup fee" (197 + 181, pos 27-30, served by /broadband and the no-contract
  pages, not /broadband-no-upfront-cost), "unlimited data sim only" (160, pos
  17), "6 month broadband contract" (257, pos 31).
- /broadband-no-credit-check still #6-8 for "broadband no credit check" (390)
  and "no credit check broadband" (235) with 0 clicks from them.
- Page changes flagged by Rampify: all seen before (cheap-sim-only rise,
  digital-landline-power-cut drop, /business to /business/broadband shift,
  router-lights guide not indexed, speed-test and without-landline drops). No
  new drops.

### Checks run

- **Rampify get_issues:** 91 (0 critical, 43 warnings, 48 info): 32 crawled
  not indexed, 9 discovered not indexed, 4 unknown to Google, 31 short
  descriptions (Rampify counts under 120 characters), 9 schema-type
  suggestions (/help, /blog, /pricing, /business/industries/*,
  /help/own-router-setup), 3 not indexed (/business/billing, /business-sales,
  /status: all deliberate noindex/redirects), 2 canonical mismatches
  (/business/billing and /business-sales point at other pages on purpose),
  trailing slash not enforced.
- **Live site, 48 pages (Rampify scan_page, via a subagent):** the 5 core
  pages and all 43 rotation pages returned HTTP 200 with one H1, a title, a
  description, a self canonical and schema. No error pages. Full results were
  kept in the run's scratchpad only.
- **Live content findings:** /rolling-vs-fixed-broadband-comparison gave Price
  Lock 24 a "12 / 18 / 24 months" minimum term, promised "No mid-contract
  price hikes with OCCTA Flex 30" and said Flex 30's premium was "not with
  OCCTA" (fixed today). Full fibre called "symmetrical" on
  /guides/broadband-for-working-from-home and
  /guides/what-broadband-speed-do-i-need (fixed). "Can I 30-day rolling
  options available where eligible?" on 6 city pages and "Is there a setup
  fee? No" on 2 (fixed). Reported only: see below. No Price Lock 24 called
  "no contract", no card or phone payment, Care not called insurance,
  /broadband has the Digital Voice power caveat, every PSTN date says 31
  January 2027.
- **Prices seen live (unchanged):** Price Lock 24 £34.99 / £43.99 / £51.99 /
  £57.99; Flex 30 £37.99 / £45.99 / £52.99 / £57.99 (up to 80 / 330 / 550 /
  1000Mbps; Ultrafast and Gigabit full fibre where available); Digital Voice
  £4.95; Care £4.99 / £8.99; SIM "Indicative from £12.00/mo" (home) vs "from
  £8/mo" (/learn).
- **Snapshot audit (342 snapshots, 303 sitemap URLs):** no duplicate titles,
  no titles over 65 characters, no descriptions over 160, one H1 everywhere,
  canonicals self-referencing (except the deliberate
  /guides/how-to-switch-broadband-uk), no noindex on public pages, JSON-LD
  parses, no images without alt, no private routes in the sitemaps, every
  sitemap URL has a snapshot. 41 descriptions end in "…" before today's
  fixes. One internal link with no route:
  /blog/monthly-rolling-vs-long-contracts links to
  /guides/switching-broadband-provider-uk. That link is in the post body in
  the kb_articles table (database), so it needs a data change, not code.
- **Local build:** still not possible (lockfile resolves from Lovable's
  mirror). CI is the build gate.

### Reported, not changed (needs Saurabh)

1. **Annual price adjustments vs "no inflation-linked rises":** /sim
   (SimIndex.tsx), the SIM landings (ProductLanding.tsx, productLandings.ts)
   say "annual price adjustments apply", while /about says "Our residential
   contracts contain no CPI, RPI or percentage-based annual increases". If SIM
   plans can rise each year, /about should scope its claim to broadband; if
   not, the SIM wording is wrong.
2. **OCCTA Care terms:** "Version care-2026-11-v4" sits next to "This is the
   first version of the OCCTA Care terms" on /legal/occta-care-terms (terms
   document, so not changed).
3. **SIM ordering:** /sim says "Online plan listings are temporarily
   unavailable" but its FAQ says to enter a PAC or choose eSIM "at checkout";
   /o2-sim-only-deals is headed "Live plans" over "These plans aren't open for
   online ordering right now" (same issue as /30-day-sim-only on 16 Dec).
4. **SIM from-price** £12.00 (home) vs £8 (/learn): still open from 12 Dec.
5. /broadband: "Save up to £7/mo when you bundle!" appears nowhere else
   checked; confirm it's current. /help/billing mentions a "£10 late-payment
   administration charge" (not checked elsewhere).

### Changes shipped

Pull request: https://github.com/wolvjackinc-commits/hello-occta-chat/pull/179.
CI passed (npm ci, typecheck, lint, unit and database tests, production
build with the HTML prerender and seo-check-dist; Business Broadband
Guardrail, SEO Growth Check and SWITCH50 checks green). Squash-merged as
[3dd431a](https://github.com/wolvjackinc-commits/hello-occta-chat/commit/3dd431a63f65541b46e2abf331918911dfa018ea).
The SEO Snapshots workflow then committed
[95126c7](https://github.com/wolvjackinc-commits/hello-occta-chat/commit/95126c76439de85938452aa6a428e3b7d429f525)
(181 snapshot files refreshed).

**Publishing:** get_project showed latest_commit_sha 95126c76 before the
first deploy_project call (533a08ec), but nothing showed live after about 5
minutes. A second call (ab53b153) went live within about 4 minutes. Same
pattern as 16 Dec: expect to deploy twice.

Verified live with Rampify scan_page after the second deploy:
/guides/broadband-for-gaming (new description, 9 new H2 sections, "Useful
pages", "Sources", "Last checked 17 December 2026", 8 FAQs; Article +
FAQPage + BreadcrumbList schema); /business title "Business Telecoms UK:
Broadband, VoIP Phones & SIM | OCCTA"; /rolling-vs-fixed-broadband-comparison
("24 months", "No scheduled CPI/RPI price rise on OCCTA Flex 30", "including
at OCCTA"); /care/faq full description; /broadband-wakefield "Can I get a
30-day rolling plan?"; home page HTTP 200 with the same prices (£34.99,
£12.00, £4.95).

1. **Content:** /guides/broadband-for-gaming (details under Article).
2. **Factual corrections:** /rolling-vs-fixed-broadband-comparison (Price
   Lock 24 term 24 months, Flex 30 price-rise wording, premium wording);
   full fibre upload wording on /guides/broadband-for-working-from-home and
   /guides/what-broadband-speed-do-i-need (plus the speed guide's "It usually
   isn't — your Wi-Fi is" FAQ); city FAQs on Wolverhampton, Luton, York,
   Bournemouth, Wakefield, Wigan (grammar) and Norwich, Middlesbrough (setup
   fee).
3. **Titles (consolidation plan #176 section 3):** /business "Business
   Telecoms UK: Broadband, VoIP Phones & SIM"; /business/broadband
   "Business Broadband UK: Fibre & Full Fibre Quotes". Baseline for 28 days
   to 14 Dec: /business 0 clicks / 7,582 impressions (pos 44.5);
   /business/broadband 0 / 4,926 (pos 38.3); "business telecoms" pos 72.8,
   "business broadband" pos 49.1.
4. **Descriptions and titles:** complete descriptions on /about, /care/faq,
   /switch-broadband-provider; /switch-broadband-provider title without "in
   14 days"; /learn/broadband-for-pensioners-uk title without "2026".

### Article

- **Refreshed /guides/broadband-for-gaming** (same URL; about 350 to about
  1,600 words, 9 sections, 8 FAQs with FAQPage schema). Targets "gaming
  broadband", "broadband for gaming", "broadband for gamers", "best
  broadband for gaming", "good ping for gaming". Baseline (28 days to 14
  Dec): 1 click / 2,559 impressions, pos 23.7. Sources: Ofcom UK Home
  Broadband Performance (March 2023 latency: full fibre 4.9-7.3ms, FTTC up to
  12.5ms, ADSL2+ about 24ms; "some online gaming apps require a response time
  of less than 50ms"), Which? "What broadband speed do I need?" (50-100Mbps
  for 4K on one or two devices plus gaming), Xbox Wire (20Mbps for cloud
  gaming, wired Ethernet preferred, 5GHz), PlayStation Support (PS Portal
  cloud streaming 5 / 7 / 13Mbps), Twitch broadcasting guidelines (6,000kbps
  1080p60, 4,500kbps 720p60), ISPreview (Openreach 220/20 and 330/30 tiers).
  OCCTA facts checked live today: speed bands and full fibre where available,
  BYO router £0, static IP on selected services (/broadband); traffic
  management, no data cap unless the order says otherwise, no latency
  guarantee (/legal/network-management); Contract Summary speed estimate and
  minimum guaranteed speed where available. The old FAQ "We do not throttle,
  shape, or prioritise any traffic" contradicted the network policy and is
  replaced. Links to /order (address check), /broadband,
  /broadband-for-gaming, /full-fibre-broadband, the mesh and slow Wi-Fi
  pages, the speed-test help page and the network policy. Search title kept;
  description rewritten. Sitemap lastmod bumped (and for the corrected
  pages).

### Rampify data credits

200 of 200 left (none used this week). crawl_site started at about 06:25 UTC
(site check 31077d61) after publishing, because today changed about 20
pages.

### Backlog (next runs)

- From about 26 Dec, compare CTR with the baselines: 12 Dec
  (/guides/no-contract-broadband-uk 11 / 8,841; /learn/what-is-fttp 2 /
  1,645), 16 Dec (/guides/broadband-for-students 2 / 6,084) and today
  (/guides/broadband-for-gaming 1 / 2,559; /business 0 / 7,582;
  /business/broadband 0 / 4,926).
- PRs #175 and #176 still waiting for Saurabh.
- /broadband-no-credit-check title: still needs Saurabh to say what checks
  OCCTA runs.
- "broadband no set up fee" / "broadband no setup fee" (378 impressions, pos
  27-30) land on /broadband and the no-contract pages, not on
  /broadband-no-upfront-cost. Check that page's content and internal links
  before writing anything new.
- /guides/what-broadband-speed-do-i-need: still thin (about 250 words) with
  unsourced lines ("Most UK households are paying for speed they'll never
  use"). Candidate refresh; it can now link to the gaming guide's sources.
  Also check its overlap with /learn/broadband-speed-guide first.
- "fttp broadband" grew to 97 a week at pos 34 (/learn/what-is-fttp,
  refreshed 12 Dec): check position after the refresh settles.
- "unlimited data sim only" 160 impressions at pos 17
  (/guides/cheap-sim-only-deals): only worth work once SIM ordering reopens.
- Thin pages: /guides/why-your-wifi-is-slow (190 words),
  /business/contact-sales (71), /guides/fibre-vs-full-fibre-explained,
  /business/bundles.
- 38 descriptions still end in "…" after today's 3 (re-audited on the
  refreshed snapshots; /no-contract-broadband-uk is covered by PR #175): /compare/occta-vs-* (4), /care pages (3),
  /business/industries/* (5), legal pages, /switching, /refer-a-friend.
- Home page: Ultrafast and Gigabit in the speed slider have no "where
  available" next to them (the general availability note covers it); Digital
  Voice cards on /, /about, /full-fibre-broadband, /switch-broadband-provider
  mention broadband but not power. Small wording fix candidates (home page
  copy is content, not design).
- H1s that read as run-ons: /full-fibre-broadband ("Full fibre broadband
  fibre all the way in"), /o2-sim-only-deals.
- Town pages say "not a city-wide promise" for towns (Stockport,
  Bournemouth, Middlesbrough, Wrexham).
- /blog/monthly-rolling-vs-long-contracts → /guides/switching-broadband-provider-uk
  (no route): the link is in kb_articles (database). Either a data fix (use
  the occta-db-change-check skill) or a client-side alias in KbArticleView.
- Schema types: CollectionPage for /help and /blog, Service for
  /business/industries/*.
- Authority /learn articles carry their JSON-LD twice (from 12 Dec).
- Router-lights guide "crawled - not indexed": differentiate or merge.
- Trailing-slash duplicates: test a _redirects rule in a separate PR.

---

## 2026-12-18 (Friday) — run 4

Reading taken: Friday rotation (line % 7 == 4, 43 pages) plus the core pages.
Not a Monday, and the last crawl_site (17 Dec, 276 pages) had finished, so no
crawl today. Today's content piece is a refresh of
/learn/help-parents-landline-switch, the only page Google serves for a new
query at position 11, rather than a new page that would compete with it.

### Search Console (Rampify, 28 days to 15 Dec 2026)

- Clicks **80**, impressions **103,073**, average position **33.8**, CTR 0.08%
  (17 Dec run: 77 / 101,586 / 34.1 for the 28 days to 14 Dec).
- Weekly impressions 25.9k-27.2k for the last four weeks; weekly clicks 11, 20,
  20, 29 (the latest week is the best since early November).
- Biggest pages: /guides/cheap-sim-only-deals 25,455 impressions (1 click, pos
  48.0); /guides/no-contract-broadband-uk 9,721 (14, pos 22.0); /broadband
  7,708 (1, pos 36.3); /business 7,598 (0, pos 44.6);
  /learn/best-sim-only-deals-uk 7,312 (1, pos 28.1);
  /guides/broadband-for-students 6,189 (3, pos 18.2);
  /compare/no-contract-broadband 6,166 (10, pos 32.9); /business/broadband
  5,076 (0, pos 38.2); /guides/broadband-for-gaming 2,552 (1, pos 23.5).
- New query: "helping elderly with landline switch" 578 impressions in its
  first week, pos 11.0, 0 clicks, served only by
  /learn/help-parents-landline-switch (606 impressions, 2 clicks, pos 10.8).
  Refreshed today.
- New rises flagged by Rampify: /learn/how-to-switch-broadband from 6 Dec
  (30 to 67 impressions a day; 1,317 in 28 days, pos 40, 0 clicks) and
  /business/voice from 13 Nov (4 to 79 a day; 1,843, pos 45.9, 0 clicks). No
  new drops (the drops listed are the ones investigated on 12 and 16 Dec).
- /broadband-no-credit-check: 1,596 impressions, 3 clicks, pos 10.1 ("broadband
  no credit check" pos 8.2, 390 impressions, 0 clicks).

### Checks run

- **Rampify get_issues:** 91 (0 critical, 41 warnings, 50 info): 30 crawled
  not indexed (city pages, plus /sim, /help/digital-voice-setup,
  /help/move-home, /help/own-router-setup, /broadband-for-gaming,
  /broadband-for-working-from-home, /guides/fibre-broadband-explained,
  /cheap-broadband-near-me), 9 discovered not indexed (including /pricing,
  /contact, /broadband-for-students, /guides/how-to-switch-broadband), 6
  unknown to Google, 31 short descriptions (under 120 characters), 9
  schema-type suggestions, 3 deliberate noindex/redirects, 2 deliberate
  canonical mismatches, trailing slash not enforced. Odd one: Rampify lists
  /guides/router-lights-and-broadband-trustypocket as unknown to Google; no
  such link exists in the repo or sitemaps (probably an external typo link).
- **Live site, 48 pages (Rampify scan_page, via a subagent):** the 5 core
  pages and all 43 rotation pages returned HTTP 200 with one H1, a title, a
  description, a self canonical and schema. No error pages.
- **Live content findings (fixed today):** /guides/how-to-switch-broadband
  said "There is no minimum term" on a page offering Price Lock 24; /routers
  mentioned a "74Mbps plan"; /learn/digital-voice-explained said "999 calls
  are prioritised… we can provide a battery back-up unit" with no power-cut
  caveat; /learn/leaving-talktalk mixed Flex 30 exit terms into TalkTalk
  advice; 78 city and town pages used "City centre" / "Town centre" as a place
  name ("I live in City centre."); Nottingham FAQ "Is there really flexible
  monthly…? Correct —"; /partners/letting-agents title cut to "… £25 per |
  OCCTA". No Price Lock 24 called "no contract" elsewhere, no card or phone
  payment, Care not called insurance, speeds say "up to" with "where
  available".
- **Prices seen live (unchanged):** Price Lock 24 £34.99 / £43.99 / £51.99 /
  £57.99; Flex 30 £37.99 / £45.99 / £52.99 / £57.99; Digital Voice £4.95
  (+£3 unlimited UK calls, +£5 international, DECT handset £29); SIM
  "Indicative from £12.00/mo" (home) vs "from £8/mo" (/learn); static IP
  £5/mo and mesh kits £99 / £179 / £249 (/routers).
- **Snapshot audit (342 snapshots, 303 sitemap URLs):** no duplicate titles,
  no descriptions over 160, one H1 everywhere, canonicals self-referencing
  (except the deliberate /guides/how-to-switch-broadband-uk), no noindex on
  public pages, JSON-LD parses, no images without alt, no private routes in
  the sitemaps, every sitemap URL has a snapshot. 38 descriptions ended in
  "…" before today's fixes, 27 after; 14 titles of 61-64 characters before,
  10 after. Footer links to /status, /track-order and /business/support have
  no snapshot (app routes, not SEO pages; fine).
- **Local build:** still not possible (lockfile resolves from Lovable's
  mirror). CI is the build gate; changed files passed a standalone TypeScript
  syntax check.

### Reported, not changed (needs Saurabh)

1. **Complaints target:** /complaints says "We aim to resolve complaints within
   5 working days"; /help/how-to-complain says "within 10 working days".
   Complaints policy, so not changed.
2. **Digital Voice card on /landline:** the bullet "30-day and fixed-term
   options are shown in the live SIM catalogue" is SIM wording. It lives in
   src/lib/pricing/retailCards.ts, which feeds the pricing engine and order
   journey, so it needs approval.
3. **Back-up equipment cost:** /help/digital-voice-telecare says "If equipment
   is involved, we'll explain any cost", while Ofcom's guidance (quoted on
   /learn/digital-landline-power-cut) says at least one solution should be
   free for customers who depend on their landline. Confirm OCCTA's policy.
4. **Pricing page:** /broadband-cashback-offer says "Current prices are shown
   on our pricing page", but /pricing shows no prices.
5. **Static IP:** /routers offers it as a "£5/mo add-on for FTTC/FTTP plans";
   /broadband lists it only on Ultrafast and Gigabit ("selected services").
6. Still open: SIM from-price £12.00 vs £8; SIM pages that say ordering is
   unavailable online but mention "checkout"; annual price adjustments on SIM
   vs /about; PRs #175 and #176.

### Changes shipped

Pull request: https://github.com/wolvjackinc-commits/hello-occta-chat/pull/181.
CI passed (CI, SEO Growth Check, Business Broadband Guardrail, SWITCH50
verification). Squash-merged as
[7a9d6b4](https://github.com/wolvjackinc-commits/hello-occta-chat/commit/7a9d6b4d47fca13419b87d01084953bb50783a82).
The SEO Snapshots workflow then committed
[2fa9c21](https://github.com/wolvjackinc-commits/hello-occta-chat/commit/2fa9c21edec4cddc379c0e73049d267ac58e174e)
(193 snapshot files refreshed).

**Publishing:** get_project showed latest_commit_sha 2fa9c21 before the first
deploy_project call (58ea7b1c); nothing showed live after about 6 minutes. A
second call (1ae18b5e) went live within about 4 minutes. Third day running:
expect to deploy twice.

Verified live with Rampify scan_page after the second deploy:
/learn/help-parents-landline-switch (new title, description and H1, 11
sections, 8 FAQs, Article + FAQPage + BreadcrumbList schema, "last reviewed
2026-12-18", 2,085 words on the page); /broadband-derby ("the city centre" in
the description, intro and FAQs); /guides/how-to-switch-broadband (both terms
stated); /compare/occta-vs-hyperoptic (complete description); home page HTTP
200 with the same prices (£34.99, £12.00, £4.95).

1. **Content:** /learn/help-parents-landline-switch (details under Article).
2. **Factual corrections:** /guides/how-to-switch-broadband,
   /routers, /learn/digital-voice-explained (999 FAQ), /learn/leaving-talktalk.
3. **City pages:** "the city centre" / "the town centre" on 78 pages
   (src/data/locationLocal.ts); Nottingham FAQ reworded. Sitemap lastmod not
   bumped for these (grammar only).
4. **Titles and descriptions:** /compare/occta-vs-* template (4 cut
   descriptions fixed), /business/industries/* (5 descriptions; titles now
   under 60 without "— UK"), /switching, /learn/broadband-social-tariffs-
   pension-credit, /partners/letting-agents title and description.

### Article

- **Refreshed /learn/help-parents-landline-switch** (same URL; about 600 to
  about 1,650 words, 11 sections, 8 FAQs with FAQPage schema). Targets
  "helping elderly with landline switch" and related searches. Baseline (28
  days to 15 Dec): 2 clicks / 606 impressions, pos 10.8; the query itself
  578 impressions, pos 11.0, 0 clicks. New title "Helping Elderly Parents With
  the Landline Switch | OCCTA", new H1 and description. Sources: GOV.UK moving
  landlines to digital technologies (January 2027; plug into the router;
  interim landline service until a digital option or 2030), GOV.UK PSTN
  charter (no telecare user moved without a compatible, functioning
  solution), Ofcom 2018 power-cut guidance (at least one hour, free for
  landline-dependent customers), Age UK (keep the number in most cases; don't
  buy new analogue alarms; scam warning), Which? (scam BT calls; switchover
  itself involves no fees), ISPreview 11 Dec 2026 (Openreach: just under
  800,000 lines left; 31 January 2027; no hard disconnection, eVAC). OCCTA
  facts checked live today: /landline (needs OCCTA broadband, from £4.95/month
  where eligible, phones plug into the router, keep your number),
  /help/digital-voice-setup (don't cancel before the port),
  /help/authorised-account-holder (nominated contact, power of attorney),
  /help/vulnerable-customer-support (free, confidential, no evidence needed),
  /help/accessible-formats (large print, braille, audio; Relay UK), /support
  (Direct Debit or bank transfer only; never asks for passwords or codes).
  Links to /landline, /order, the telecare, power-cut and pensioners guides
  and two help pages; new inbound link from /learn/digital-voice-explained.
  Sitemap lastmod and llms.txt label updated.

### Rampify data credits

200 of 200 left (none used this week). No crawl_site today; the next one is
due Monday 21 Dec (today's changes are mostly one template plus wording).

### Backlog (next runs)

- From about 26 Dec, compare CTR with the baselines: 12 Dec
  (/guides/no-contract-broadband-uk 11 / 8,841; /learn/what-is-fttp 2 /
  1,645), 16 Dec (/guides/broadband-for-students 2 / 6,084), 17 Dec
  (/guides/broadband-for-gaming 1 / 2,559; /business 0 / 7,582;
  /business/broadband 0 / 4,926) and today
  (/learn/help-parents-landline-switch 2 / 606, pos 10.8).
- /learn/how-to-switch-broadband is rising (1,317 impressions, pos 40, 0
  clicks). It overlaps /guides/how-to-switch-broadband (discovered, not
  indexed) and /switching. Check its queries and title before writing
  anything; possibly part of the consolidation plan.
- /business/voice rising (1,843 impressions, pos 45.9, 0 clicks): check its
  queries, title and description.
- PRs #175 and #176 still waiting for Saurabh.
- /broadband-no-credit-check title: still needs Saurabh to say what checks
  OCCTA runs.
- "broadband no set up fee" / "no setup fee" (pos 27-30): check
  /broadband-no-upfront-cost content and internal links first.
- /guides/what-broadband-speed-do-i-need: still thin; check overlap with
  /learn/broadband-speed-guide first.
- 27 descriptions still end in "…": /care pages (3), legal pages (9, metadata
  only), /billing-explained, /broadband/contract-saver, /business/bundles,
  /fibre-broadband, /sim-only-plans, /refer-a-friend, /small-business-telecom,
  /vulnerable-customers, /cheap-broadband-near-me, /blog and guide pages.
- Content glitches from today's rotation, not yet fixed: /ee-sim-only-deals H1
  "SIM only on EE OCCTA plans, clear terms"; /compare/occta-vs-hyperoptic H1
  all capitals; /landline "OCCTA Router" heading over "use your own router";
  /learn/leaving-bt "you never speak to BT retention" (absolute).
- Home page Ultrafast/Gigabit "where available" and Digital Voice power
  caveat on /, /about, /full-fibre-broadband, /switch-broadband-provider.
- /blog/monthly-rolling-vs-long-contracts → /guides/switching-broadband-provider-uk
  (no route; link is in kb_articles, use occta-db-change-check).
- Schema types: CollectionPage for /help and /blog, Service for
  /business/industries/*.
- Authority /learn articles carry their JSON-LD twice (from 12 Dec).
- Router-lights guide "crawled - not indexed": differentiate or merge.
- Trailing-slash duplicates: test a _redirects rule in a separate PR.

---

## 2026-12-19 (Saturday) — run 5

Reading taken: Saturday rotation (line % 7 == 5, 43 pages) plus the core pages.
Not a Monday, and the last crawl_site (17 Dec) had finished, so no crawl today.
New broadband prices (PR #183, approved by Saurabh, merged 05:13 UTC) went live
before this run, so today's price comparison checks the new prices. Today's
content piece is a refresh of /guides/why-your-wifi-is-slow, the page Google
already shows on page one for "why is my internet slow", rather than a new page
that would compete with it.

### Search Console (Rampify, 28 days to 16 Dec 2026)

- Clicks **83**, impressions **104,141**, average position **33.6**, CTR 0.08%
  (18 Dec run: 80 / 103,073 / 33.8 for the 28 days to 15 Dec).
- Weekly impressions 24.4k-27.8k for the last four weeks; weekly clicks 11, 22,
  23, 27.
- Biggest pages: /guides/cheap-sim-only-deals 25,570 impressions (1 click, pos
  47.9); /guides/no-contract-broadband-uk 10,293 (16, pos 21.1); /broadband
  7,676 (0, pos 36.6); /business 7,448 (0, pos 45.0);
  /learn/best-sim-only-deals-uk 6,951 (1, pos 28.2);
  /compare/no-contract-broadband 6,212 (12, pos 32.3);
  /guides/broadband-for-students 6,185 (3, pos 18.1); /business/broadband
  5,442 (0, pos 38.2); /guides/broadband-for-gaming 2,591 (1, pos 23.6);
  /learn/what-is-fttp 2,261 (2, pos 37.7).
- /guides/why-your-wifi-is-slow: 750 impressions, 0 clicks, pos 16.0; "why is
  my internet slow" 105 impressions at pos 6.5, "why is my wifi slow" 45 at
  9.7, "how to fix slow wifi" 40 at 8.2, all 0 clicks. /help/slow-wifi-fix and
  /learn/slow-broadband-fixes have no queries. Refreshed today.
- /business/voice (1,807 impressions, pos 46.8): queries are SIP trunk and
  hosted VoIP terms at pos 23-82; the title already says "Hosted VoIP & SIP
  Trunks", so this is a ranking problem, not a title one. Left.
- /learn/how-to-switch-broadband (1,339, pos 39.8): "switch broadband" 211 at
  pos 36, "one touch switch" terms at pos 46-63. It overlaps
  /guides/how-to-switch-broadband (the topic's primary page in
  topicCanonicals.ts); belongs in the consolidation plan (#176).
- No new impression drops (the drops Rampify lists are the ones investigated on
  12 and 16 Dec).

### Checks run

- **Rampify get_issues:** 91 (0 critical, 41 warnings, 50 info), unchanged
  from 18 Dec: 30 crawled not indexed, 9 discovered not indexed, 6 unknown to
  Google, 31 short descriptions, 9 schema-type suggestions, 3 deliberate
  noindex/redirects, 2 deliberate canonical mismatches, trailing slash not
  enforced.
- **Live site, 47 pages (Rampify scan_page, via a subagent):** the 5 core pages
  and all rotation pages returned HTTP 200 with one H1, a title, a
  description, a self canonical and schema. No error pages. /broadband title is
  61 characters; 6 descriptions end in "…".
- **New prices live:** /broadband shows Price Lock 24 £34.99 / £39.99 / £50.99
  / £54.99 and Flex 30 £36.99 / £41.99 / £51.99 / £55.99; every other page
  checked uses £34.99 / £36.99 as from-prices. The database headline matches
  (read-only query of platform_settings).
- **Stale prices found:** /broadband/flex and /broadband/contract-saver price
  tables still showed the old prices (£37.99 / £43.99 / £45.99 / £52.99 /
  £57.99) in the crawlable HTML, next to "from £36.99" in the same page. Cause:
  the 05:18 SEO Snapshots run rendered the tables from the live order catalogue
  before the new prices reached it. Fixed by today's merge, which re-runs the
  snapshots (verified below). No old price anywhere in src/, public/ or the
  prerender plugins.
- **Live content findings (fixed today):** /landline-plans FAQ "999 and 112
  work exactly the same" (no power-cut caveat, contradicting /broadband);
  "by 2027" for the PSTN switch-off on /landline-plans, /learn, /guides and
  three guides; home page Digital Voice card without a power caveat;
  /compare/occta-vs-now-broadband title "NOW Broadband Broadband";
  "small offices teams" on /business/industries/offices; Solihull description
  "town centre (B90)".
- **Prices seen live:** broadband as above; Digital Voice £4.95 (+£3 unlimited
  UK calls, £5 international pack); Care £4.99 / £8.99 (quarterly and yearly
  sums correct); SIM "Indicative from £12.00/mo" (home) vs "from £8/mo"
  (/learn); business SIM £7.50 / £12.50 / £18.50 + VAT; refer-a-friend £25 /
  £10 (residential), £50 / £25 (business); late fee £10; cease charge £114 /
  £60; static IP £5/mo on /routers only.
- **Snapshot audit (342 snapshots, 303 sitemap URLs):** no duplicate titles,
  no descriptions over 160, one H1 everywhere, canonicals self-referencing
  (except the deliberate /guides/how-to-switch-broadband-uk), no noindex on
  public pages, JSON-LD parses, no images without alt, no private routes in
  the sitemaps, every sitemap URL has a snapshot. 27 descriptions end in "…";
  10 titles of 61-64 characters. Links without a snapshot: /business/billing
  (redirect), /care/join (app route), /guides/switching-broadband-provider-uk
  (kb_articles link, known).
- **robots.txt:** allows public pages, disallows the private routes.
- **Local build:** still not possible (lockfile resolves from Lovable's
  mirror). CI is the build gate; changed files passed a TypeScript parse check.

### Reported, not changed (needs Saurabh)

1. **PR #175 is now stale:** it hard-codes Flex 30 "37.99" in
   vite-plugin-prerender.ts (twice). The Flex 30 from-price is now £36.99, so
   those two values must change before it is merged (the page code itself
   reads CHARGED_PRICES and would show £36.99).
2. **Battery back-up promise:** /landline-plans says "we send a battery back-up
   unit free to any customer over 65, disabled, or without a working mobile
   signal at home", while /help/digital-voice-telecare says "If equipment is
   involved, we'll explain any cost" (reported 18 Dec). Confirm the policy.
3. **Business SIM:** the /business/sim title and description promise "EU
   Roaming" from £7.50, but the Lite plan doesn't include EU roaming; "Add and
   remove lines any month, no renegotiation" sits next to 24-month plans with
   exit charges.
4. **Router return:** /guides/no-contract-broadband-uk says the router "should
   be returned if you cancel within the first 12 months"; /help/cancel-or-switch
   says "If you bought it, it's yours to keep". Which is right?
5. **Late fees:** /learn/paying-broadband-bill says "Late fees only apply after
   7 days; service suspension only after 30"; /terms doesn't give those
   periods.
6. **/pricing** says "We don't quote a single headline figure" and never names
   Price Lock 24 or Flex 30, while every other page leads with £34.99.
7. Still open: SIM from-price £12.00 vs £8; SIM pages that say ordering is
   unavailable online but mention "checkout" (/sim, /esim,
   /guides/cheap-sim-only-deals); annual price adjustments on SIM vs /about;
   complaints target 5 vs 10 working days; /broadband "Save up to £7/mo when
   you bundle!"; PR #176.

### Changes shipped

Pull request: https://github.com/wolvjackinc-commits/hello-occta-chat/pull/185.
CI passed (CI, Business Broadband Guardrail, SEO Growth Check, SWITCH50
verification). Squash-merged as
[efab6b9](https://github.com/wolvjackinc-commits/hello-occta-chat/commit/efab6b9045889c7d5172e86d5505e08627887e9d).
The SEO Snapshots workflow then committed
[75cf1bc](https://github.com/wolvjackinc-commits/hello-occta-chat/commit/75cf1bcf9b48add198fdfabe7827cb61d2455b24)
(100 snapshot files refreshed, including /broadband/flex and
/broadband/contract-saver with the new prices).

**Publishing:** get_project showed latest_commit_sha 75cf1bcf before the first
deploy_project call (db5f43cb); nothing showed live after about 5 minutes. A
second call (3c6c0c17) went live within about 4 minutes. Fourth day running:
expect to deploy twice.

Verified live with Rampify scan_page after the second deploy:
/guides/why-your-wifi-is-slow (new title, description and H1, 8 sections, 8
FAQs, Useful pages and Sources; Article + FAQPage + BreadcrumbList, HowTo gone;
2,437 words on the page); /broadband/flex and /broadband/contract-saver
(tables now £34.99 / £39.99 / £50.99 / £54.99 and £36.99 / £41.99 / £51.99 /
£55.99); /landline-plans (999 FAQ with the power caveat, 31 January 2027);
/compare/occta-vs-now-broadband title "OCCTA vs NOW Broadband — Compare Current
Terms"; home page HTTP 200 with the new Digital Voice card wording and the
same prices (£34.99, £12.00, £4.95).

1. **Content:** /guides/why-your-wifi-is-slow (details under Article).
2. **Digital Voice and switch-off date:** /landline-plans 999 FAQ and short
   answer; home page Digital Voice card; "31 January 2027" on
   /learn/digital-voice-explained, /guides/pstn-switch-off-uk,
   /guides/digital-voice-uk and /guides/digital-voice-vs-landline (no longer
   "more reliable").
3. **Titles and typos:** /compare/occta-vs-* title template (NOW Broadband),
   /business/industries/* hero sentence, Solihull description (B91).

### Article

- **Refreshed /guides/why-your-wifi-is-slow** (same URL; 190 to about 1,700
  words of guide text, 8 sections, 8 FAQs with FAQPage schema). Targets "why is
  my internet slow", "why is my wifi slow", "how to fix slow wifi", "why is my
  broadband so slow", "slow broadband speed". Baseline (28 days to 16 Dec): 0
  clicks / 750 impressions, pos 16.0; "why is my internet slow" 105
  impressions at pos 6.5. New title "Why Is My Internet or Wi-Fi Slow? Causes &
  Fixes | OCCTA" (56), new H1 and description (140). Sources: Ofcom "Improving
  your wifi experience" (19 Feb 2024: placement, interference from microwaves,
  baby monitors, fairy lights and cordless phones, bands, mesh £60 to over
  £200, extenders, powerline from about £20, Wi-Fi standards table, Ethernet),
  Ofcom broadband speeds code page (nine listed providers, minimum guaranteed
  speed, 30 days to fix, exit without fee, bundles from 21 Dec 2022, not rolling
  contracts, 8-10pm busy-time estimates), Which? "How to speed up slow
  broadband" (7 Jul 2026: wired test, window, keep the router on, master socket
  and microfilters, idle devices, 8-10pm). OCCTA facts checked live today:
  /routers (Wi-Fi 6 router during the order, own compatible router £0),
  /legal/network-management (speed estimate and minimum guaranteed speed where
  available; remedies when speed is significantly, continuously or regularly
  below the contract), /help/report-a-fault, /broadband speed bands. OCCTA is
  not described as following Ofcom's code. Links to /order, /broadband,
  /routers, the mesh guide, /help/slow-wifi-fix, /help/intermittent-dropouts,
  /help/report-a-fault and the network policy. Sitemap lastmod bumped.

### Rampify data credits

200 of 200 left (none used this week). No crawl_site today; the next one is
due Monday 21 Dec.

### Backlog (next runs)

- From about 26 Dec, compare CTR with the baselines: 12 Dec
  (/guides/no-contract-broadband-uk 11 / 8,841; /learn/what-is-fttp 2 /
  1,645), 16 Dec (/guides/broadband-for-students 2 / 6,084), 17 Dec
  (/guides/broadband-for-gaming 1 / 2,559; /business 0 / 7,582;
  /business/broadband 0 / 4,926), 18 Dec (/learn/help-parents-landline-switch
  2 / 606, pos 10.8) and today (/guides/why-your-wifi-is-slow 0 / 750, pos
  16.0).
- After any future price change, check that the SEO Snapshots run after the
  change rendered the new prices on /broadband/flex and
  /broadband/contract-saver (their tables come from the live catalogue at
  render time). Run the workflow again (workflow_dispatch) if not.
- /learn/slow-broadband-fixes has unsourced claims ("Fixes about a third of
  speed complaints"; "Full-fibre FTTP doesn't suffer from this because it isn't
  a shared street cabinet"). Candidate factual tidy; it can link to today's
  guide.
- Essential and Superfast plan cards say "Up to 80Mbps download" / "Up to
  330Mbps download" without "where available" (on /broadband, city pages,
  /broadband/contract-saver, home page). Find the component; if it lives in
  the pricing engine files (retailCards.ts) it needs approval.
- Content glitches from today's rotation: /esim H1 "eSIM plans no card, no
  post"; /broadband "CREATE YOURPERFECT BUNDLE" and a stray "Mbps" line; counter
  labels run into text on /guides, /learn and /learn/broadband-speed-guide
  ("0117 guides"); breadcrumb "| OCCTA" on /broadband-for-working-from-home;
  "Supplier economics checked before contract" on business pages; duplicate
  form options ("Business SIMs", "Home broadband", "Digital home phone").
- /learn/direct-debit-explained says Direct Debit is cheaper because providers
  pass card costs on; /learn/paying-broadband-bill says not to assume a
  Direct Debit discount. Align.
- /broadband title 61 characters.
- /learn/how-to-switch-broadband rising (1,339 impressions, pos 39.8): part of
  the consolidation plan (#176), no new page.
- PRs #175 (now stale, see above) and #176 still waiting for Saurabh.
- /broadband-no-credit-check title: still needs Saurabh to say what checks
  OCCTA runs.
- "broadband no set up fee" / "no setup fee" (pos 27-30): check
  /broadband-no-upfront-cost content and internal links first.
- /guides/what-broadband-speed-do-i-need: still thin; check overlap with
  /learn/broadband-speed-guide first.
- 27 descriptions still end in "…" (care, legal, /billing-explained,
  /broadband/contract-saver, /business/bundles, /fibre-broadband,
  /sim-only-plans, /refer-a-friend, /small-business-telecom,
  /vulnerable-customers, /cheap-broadband-near-me, /blog and guide pages).
- Still from earlier runs: /ee-sim-only-deals H1; /landline "OCCTA Router"
  heading; /learn/leaving-bt "you never speak to BT retention"; Digital Voice
  power caveat on /about, /full-fibre-broadband, /switch-broadband-provider and
  /pricing; /blog/monthly-rolling-vs-long-contracts link (kb_articles, use
  occta-db-change-check); CollectionPage for /help and /blog, Service for
  /business/industries/*; duplicate JSON-LD on authority /learn articles;
  router-lights guide not indexed; trailing-slash duplicates.
