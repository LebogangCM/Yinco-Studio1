# YINCO DESIGN — Step-by-Step Install Guide
> For `yinco-design-FULL-WEBSITE.zip` (1.9 MB) • v2.6 • 2026-12-11
> Admin: **lebogangmcb@yincogroup.co.za / Admin@30210712** • Emails to **lebogangmcb@yincogroup.co.za + yincostudio@zohomail.com**

This guide works on Windows, Mac, and any hosting. Pick **one** option below.

---

## 0) What you already have
Inside the ZIP:
```
yinco-design/
├── index.html                 ← main website (fixed dropdowns ✅)
├── quotation-builder.html     ← 43-item builder
├── server.js                  ← backend (sends real emails via Zoho)
├── package.json               ← Node dependencies
├── .env.example               ← template for secrets (rename to .env)
├── .github/workflows/deploy.yml ← auto-deploy to GitHub Pages
├── assets/ (logo + 8 images)
├── quotations/ (43 PDFs + master packs)
├── sitemap.xml, robots.txt, manifest.json
├── WIRING.md, GITHUB_PUSH_GUIDE.md
```
**Not in ZIP (for security):** your private passwords. You’ll add them in Step 1.

---

## OPTION A — Test locally in 2 minutes (Windows / Mac)
Best to verify everything before going live.

### A1. Install Node.js
1. Go to https://nodejs.org → Download **LTS** (the green button)
2. Install with defaults → Restart computer

### A2. Unzip & open folder
1. Right-click `yinco-design-FULL-WEBSITE.zip` → **Extract All** → open `yinco-design` folder
2. Hold **Shift + Right-click** inside folder → **Open in Terminal** (or Open PowerShell)

### A3. Add your secrets (.env)
1. In folder, copy file `.env.example` → paste → rename to `.env`
2. Open `.env` with Notepad and set:
```
ZOHO_SMTP_HOST=smtp.zoho.com
ZOHO_SMTP_PORT=465
ZOHO_SMTP_USER=yincostudio@zohomail.com
ZOHO_SMTP_PASS=078@Clive
ADMIN_EMAIL=lebogangmcb@yincogroup.co.za
PORT=3000
```
3. Save.

### A4. Install & run
In terminal, run:
```bash
npm install
node server.js
```
You should see:
```
[YINCO] backend running on http://0.0.0.0:3000
[MAIL] SMTP ready
```
In same terminal, open second tab and run:
```bash
npx serve . -l 8000
# or if you have Python:
python -m http.server 8000
```
### A5. Test
- Frontend: http://localhost:8000
- Backend health: http://localhost:3000/api/health → should show `{"ok":true,"smtp":true,"admin":"lebogangmcb@yincogroup.co.za"}`
- Test dropdowns: Go to **More → Book a Consultation** → tap **Service** and **WhatsApp Call** — both now show full lists with gold headers.
- Test email: Go to **Contact** → submit enquiry → check **lebogangmcb@yincogroup.co.za** inbox (and CC yincostudio@zohomail.com)

✅ If all works, go to Option B or C to go live.

---

## OPTION B — GitHub Pages (frontend only, FREE, 2 mins, no server needed)
Best if you just want the site live fast. Emails will still try via mailto fallback.

### B1. Create GitHub repo
1. Go to https://github.com/new
2. Name: `yinco-design` → **Public** → **Create repository** (leave empty)
3. On your computer, in the `yinco-design` folder, Shift+Right-click → Open in Terminal:
```bash
git init
git add .
git commit -m "YINCO DESIGN v2.6 - fixed booking dropdowns"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/yinco-design.git
git push -u origin main
```
Replace `YOUR_USERNAME` with your GitHub username.

### B2. Enable live site
1. On GitHub, go to repo → **Settings → Pages**
2. Under **Build and deployment** → Source: **GitHub Actions**
3. Push again (or wait 1 min) → Your site is live at:
```
https://YOUR_USERNAME.github.io/yinco-design/
```

### B3. Point your domain yincodesign.co.za (optional)
In your domain registrar (Afrihost / GoDaddy / etc.):
- Add CNAME: `www` → `YOUR_USERNAME.github.io`
- Add 4 A records for `yincodesign.co.za`:
  ```
  185.199.108.153
  185.199.109.153
  185.199.110.153
  185.199.111.153
  ```
- In GitHub Pages → Custom domain: `yincodesign.co.za` → Save → Wait for SSL.

---

## OPTION C — FULL LIVE with real emails + quotations (RECOMMENDED)
This is how you get **every quotation + order emailed to you + WhatsApp** as you requested.

### C1. Choose a Node host (free)
Pick one:
- **Render.com** (easiest, free): https://render.com
- **Railway.app**: https://railway.app
- **Vercel / Netlify Functions** (advanced)

### C2. Push to GitHub (same as B1)
Do B1 steps above first. Render reads from GitHub.

### C3. Create Web Service on Render
1. Go to Render Dashboard → **New → Web Service**
2. Connect your GitHub repo `yinco-design`
3. Settings:
   - **Name:** `yinco-backend`
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
   - **Port:** 3000
4. Under **Environment → Add Environment Variable**, add:
```
ZOHO_SMTP_HOST=smtp.zoho.com
ZOHO_SMTP_PORT=465
ZOHO_SMTP_USER=yincostudio@zohomail.com
ZOHO_SMTP_PASS=078@Clive
ADMIN_EMAIL=lebogangmcb@yincogroup.co.za
PORT=3000
```
5. Click **Create Web Service** → Wait 2-3 mins → copy your URL, e.g.:
```
https://yinco-design.onrender.com
```

### C4. Test backend live
Visit:
```
https://YOUR-RENDER-URL.onrender.com/api/health
```
Should show: `{"ok":true,"smtp":true,"admin":"lebogangmcb@yincogroup.co.za"}`

### C5. Link frontend to backend
In `index.html` you already have auto-switch `YINCO_API` → if frontend is at `YOUR_USERNAME.github.io` and backend at `render.com`, they auto-talk. No code change needed. Just ensure both are live.

For custom domain, update in Render: **Settings → Custom Domains** → add `api.yincodesign.co.za`.

### C6. Verify the full flow
1. Place test quotation: **Build Your Quotation** → Add 4 services → Generate PDF → should email you **2 emails** (quotation + ORD-PENDING order) to lebogangmcb@yincogroup.co.za + CC yincostudio@zohomail.com + open WhatsApp draft to +27 73 155 2793
2. Submit contact form → check inbox
3. Book consultation → check inbox + WhatsApp
4. Admin login: `/admin` → `lebogangmcb@yincogroup.co.za` / `Admin@30210712`

---

## How to install on cPanel / Hostinger (shared hosting)
1. In Hostinger → **File Manager → public_html** → Upload `yinco-design-FULL-WEBSITE.zip` → **Extract**
2. If host supports Node.js: Go to **Advanced → Node.js** → Create app → Upload → set Start file `server.js` → add env variables → **Run NPM Install** → Restart.
3. If no Node.js: Upload only `index.html`, `quotation-builder.html`, `assets/` for frontend-only. For emails, keep Render backend + point frontend to it.

---

## Troubleshooting
| Problem | Fix |
|---|---|
| **Can't see Website Development / WhatsApp Call options** | You had old cached file. Fixed in new ZIP. Do **Ctrl+Shift+R** hard refresh or re-upload ZIP. CSS now forces `select option {background:#141414;color:#fff}` |
| **Emails not arriving** | Check `/api/health` shows `smtp:true`. Check spam in Zoho. Ensure `.env` has correct `ZOHO_SMTP_PASS=078@Clive` |
| **`npm install` fails** | Update Node to v18+ (`node -v`). Delete `node_modules` and `package-lock.json` then `npm install` again |
| **Port 3000 already in use** | Change `PORT=3001` in `.env` and restart |
| **WhatsApp not opening** | You need logged-in WhatsApp on phone/PC. Draft opens to `https://wa.me/27731552793` |
| **GitHub Pages shows 404** | Ensure Pages source is **GitHub Actions** not `main` branch. Wait 90s and hard-refresh |

---

## Quick checklist after live
- [ ] Health check OK
- [ ] Dropdowns visible (Book a Consultation)
- [ ] Contact → email received
- [ ] Quotation → 2 emails + WhatsApp received
- [ ] Admin login works
- [ ] Domain points (yincodesign.co.za)

Need help? Send health URL + screenshot and I'll debug.

