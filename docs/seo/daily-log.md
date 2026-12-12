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
