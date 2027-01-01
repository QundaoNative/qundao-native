# Search operations

Production serves `https://qundao.world`. The repository is a Vite multi-page site. The default language in the static HTML is `zh-HK`. Language buttons change the existing page in the browser. Separate indexable language URLs require publishing the localized pages at stable URLs and linking them reciprocally. [Google multilingual site guidance](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)

## Baseline and release checks

The production baseline at `09d0371` served the homepage and four sections as HTML with canonicals, titles, descriptions and social metadata. Four legacy routes already returned `308`, and unknown routes returned `404`. Canonical section URLs and their trailing-slash variants both returned `200`. The homepage dock depended on JavaScript, five existing Journal articles opened via `?article=`, `/sitemap.xml` returned `404`, and the edge served a comment-only `/robots.txt`. [Production deploy run](https://github.com/QundaoNative/qundao-native/actions/runs/52716170345)

The build now serves ten canonical pages, including the five existing Journal articles as complete HTML. The homepage dock and Journal link to them through ordinary anchors. Journal clicks still open the reader, old query links still work, and the new URLs support direct entry and opening in a new tab. The sitemap lists the ten HTTPS canonicals and is linked from the origin robots file. Vercel applies permanent trailing-slash redirects. The homepage identifies the same public organization and site by stable schema.org IDs, and articles reference that publisher and expose their visible titles, bylines, images and dates. [Google crawlable links](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) · [Canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) · [Sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) · [Site names](https://developers.google.com/search/docs/appearance/site-names) · [Article markup](https://developers.google.com/search/docs/appearance/structured-data/article) · [Vercel routing](https://vercel.com/docs/project-configuration/vercel-json#trailingslash)

```bash
npm ci --ignore-scripts
npm run build
python3 scripts/check-search.py
bash scripts/search-generated.sh check
```

Search quality CI runs those checks for pull requests and pushes to `main`. The normal Vercel PR deployment checks the preview's HTTP behavior and `X-Robots-Tag`. For protected previews, it verifies that Vercel Authentication gates both the homepage and robots file, either by denying unauthenticated access or redirecting to its login. The separate build check validates the full output. [Vercel preview indexing and protection](https://vercel.com/docs/deployments/environments) · [Vercel Authentication](https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication)

The `Search quality` workflow runs a read-only production audit daily at 03:26 UTC. It checks canonical HTML, links, JSON-LD, images, redirects, true 404s, robots and XML sitemap. The live audit compares the served sitemap against the checked-out default branch. During a deployment rollout, rerun the check after production serves the new version.

```bash
python3 scripts/check-search.py --live
```

A separate scheduled job rebuilds and validates the site with read-only repository permissions. When the four tracked generated section pages or sitemap drift, it uploads a patch named for the run commit and flags the run for review. The job accepts changes only to those five files. Review the patch against that commit, confirm it still applies to a current checkout with `git apply --check`, then use the normal maintainer PR process. A clean run publishes no patch. [GitHub workflow artifacts](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts)

Activity cards expose their published date and location in HTML. Vol.02–05 link to their matching Journal recaps, which link back to the corresponding photographs. The Gallery, Journal and individual articles link directly to the existing WeChat contact section. The Gallery QR on the Connect page points to the existing activity archive.

## Crawler policy and visibility

The origin `robots.txt` publishes sitemap discovery. The production audit reads the robots response actually served at the public host and reports declared restrictions separately for search, user retrieval and model training controls. Cloudflare can prepend its managed policy to the origin file. Review the deployed response to distinguish origin output, edge policy and enforcement. [Cloudflare managed robots](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/) · [Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309.html) · [OpenAI crawler controls](https://developers.openai.com/api/docs/bots) · [Anthropic crawler controls](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) · [Perplexity crawler controls](https://docs.perplexity.ai/guides/bots)

Coverage of crawlability and markup can be measured from this repository. Indexing, impressions and citations require first-party reporting after rollout. Domain verification and sitemap submission in Google Search Console and Bing Webmaster Tools are owner-controlled steps. Bing's AI Performance reports citations from supported surfaces. Google's generative Search uses the ordinary search eligibility and preview controls. `llms.txt` remains a proposal and is outside the current release. [Google generative Search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Bing Webmaster Tools](https://blogs.bing.com/webmaster/2025/6/Start-Using-Bing-Webmaster-Tools-to-Improve-Your-Site-Visibility/) · [Bing AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) · [`llms.txt` proposal](https://llmstxt.org/)

Google Search Central and Bing's own documentation supplied the search guidance. The pinned `marketingskills` documents served as secondary review checklists for crawlability, page markup and crawler roles. Their third-party tools, install commands, scoring and predicted ranking effects were excluded from the implementation. [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) · [marketingskills SEO audit](https://github.com/coreyhaines31/marketingskills/blob/47035bbd89c1b472dc54c011189d234d68e9c234/skills/seo-audit/SKILL.md) · [marketingskills AI search](https://github.com/coreyhaines31/marketingskills/blob/47035bbd89c1b472dc54c011189d234d68e9c234/skills/ai-seo/SKILL.md)
