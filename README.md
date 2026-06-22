# Austin Prime IT Solutions — Static Website

Premium, static HTML/CSS/JS website. No PHP, no database, no backend. Ready to deploy on Cloudflare Pages, Netlify, Vercel, GitHub Pages or any static host.

## Structure
```
/
├── index.html
├── about.html
├── services.html
├── portfolio.html
├── contact.html
├── 404.html
├── robots.txt
├── sitemap.xml
└── assets/
    ├── css/style.css
    ├── js/main.js
    └── images/
```

## Local preview
Any static server works. Easiest:
```
python3 -m http.server 8080
```
Then open http://localhost/austin/index.html

## Deploy to Cloudflare Pages
1. Push this folder to a GitHub repository.
2. In Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Pick the repo, set:
   - Framework preset: **None**
   - Build command: *(leave empty)*
   - Build output directory: `/`
4. Save & Deploy. Your site goes live at `<project>.pages.dev`.
5. Connect a custom domain from the Pages project → Custom domains.

## Deploy to Netlify / Vercel / GitHub Pages
Drag-and-drop the folder, or connect the repo. No build step required.


Until that's done, the form will display a friendly message instead of submitting.

## SEO checklist (already included)
- Per-page `<title>`, meta description, canonical, Open Graph + Twitter Card tags
- Organization JSON-LD structured data
- robots.txt + sitemap.xml
- Semantic HTML, alt text, lazy-loaded images
- Mobile-first responsive design

## Customisation
- Brand colors live as CSS variables at the top of `assets/css/style.css` (`--c-blue-deep`, `--c-blue`, `--c-cyan`, etc.).
- Replace `assets/images/logo.png` with your real logo (PNG with transparent background recommended).
- Update phone, email, address, social links in the `<footer>` block (and on `contact.html`).
- Edit `sitemap.xml` and the `SITE_URL` in any structured-data block to your real domain.

## License
Delivered to Austin Prime IT Solutions Pvt. Ltd. All rights reserved.


## contact Form 
website : https://web3forms.com/

Key: 0687b45c-6fce-454a-964b-42e5fa2fa482