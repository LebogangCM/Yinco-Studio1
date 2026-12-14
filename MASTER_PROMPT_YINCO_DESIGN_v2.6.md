# MASTER PROMPT — YINCO DESIGN (YINCO GROUP) v2.6 — Complete Rebuild Prompt
**Copy-paste this to recreate exactly what we built + original spec, nothing left out.**

---

You are to build the complete **YINCO DESIGN (YINCO GROUP)** digital business ecosystem as a single premium, responsive, production-ready website. This prompt merges the original 2026-11-20 MASTER SPEC (85 sections, 8 phases) + the final built state (v2.6, 2578 lines, 26 routes, live on port 8000).

## 1. Brand & Truth Rules (NON-NEGOTIABLE)
- **Logo:** Use authentic uploaded `YINCO GROUP` transparent PNG at `assets/logo.png` (35KB) directly. NEVER redesign, recreate, recolor, distort, stretch, or replace. Preserve transparency. If missing, use placeholder.
- **Colors:** Black #050505 / #080808 / #0F0F0F, White, Gold #FFC300 / #FFD60A / #E6B000, Charcoal #1A1A1A/#242424, Neutral white/10 borders. Gold tastefully as gradient `linear-gradient(135deg,#FFC300 0%,#FFEA8A 50%,#FFC300 100%)` + `gold-bg` glow + `attention-pulse`.
- **Feel:** Premium / modern / minimal / creative / professional / elegant / confident / tech-advanced.
- **Contacts ONLY:** Email `yincostudio@zohomail.com`, WhatsApp/Phone `+27 73 155 2793` (link `https://wa.me/27731552793?text=...`), Location South Africa, Currency ZAR. Do NOT invent addresses, registration/VAT/banking numbers, social handles, history, awards, clients, testimonials, stats. State `Parent: YINCO GROUP` in footer.
- **No Fake Data:** Portfolio 6 cards must be labeled `EXAMPLE` with `assets/img-*.jpg` + note `Example — tap to replace with your work in Admin → Portfolio`. All demo data in CRM must be labeled `(DEMO)`. Blog/admin only show verified content.

## 2. File Structure & Stack
- Single entry: `/home/user/yinco-design/index.html` (2578 lines, ~215KB, v2.6), Tailwind CDN `cdn.tailwindcss.com` with config `gold:#FFC300`, GSAP 3.12.5 + ScrollTrigger, Three.js r160 (0.160.0), jsPDF 2.5.1 + Chart.js + Lucide + Google Fonts Inter/Space Grotesk/Playfair/Manrope, served `python3 -m http.server 8000 --directory /home/user/yinco-design` on `0.0.0.0:8000` (200 OK).
- Assets: `assets/logo.png` + 8 premium JPGs 1.4M (`img-business-website.jpg` 124K for Starter/service, `img-ecommerce.jpg` 170K for Growth, `img-branding.jpg` 221K for logo/branding, `img-social.jpg` 167K for social, `img-video.jpg` 196K, `img-graphic.jpg` 193K, `img-ads.jpg` 159K for ad packages, `img-custom.jpg` 124K for Premium/Digital Solutions) — all `h-36/h-40 bg-cover` with gradient overlay + gold icon pill.
- Extras: `robots.txt` (Allow /, Disallow /admin, Sitemap https://yincodesign.co.za/sitemap.xml), `sitemap.xml` (8 URLs), `SECURITY.md`, `PERFORMANCE.md`, `README.md` (demo logins), `backups/backup-2026-11-20.json` + `backups/README.md`, `version.txt`.
- Responsive: `max-w-[1440px] mx-auto px-6 lg:px-8`, breakpoints `md:`/`lg:`/`hidden lg:flex`/`lg:hidden`, hamburger `☰` → `mobileMenu`, `meta viewport`, `overflow-x:hidden`, touch 44px targets, WhatsApp float `z-40` bottom-left, AI bot bottom-right.

## 3. 26 Routes (`.route` + `.route.active`)
Home (hero + cinematic + servicesGrid 6 + packagesPreview 3 + portfolioPreview 6 + FAQ), About, Services (servicesFull 14 + serviceFilters), Packages (packagesFull 3 + socialPackages 3 + adPackages 3 tiers R1.8k/3.2k/5.5k + adExtras 6), Portfolio (portfolioFull 6+), Contact, Quote (Build Your Quotation), Client Portal, Admin (Command Centre), Blog, Booking, Tracking, Projects, Website Development (R2,500—R9,500+ hero with img-business-website), Graphic Design (R250), Logo Design (R750/R1.5k/R3k), Branding (From R3,000), Video Editing (From R350), Social Content (R2K—R6K/mo), Social Management (R2K—R6K), Digital Solutions (Custom), How We Work (4 steps), Addons (14 OPTIONS R6,500 example), Privacy (POPIA), Terms, Cookies. Navigation `navigate(route)` must `lucide.createIcons()` + `console.warn` + toast fallback + `window.scrollTo`. More dropdown includes Projects, Blog, Booking, Add-on Services (14), Track Order.

## 4. Home & Cinematic
- Attention banner: `FREE LOGO DESIGN WITH BUSINESS GROWTH PACKAGE — SAVE R1,500` + pulsing `GET A QUOTE`.
- Top bar md: mail/phone/map + `YINCO GROUP • Est. Premium Digital Ecosystem`.
- Hero `min-h-[92vh]` with `heroCanvas` Three.js (800 particles gold 0xFFC300 opacity 0.35, 3 tori, gold box, Ambient+Directional+Point lights, fog #050505) + 3 orbs + marquee + stats `+127%` pill + `counter`.
- Cinematic section: `cssPointsLayer z-0` + `cinematicCanvas z-0 62vh` + `sceneTriggers z-20` 7 scenes `min-h-[85vh] glass-strong gold-gradient headings + device cards`, progress `captionProgress`, fallback `cinematicFallback` when WebGL/Three blocked, CSS points fallback 50 dots `generateCSSPoints()`. All guarded `try/catch` so failure never breaks render.
- Footer: double `max-w` fixed (closing div), 4-col grid, contact truth, footer links `privacy/terms/cookies`, WhatsApp float `id=whatsappFloat`, AI widget `aiWidget` (toggle `aiToggle` → `aiPanel` 360px), toasts `id=toasts`.

## 5. Services & Commerce Data
- **SERVICES (14):** Website Development 3 (Business R2,500 5 pages 14d, E-commerce R5,500 10 pages 21d, Custom R9,500 15+ pages 30d), Logo & Branding 3 (Basic R750 2 concepts 5d, Pro R1,500 4 concepts 7d, Full Identity From R3,000 14d), Graphic Design 2 (Poster R250, Flyer R250 2d), Video Editing 1 (Promo From R350 3d), Social Media 3 (Starter R2,000/mo 8 posts, Growth R3,500/mo 12+4, Premium R6,000/mo 12+8), Digital Solutions 2 (Maintenance 0 custom, Automation R2,500 14d) — each `cat`, `benefits`, `deliverables`, `timeline`.
- **PACKAGES (3):** Starter Launch R2,500 (5 pages, 1 revision, 30d support), Business Growth R5,500 (10 pages, popular, 3 revisions, 60d), Premium Digital From R9,500 (15 pages, priority, 90d).
- **SOCIAL (3):** Starter R2,000, Growth R3,500, Premium R6,000 as above.
- **AD_PACKAGES (3):** AD Starter R1,800 (2 creatives, 1 platform), AD Growth R3,200 (5+2, 2 platforms, popular), AD Dominance R5,500 (10+4, 3 platforms).
- **AD_EXTRAS (6):** Single Creative R250, Video Ad From R350, Landing Page R1,200, Funnel R2,000, A/B Pack R600, Retargeting R800.
- **ADDONS (14):** Basic Logo R750, Professional Logo R1,500, Full Brand From R3,000, Social Setup R500, Posters R250, Flyers R250, Promo Video From R350, + Business Cards R400, Letterhead R300, Email Signature R200, Brand Guidelines R800, Product Upload 10 items R500, SEO R600 — rendered in `addonsGrid` 4-col + `quoteAddons` + `addonsPageGrid` dedicated `route-addons` with `addToQuote` + hover `border-gold/20`, nav More link.
- **Filters/Search:** `serviceFilters`, `quoteFilters`, `globalSearch` (SERVICES+PACKAGES+FAQS+BLOGS → `searchResults` hidden dropdown). `filterServices(cat)`.

## 6. Quotation & Revenue Engine
- Quote Builder `route-quote`: `quoteFilters` + `quoteServices` (14) + `quoteAddons` + cart `quoteCount`/`quoteItems`/`addToQuote`/`removeFromQuote` + client fields `qName/qBusiness/qEmail/qPhone/qDesc` + `qSubtotal/qDiscount/qTax/qTotal/qDeposit` + `saveDraft()` + `submitQuotation()` → creates order+invoice+project, `generateInvoice()` jsPDF + `generateConfirmation()` letter, `generateAgreement()` jsPDF, WhatsApp prefill `https://wa.me/27731552793?text=Hello...+quotation`, PDF links, `promoCode/promoVal/addPromo()/promoList` (3 promos), validity 14d, 50% deposit.

## 7. Portal / Tracking / Projects
- **Client Portal** `route-client-portal`: `clientLoginView` (any+yinco2024 demo) ↔ `clientDashboardView` `clientQuotations`/`clientProjects`/`clientInvoices`, `clientLogin()`/`showClient()`.
- **Tracking** `route-tracking`: `trackInput/trackLookup()/trackResult/trackRecent`.
- **Projects** `route-projects`: kanban `kanbanBoard` + tasks `addTask/moveTask` (todo/doing/done), time `timeLogs/timerBtn/timerDisplay/toggleTimer/logManualTime`, revisions `revisionList/revUsed/revLimit/addRevision/approveDeliverable`, approvals `approvalList`, files `fileLibrary/fileUpload/handleFileUpload/approvalList`, checklist `contentChecklist/toggleCollect/uploadContent/collected`, bookings `bookingList/bookAppointment`.
- **Other Routes:** Blog `blogGrid/blogTitle/blogCat/publishBlog`, Booking `bookingList`, Contact `contactForm`.

## 8. Admin Command Centre (130 divs)
- Login `admin@yincogroup.co.za/admin123`, sidebar `adminNav` (Leads, Quotations, Orders, Projects, Expenses, Invoices, Payments, Domains, Subscriptions, Promos, Reviews, Cashflow, Audit, Health), stats `adminStats` (Leads/Quotations/Orders/Revenue), `adminQuotations/adminOrders/adminLeads/adminProjects/expenseList/adminInvoices/auditLog/invoiceActions/paymentQueue/domainList/subList/reviewAdmin/cashFlowAlerts/cfIn/cfOutstanding/cfExpenses/cfNet/emailLog`, actions `submitProof/verifyPayment/addDomain/addSubscription/addReview/moderateReview/addPromo/generateAgreement/addExpense`, charts `financeChart` Chart.js doughnut, RBAC 6 roles (Super Admin, Manager, Sales, Designer, Developer, Client), health `System Health`, feature flags, maintenance mode, business settings pricing/legal, exports CSV, POPIA controls, notification centre, audit immutability, backup 30d restore, SEO per service page, conversion optimization.

## 9. Demo Vault & Storage
- `DB` localStorage wrapper `get/set` + `seedDemo()` guarded `demoVault` flag fills 4 quotations (YQ-2026-0001—0004)/3 orders/3 invoices/2 payments/4 leads/3 projects/4 tasks/3 timeLogs/4 expenses/2 bookings/2 reviews/2 domains/2 subscriptions/2 files/2 revisions/2 approvals/collected/promos 3/blogs 3. Demo logins: client any+yinco2024, admin admin@yincogroup.co.za/admin123. Keys: BLOGS, AD_PACKAGES, AD_EXTRAS, ADDONS 14, cart, quotations, orders, invoices, payments, domains, subscriptions, reviews, tasks, timeLogs, revisions, approvals, collected, files, bookings, promos.

## 10. Resilience & Performance
- All `getElementById` guarded `if(el)`, `render()` wrapped `safeRender` + outer `try/catch` + fallback `Content loading — hard refresh`, `setTimeout` retry 800ms + 2500ms, `lucide.createIcons()` in `try`, `initPremiumAnimations` GSAP parallax/reveal/counters/magnetic in `try/catch`, hero/cinematic IIFE `try/catch` + WebGL check `WebGLRenderingContext` + fallback, `navigate` `try/catch` + `closeMobile`, footer duplicate style/div fixed, `route-cookies` imbalance fixed, `cssPointsLayer` duplicate style fixed, `navigate` missing `)` fixed. Tailwind CDN remains (heavy ~3.2MB, 7 blocking scripts, 136 blurs, 2000 particles → ~5-6MB first load, noted in PERFORMANCE.md target 92+). No deletions — additive-only edits.

Build exactly this, verified `curl localhost:8000 200 OK 2578 lines`, no invented data, WhatsApp linked everywhere, mobile PC both compatible via `max-w` + hamburger.

