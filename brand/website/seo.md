# SEO & AI Discoverability (`/website/seo`)

## Current Setup
- **Canonical URL:** `https://hirushadewminabandara.live/`
- **Structured Data:** `Person` JSON-LD in `index.html` (`name`, `alternateName`, `sameAs`, `knowsAbout`, `makesOffer`).
- **Social Meta:** Open Graph (`og:type`, `og:title`, `og:description`, `og:url`, `og:image`) + Twitter Card (`summary_large_image`) pointing to `assets/og-preview.png`.
- **Crawlers:** `robots.txt` allows standard search engines + AI search bots (`OAI-SearchBot`, `GPTBot`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`).
- **AI Context:** `llms.txt` summarizes services, featured projects, and contact links.
- **Sitemap:** `sitemap.xml` lists the root URL.

## Next SEO Upgrade
- When you reach 5+ long-form blog posts or deep project case studies, promote each post from a JS modal to a standalone HTML page (e.g., `/blog/uav-evolver-v5.html`) and add those URLs to `sitemap.xml` so each article can rank independently on Google.
