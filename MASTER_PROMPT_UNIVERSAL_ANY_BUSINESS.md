# MASTER PROMPT — Universal Business Website + Quotation Builder
### (Clone of YINCO DESIGN v2.6 — works for ANY business — replace brackets)

> **How to use:** Copy this entire prompt. Replace every `{{ ... }}` with your business details. Paste into any AI. It will build you the same premium site + builder we just made for YINCO — no code needed.

---

You are to build a complete premium business website + quotation builder ecosystem for:

**BUSINESS:** `{{BUSINESS_NAME}}` (Parent: `{{PARENT_GROUP_IF_ANY}}`)
**LOGO:** `{{LOGO_PATH}}` — e.g. `assets/logo.png` (transparent PNG). NEVER redesign/recolor/distort/stretch/replace. Preserve transparency. Use placeholder if missing.
**CONTACTS:** Email `{{CONTACT_EMAIL}}` | Phone/WhatsApp `{{PHONE_E164}}` e.g. `+27731552793` (link `https://wa.me/{{PHONE_NUMBER_NO_PLUS}}?text=...`) | Location `{{COUNTRY_CITY}}` | Currency `{{CURRENCY}}` e.g. `ZAR`/`USD`/`EUR`
**COLORS:** `{{PRIMARY_BG}}` e.g. `#050505`, `{{CHARCOAL}}` e.g. `#0F0F0F`, `{{GOLD}}` e.g. `#FFC300` (+ light/dark), use gold as gradient `linear-gradient(135deg,{{GOLD}} 0%,#FFEA8A 50%,{{GOLD}} 100%)` + `gold-glow` + `attention-pulse`
**FEEL:** premium / modern / minimal / creative / professional / elegant / confident / tech-advanced — black/gold/white/charcoal aesthetic

### RULES (NON-NEGOTIABLE — copied from YINCO build)
1. **No fake data:** Never invent addresses, registration/VAT/banking, socials, history, awards, clients, testimonials, stats. Portfolio = 6 `EXAMPLE` cards with `assets/img-*.jpg` + note `Example — tap to replace in Admin → Portfolio`. All demo data labeled `(DEMO)`.
2. **Truth:** Show only verified services/prices you provide. Footer states `Parent: {{PARENT_GROUP}} | Currency: {{CURRENCY}} | No invented data`.
3. **Additive-only:** Never delete when adding. Keep all previous content.
4. **Responsive:** Works on PC 💻 + Phone 📱 — no separate builds. `max-w-[1440px] mx-auto px-6 lg:px-8`, `md:`/`lg:`/`hidden lg:flex`/`lg:hidden`, hamburger `☰` → `mobileMenu`, `viewport` meta, WhatsApp float bottom-left `z-40`, AI bot bottom-right, 44px tap targets.

### WHAT TO BUILD — 2 PRODUCTS (BOTH)

#### A) MAIN BUSINESS WEBSITE (single-file example: `index.html` ~2,578 lines)
**Stack:** `index.html` (Tailwind CDN + config `gold:{{GOLD}}`, GSAP 3.12.5 + ScrollTrigger, Three.js r160, jsPDF 2.5.1, Chart.js, Lucide, Google Fonts Inter/Space Grotesk/Playfair/Manrope) served on `0.0.0.0:8000`. Local fallback `assets/jspdf.umd.min.js` + `lucide.min.js`. Images `assets/img-*.jpg` (8 premium, 1.4M total) + `logo.png`.

**26 Routes (`.route` + `.route.active` + `navigate(route)` → `lucide.createIcons()` + `toast` fallback):**
Home (hero `min-h-[92vh]` `heroCanvas` Three.js 800 particles gold + 3 tori + box + cinematic `sceneTriggers z-20` 7 × `85vh` `glass-strong` + `cssPointsLayer` fallback), About, Services (`servicesFull` 14 items + `serviceFilters`), Packages (`packagesFull` 3 + `socialPackages` 3 + `adPackages` 3 + `adExtras` 6), Portfolio (`portfolioFull` 6 EXAMPLE), Contact, Quote (`quote` builder), Client Portal, Admin, Blog, Booking, Tracking, Projects, Website Development, Graphic Design, Logo Design, Branding, Video Editing, Social Content, Social Management, Digital Solutions, How We Work, Add-ons (14), Privacy, Terms, Cookies.

**NAV:** Top banner `FREE {{OFFER}} — SAVE {{AMOUNT}}` + Top bar (mail/phone/map) + Sticky nav (Logo + Home + Services ▼ + Packages + Portfolio + About + Contact + More ▼ [Projects/Blog/Booking/Add-ons/Tracking/**Quotation Builder NEW**] + Search + Portal + GET A QUOTE) + Mobile hamburger. All services have premium hero `h-80 rounded-[24px] bg-cover border-gold/20` + CTA → `navigate('quote')`.

**COMMERCE DATA (replace with yours — keep structure):**
- **SERVICES (14):** `{{YOUR_14_SERVICES}}` — each `{id, cat, name, price, desc, benefits:[], deliverables:[], timeline}`. Example cats: Website Development / Logo & Branding / Graphic Design / Video Editing / Social Media / Digital Solutions. YINCO prices: R750–R9,500 as reference.
- **PACKAGES (3):** Starter / Growth (Most Popular) / Premium — e.g. R2,500 / R5,500 / From R9,500 — features array, popular flag, cta.
- **SOCIAL (3):** R2,000 / R3,500 / R6,000 /mo
- **AD_PACKAGES (3):** R1,800 / R3,200 / R5,500 /mo + **AD_EXTRAS (6):** R250–R2,000
- **ADDONS (14):** Your add-ons — each `name, price` — YINCO: Business Cards R400, Letterhead R300, Email Signature R200, Brand Guidelines R800, Product Upload R500, SEO R600, etc. Render in `addonsGrid` 4-col + `quoteAddons` + `addonsPageGrid` + More nav link.

**PORTAL/ECOM FLOW:** Quote Builder → `submitQuotation()` → Order+Invoice+Project → `generateInvoice()` jsPDF + `generateConfirmation()` letter + `generateAgreement()` → WhatsApp `wa.me/{{PHONE}}?text=Hello ... quotation` → Client Portal (login `any+{{CLIENT_PASS}}` e.g. `yinco2024`) → `clientQuotations/Projects/Invoices` → Tracking `trackInput/trackLookup()` → Projects Kanban `kanbanBoard` + Tasks `addTask/moveTask` + Time `toggleTimer/logManualTime` + Revisions `revisionList/revUsed/revLimit` + Approvals + Files `fileUpload/handleFileUpload` + Checklist `contentChecklist/toggleCollect`.

**ADMIN COMMAND CENTRE (130 divs):** Login `{{ADMIN_EMAIL}}/{{ADMIN_PASS}}` → sidebar `adminNav` (Leads, Quotations, Orders, Projects, Expenses, Invoices, Payments, Domains, Subscriptions, Promos, Reviews, Cashflow, Audit, Health) → stats `adminStats` + `adminQuotations/Orders/Leads/Projects/expenseList/adminInvoices/auditLog/invoiceActions/paymentQueue/domainList/subList/reviewAdmin/cashFlowAlerts/cfIn/cfOutstanding/cfExpenses/cfNet/emailLog` + actions `submitProof/verifyPayment/addDomain/addSubscription/addReview/moderateReview/addPromo/generateAgreement` + chart `financeChart` doughnut + RBAC 6 roles + feature flags + POPIA controls + backup 30d.

**OTHER FILES:** `robots.txt` (Allow /, Disallow /admin, Sitemap {{SITEMAP_URL}}), `sitemap.xml`, `SECURITY.md`, `PERFORMANCE.md`, `README.md` (demo logins), `backups/`, `version.txt`.

**RESILIENCE:** Every `getElementById` guarded `if(el)`, `render()` wrapped `safeRender` + `try/catch` + fallback `Content loading — hard refresh` + retry 800ms/2.5s, Three.js/GSAP/Canvas `try/catch` + `WebGLRenderingContext` check + fallback, footer div fixed, `navigate` + `lucide` guarded. Heavy by design (~5-6MB with Tailwind runtime + 2000 particles + 136 blurs — note in PERFORMANCE.md).

#### B) QUOTATION BUILDER WEBSITE (new — you asked for this)
**File:** `quotation-builder.html` (standalone, 27KB) + Also **integrated** into main site as `More → Quotation Builder NEW` + `BUILDER` button.

**Design:** Same premium black/gold/glass, 3-col grid `lg:grid-cols-[360px_1fr_360px]`:
- Left: Client form — **yellow editable fields** `cName/cBiz/cEmail/cPhone` + **Date blank checkbox** `dateBlank` (checked = `____ / ____ / ________ (blank - editable in PDF)` else auto-today) + `qNo/qValid/valid/vatOn` + Clear button
- Center: Filter `All/Website/Logo/Graphic/Video/Social/Packages/Add-ons` + `itemsGrid` — 43 items grouped by cat, each `glass rounded-2xl` checkbox `toggle(id)` + `accent-[#FFC300]` + price gold + tag pill
- Right: `selectedList` + `sumCount/sumSub/sumVat/sumTotal/sumDep` live + `heroCount/heroTotal` + Copy Link + WhatsApp `wa.me/{{PHONE}}`

**Logic:** `DATA[43]` = all items above + `selected:Set` + `localStorage qb_selected` + `save()/render()/renderSummary()` + `toggleDate()/selectAll/clearAll/selectExample()` (Growth+Cards+SEO=R6,500).

**PDF GENERATION (instant):**
```js
if(!sel.length) toast('Select 1+'); if(!window.jspdf) fallback to assets/jspdf.umd.min.js + warning banner
const {jsPDF}=window.jspdf; doc=new jsPDF('p','mm','a4');
Fill BLACK bg + GOLD top/bottom bars + header YINCO GROUP + client block + table header + sel.forEach (zebra fill, y>270 → new page) + sub=SUM(price) + vat=15% if vatOn + total + deposit/2
doc.save(`${qNo}.pdf`) with try→fallback datauristring + toast('Downloaded - check Downloads')
```
Date blank handled: `dateBlank.checked ? '____ / ____ / ________ (blank - editable)' : cDate.value`

**Also Provide (as we did):** Pre-generated `YINCO-MASTER-QUOTATION-ALL-43-ITEMS.pdf` (cover + 11 sections + summary R91,700 catalogue / R80,200 distinct + VAT + deposit) + `YINCO-MASTER-QUOTATION-BUILDER-ALL-43-ITEMS.xlsx` (F=SELECT 0/1 G=QTY H=`=E*F*G` auto totals/VAT) + 43 singles ZIP `YINCO-ALL-43-SINGLE-QUOTATIONS-EDITABLE.zip` — all yellow date-blank editable.

### BUILD STEPS (Phased, additive-only)
1. Scaffold `index.html` + `assets/logo.png` + `robots/sitemap/SECURITY/PERFORMANCE/README`
2. Add Home cinematic + Services/Packages/Portfolio with image headers
3. Build Quote Builder `route-quote` + PDF + WhatsApp `{{PHONE}}` + `{{EMAIL}}`
4. Add Portal/Tracking/Projects/Admin (seedDemo vault with labeled `(DEMO)` data — quotations/orders/invoices/payments/leads/projects/tasks/time/expenses/bookings/reviews/domains/subscriptions/files/revisions/approvals/promos/blogs)
5. Add remaining 11 service detail routes + Add-ons page + Resilience guards + Footer fix
6. Build standalone `quotation-builder.html` + integrate nav links + local jsPDF fallback + download error handling
7. Generate 1 master catalogue PDF + Excel builder + 43 singles + bundle ZIP
8. Test LIVE PREVIEW port 8000 `200 OK 2,578 lines` (not workspace iframe which blocks CDN → shows red warning + fallback)

### CUSTOMIZE FOR ANY BUSINESS — JUST REPLACE THESE
- `{{BUSINESS_NAME}}` → your name e.g. `LUXE CAKES`
- `{{CONTACT_EMAIL}}` → `hello@luxecakes.co.za`
- `{{PHONE}}` → `27721234567` (update all `wa.me/` links + PDF footers)
- `{{YOUR_14_SERVICES}}` + `{{PACKAGES}}` + `{{ADDONS}}` → your menu + prices + ZAR→`{{CURRENCY}}`
- `assets/img-*.jpg` → your 8 hero images (business, ecommerce, branding, social, video, graphic, ads, custom)
- Logo `assets/logo.png` → your transparent logo
- Offer banner + hero copy + footer Parent line

**Example:** Replace YINCO Gold `#FFC300` with your brand e.g. `#E63946` (red for bakery) + change 43 items to 12 cake items — prompt still works 1:1.

**Deliver exactly this. Verify `curl localhost:8000 200 OK` + `navigate()` works + builder PDF downloads in LIVE PREVIEW. No fake data. No deletions.**

