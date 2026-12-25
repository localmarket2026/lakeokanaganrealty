# Lake Okanagan Homes (`www.lakeokanaganrealty.com`)

Independent Okanagan lakefront property information and waterfront guide covering **Lake Okanagan**, **Kalamalka Lake**, **Woods Lake**, **Mabel Lake**, and **Dee Lake** in British Columbia.

## Pages & Structure
- `index.html` — Home overview with five-lake directory, interactive lifestyle filters, waterfront homes & cabins gallery, and five-lake comparison matrix.
- `lake-okanagan.html` — Lake Okanagan waterfront homes, cottages, shoreline neighbourhoods, and ownership considerations.
- `kalamalka-lake.html` — Kalamalka Lake turquoise marl bays, Coldstream craftsman homes, Cosens Bay, and Rail Trail notes.
- `woods-lake.html` — Woods Lake (Wood Lake) Oyama lakehouses, family cabins, Pelmewash Parkway, and Oyama Canal access.
- `mabel-lake.html` — Mabel Lake sandy south shore homes, Kingfisher cedar retreats, Monashee views, and airpark info.
- `dee-lake.html` — Dee Lake high-elevation log cabins, off-grid retreats, trout-fishing lake chain, and seasonal access.
- `contact.html` — Interactive lake property inquiry form with URL lake pre-selection (`?lake=...`) and Okanagan waterfront FAQ.
- `404.html`, `robots.txt`, `sitemap.xml`, `_redirects`, `vercel.json` — Technical SEO, security/cache headers, and permanent `301` redirect rules for legacy realty URLs.

## Deploying to Vercel
1. Open [Vercel](https://vercel.com/new) and import `localmarket2026/lakeokanaganrealty`.
2. Leave **Framework Preset** as `Other`, **Root Directory** as `./`, and **Build Command** empty (`vercel.json` automatically configures redirects, caching, and headers).
3. Click **Deploy**, then attach your custom domain (`www.lakeokanaganrealty.com` and `lakeokanaganrealty.com`) under **Project Settings → Domains**.
