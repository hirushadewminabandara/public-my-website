# Publishing Guide for `hirushadewminabandara.live`

You have **two options** ready in this folder:

## Option 1: Publish on Google Sites (with Custom Pixel Widgets)
Google Sites uses a drag-and-drop builder, so you can't upload `index.html` directly. Instead:
1. Open [Google Sites](https://sites.google.com) and create a new site.
2. Create pages for: **Home / Portfolio**, **Projects**, **Ideas**, **Blogs**, and **Daily Life**.
3. To add the custom pixel-styled sections:
   - In Google Sites, click **Insert -> Embed -> Embed code**.
   - Paste the contents of `embed-hero-widget.html` on your Home page.
   - Paste the contents of `embed-projects-widget.html` on your Projects page.
4. **Connect your domain (`hirushadewminabandara.live`)**:
   - In Google Sites, click **Settings (gear icon) -> Custom domains -> Start setup**.
   - Enter `www.hirushadewminabandara.live` (or `hirushadewminabandara.live`).
   - Verify domain ownership in Google Search Console (usually by adding a `TXT` record in your domain registrar's DNS settings).
   - Add the `CNAME` record pointing `www` to `ghs.googlehosted.com`.

## Option 2: Host the Full Custom Website for Free (Recommended for Full Control)
If you want the complete custom-coded site (`index.html`, `css/style.css`, `js/main.js`) live on `hirushadewminabandara.live`:
- **GitHub Pages / Cloudflare Pages / Netlify**:
  1. Upload the `website/` folder (`index.html`, `css/`, `js/`) to a GitHub repository (or drag-and-drop the folder into Cloudflare Pages / Netlify).
  2. In your hosting dashboard, add `hirushadewminabandara.live` as a custom domain.
  3. Update your domain registrar's DNS records as instructed by the host.

## How to Edit Your Content
Open `js/main.js` and edit the `PROJECTS`, `IDEAS`, `BLOGS`, and `DAILY_LIFE` arrays at the top of the file.
