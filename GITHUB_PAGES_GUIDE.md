# Deploying `hirushadewminabandara.live` on GitHub Pages

Your folder is pre-configured with `CNAME` (`hirushadewminabandara.live`) and `.nojekyll`.

## 1. Create a GitHub Repository & Push
1. Go to [github.com/new](https://github.com/new) and create a **public** repository (e.g. `hirushadewminabandara.live` or `portfolio`).
2. In your terminal inside `C:\Users\ACER\OneDrive\Desktop\website`, run:
   ```powershell
   git remote add origin https://github.com/hirushadewminabandara/REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

## 2. Enable GitHub Pages
1. In your GitHub repo, go to **Settings → Pages**.
2. Under **Build and deployment → Source**, select **Deploy from a branch**.
3. Choose **Branch: `main`**, folder **`/ (root)`**, and click **Save**.
4. Under **Custom domain**, enter `hirushadewminabandara.live` (if not already populated from `CNAME`) and check **Enforce HTTPS** once the certificate issues.

## 3. Update DNS Records on Name.com
Go to **Name.com → Manage DNS Records** for `hirushadewminabandara.live`:
- **Remove** the Google Sites `CNAME` (`www` -> `ghs.googlehosted.com`) if you added it earlier.
- Add **4 `A` records** for the apex domain (leave **Host** blank or `@`):
  - `185.199.108.153`
  - `185.199.109.153`
  - `185.199.110.153`
  - `185.199.111.153`
- Add **1 `CNAME` record** for `www`:
  - **Type**: `CNAME`
  - **Host**: `www`
  - **Answer**: `hirushadewminabandara.github.io`
  - **TTL**: `300`
