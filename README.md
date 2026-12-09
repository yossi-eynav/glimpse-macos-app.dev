# glimpse-macos-app.dev

The one-page website for **Glimpse**, a macOS menu bar app that sets your wallpaper from photos you pick in Google Photos.

Plain static HTML and CSS. There's no build step.

```
public/            ← everything that gets deployed
  index.html       one-pager: hero, how it works, install
  privacy.html     Privacy Policy  → served at /privacy
  terms.html       Terms of Service → served at /terms
  styles.css
  assets/          logo + optimized screenshots
  _redirects       /privacy-policy, /terms-of-service aliases; /download → latest .dmg
  _headers         security + cache headers
  robots.txt       allows search engines and AI crawlers; points to the sitemap
  sitemap.xml      page list for search engines
  llms.txt         plain-text summary for AI agents (llmstxt.org)
images/            original screenshots (not deployed)
wrangler.jsonc     Cloudflare Workers static-assets config
```

## Preview locally

```sh
python3 -m http.server -d public 8000   # or: npx wrangler dev
```

## Deploy on Cloudflare

**Option A, Workers (recommended):** in the Cloudflare dashboard, go to **Workers & Pages → Create → Import a repository**
and pick this GitHub repo. Leave the build command empty and use `npx wrangler deploy` as the deploy command.
It reads `wrangler.jsonc`, which serves `./public`.

**Option B, Pages:** go to **Workers & Pages → Create → Pages → Connect to Git**, set the framework preset to *None*,
leave the build command empty, and set the build output directory to `public`.

Every push to `main` redeploys the site.

## Updating the legal text

The Privacy Policy and Terms are copied from `PRIVACY.md` and `TERMS.md` in the app repo. If you change those files,
update `public/privacy.html` and `public/terms.html` too, including the "Last updated" date.

## Credits

<a href="https://www.flaticon.com/free-icons/image-comics" title="Image Comics icons">Image Comics icons created by Design Circle - Flaticon</a>

## SEO

The site assumes it lives at `https://glimpse-macos-app.dev`. If the domain changes, update it in
`public/index.html` (canonical, Open Graph, JSON-LD), `public/privacy.html`, `public/terms.html`,
`public/sitemap.xml`, `public/robots.txt` and `public/llms.txt`.

After the first deploy, add the site in [Google Search Console](https://search.google.com/search-console)
and [Bing Webmaster Tools](https://www.bing.com/webmasters), and submit `/sitemap.xml`.
