# Consolidation plan: pages competing for the same searches

Prepared by the daily SEO job on 16 Dec 2026 for Saurabh's decision. **Nothing in
this plan is live.** Merging pages changes URLs, so every step below needs
approval first. Each retired URL gets a 301 redirect in `public/_redirects`
(Lovable hosting honours this file: `/business-sales` already shows in Search
Console as "Page with redirect").

Figures: Google Search Console via Rampify, 28 days to 13 Dec 2026.

## 1. "No contract broadband" (highest priority)

Five or more OCCTA pages appear for the same searches, so Google splits its
signals between them and none ranks well:

| Page | Impressions | Clicks | Avg position | Notes |
|---|---:|---:|---:|---|
| /guides/no-contract-broadband-uk | 9,228 | 10 | 23.3 | Best page: position 14 for "no contract broadband" (1,390 impressions) |
| /compare/no-contract-broadband | 5,798 | 7 | 33.9 | Position 53 for "no contract broadband", but 13–21 for "rolling monthly broadband" |
| /broadband | 7,593 (all queries) | 1 | 36.6 | Product page. 247 impressions for "no contract broadband" at position 23 |
| /no-contract-broadband-uk | 665 | 2 | 54.5 | Flex 30 product landing. Fell on 22 Nov |
| /blog/monthly-rolling-vs-long-contracts | 339 | 0 | 35.6 | Not in the sitemap |
| /blog/no-contract-broadband-what-it-means | 2 | 0 | 6.5 | Not in the sitemap |
| /rolling-vs-fixed-broadband-comparison | 3 | 0 | – | In the sitemap |
| /broadband/flex | 1 | 0 | – | "Crawled – currently not indexed" |

"No contract broadband" alone had 2,347 impressions across 5 pages and only 3 clicks.

**Proposal**
- Make **/guides/no-contract-broadband-uk** the one page for "no contract / rolling
  broadband" questions. Move the useful comparison table and FAQs from
  /compare/no-contract-broadband and the two blog posts into it.
- Keep **/no-contract-broadband-uk** as the Flex 30 product page, aimed at "Flex 30"
  and ordering rather than the informational searches. Its from-price fix is in
  PR #175.
- Keep **/broadband** as the main product page.
- 301 redirects:
  ```
  /compare/no-contract-broadband             /guides/no-contract-broadband-uk  301!
  /blog/no-contract-broadband-what-it-means  /guides/no-contract-broadband-uk  301!
  /blog/monthly-rolling-vs-long-contracts    /guides/no-contract-broadband-uk  301!
  /rolling-vs-fixed-broadband-comparison     /guides/no-contract-broadband-uk  301!
  /broadband/flex                            /no-contract-broadband-uk         301!
  ```
- Remove the redirected URLs from `public/sitemap.xml`. Update the internal links:
  `/broadband/flex` is linked from 7 source files,
  `/rolling-vs-fixed-broadband-comparison` from 3 and
  `/compare/no-contract-broadband` from 4. Update `TOPIC_LINKS` in
  `src/lib/seo/topicCanonicals.ts`.

**Alternative (smaller):** keep /compare/no-contract-broadband, but retitle it for
"rolling monthly broadband: compare providers" and drop "no contract broadband"
from its title and H1. Only the two blog posts, /broadband/flex and
/rolling-vs-fixed-broadband-comparison would be redirected.

## 2. SIM-only deals

| Page | Impressions | Clicks | Avg position |
|---|---:|---:|---:|
| /guides/cheap-sim-only-deals | 24,437 | 1 | 47.9 |
| /learn/best-sim-only-deals-uk | 7,640 | 1 | 29.4 |

Both appear for "sim only deals", "best sim only deals" and "cheap sim only deals".
The /learn page ranks higher, and the /guides page gets more impressions at
positions 40–60.

**Proposal:** merge into **/learn/best-sim-only-deals-uk**, then redirect
`/guides/cheap-sim-only-deals → /learn/best-sim-only-deals-uk 301!`.

**Decide first:**
- **SIM ordering:** /30-day-sim-only and /data-only-sim say SIM plans "aren't open for online ordering right now". Is SIM worth pushing in search until ordering opens?
- **SIM from-price:** three different from-prices appear: £12.00 (home page), "from £8/mo" (/learn/best-sim-only-deals-uk) and 7.99 in the /sim-plans price meta.

## 3. Business broadband (no redirects needed)

/business (7,513 impressions, 0 clicks, position 44) and /business/broadband (4,724, 0 clicks, 38) both appear for "business broadband". Impressions moved from /business to /business/broadband around 30 Nov–2 Dec. **Proposal:** title /business for "business telecoms" (its rising query) and /business/broadband for "business broadband". These are metadata-only changes, so the daily job can make them without approval. Listed here so the plan is complete.

## 4. City pages (for later)

At least 19 /broadband-<city> pages are "Crawled – currently not indexed" in Search Console. They share one template, which Google treats as near-duplicate. Options: keep only cities with real local differences and redirect the rest to /broadband, or strengthen each page with genuinely local information. This needs a decision on which cities matter commercially.

## How to approve

Reply on this PR with the sections you approve (for example "1 as proposed, 2 later"). The daily job will then make the change in its own PR: content merge, redirects, sitemap and internal links.
