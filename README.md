# Rustduck Official Website & Legal Pages (`rustduck.eclosion.ai`)

Static GitHub Pages repository for **Rustduck** (`https://rustduck.eclosion.ai`), hosting the official product homepage, Privacy Policy, and Terms of Service required for **Google Cloud OAuth Branding & Verification**.

## Structure

- `index.html` — Official Rustduck Branding Homepage (EN default + 简体中文 switcher)
- `privacy.html` — Privacy Policy including Google Drive scope (`https://www.googleapis.com/auth/drive`) disclosures & mandatory Google API Services User Data Policy (*Limited Use*) statement
- `terms.html` — Terms of Service / End-User Agreement
- `styles.css` & `site.js` — Studio dark theme & zero-dependency language switcher
- `CNAME` — Custom domain binding (`rustduck.eclosion.ai`)
- `.nojekyll` — Disables Jekyll preprocessing on GitHub Pages
- `assets/icons/oauth_logo_120.png` — Pre-sized `120×120` PNG ready to upload directly to Google Cloud OAuth Branding Page

## Deployment Checklist

### 1. Push to GitHub & Enable Pages
Create a public GitHub repository (`CyberTianzun/RustduckSite`) and push `main`:

```bash
git remote add origin git@github.com:CyberTianzun/RustduckSite.git
git push -u origin main
```

In GitHub repository **Settings → Pages**:
- **Source**: `Deploy from a branch`
- **Branch**: `main` / `/ (root)`
- **Custom domain**: `rustduck.eclosion.ai` (auto-populated from `CNAME`), then check **Enforce HTTPS** once TLS certificate provisioning completes.

### 2. DNS Configuration (`eclosion.ai`)
Add the following DNS record at your DNS provider for `eclosion.ai`:

| Type | Host / Name | Target / Value | Proxy Status (if Cloudflare) |
| :--- | :--- | :--- | :--- |
| `CNAME` | `rustduck` | `cybertianzun.github.io` | **DNS only** (grey cloud, so GitHub Pages can issue/renew Let's Encrypt HTTPS cert cleanly) |

### 3. Google Search Console Ownership Verification
1. Open [Google Search Console](https://search.google.com/search-console) using the **same Google Account** that owns your Google Cloud project.
2. Add property **`eclosion.ai`** (Domain property via DNS TXT record — covers `rustduck.eclosion.ai` automatically) **or** URL-prefix **`https://rustduck.eclosion.ai/`**.

### 4. Google Cloud Console → Google Auth Platform → Branding
Fill in the exact URLs below:
- **App name**: `Rustduck`
- **App logo**: Upload `assets/icons/oauth_logo_120.png` (`120×120` PNG, < 1 MB)
- **Application home page**: `https://rustduck.eclosion.ai/`
- **Application privacy policy link**: `https://rustduck.eclosion.ai/privacy.html`
- **Application terms of service link**: `https://rustduck.eclosion.ai/terms.html`
- **Authorized domains**: `eclosion.ai`
- **Developer contact information**: `hiro@eclosion.ai`
