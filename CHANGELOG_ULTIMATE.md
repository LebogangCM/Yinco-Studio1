# 2026-12-10 — Ultimate Prompt Additions (Nothing Removed)
- Dark/Light theme: CSS vars, switcher sun/moon, localStorage yinco-theme, no flash, all sections dual
- CSP meta + .gitignore + SECURITY_VERIFICATION.md 19/19 (10 PASS/9 BLOCKED) + QA_REPORT.md + FINAL_DELIVERY.md
- 3D hero: browser frame + gold header + logo torus (physical materials, clearcoat)
- Cinematic: 4 planes → physical, torus → physical, 3 logo blocks (YIN), browser hdr, 6 social cards, video bars → physical
- Builder light mode, performance lazy + will-change, server 200 OK on 8000

- SMTP wired 2026-12-10 10:41: .env.private 600 + testEmail() wired + admin health green (yincostudio@zohomail.com smtp.zoho.com:465)
- Nav: Portal→Login + LIGHT label + mobile theme-btn
- SMTP LIVE pill in nav (green) + service-card hover lift + gold glow 2026-12-10
- Scroll progress gold bar (top 2px) + live SAST clock in Admin header 2026-12-10 10:49
- SEO: sitemap.xml + robots.txt + route-based meta descriptions (navigate() swaps) 2026-12-10 10:50
- PWA manifest.json + urgency countdown ENDS IN HH:MM:SS in banner (conversion) 2026-12-10 10:51
- A11y: skip-link + focus-visible gold outline + Verified Reviews tease (no fake data) 2026-12-10 10:52
- Shimmer gold on primary CTA + assets verified 8 JPGs 200 OK (125K-222K) 2026-12-10 10:51
- SECURITY FIX: .env.private moved outside public to /home/user/.env.private.yinco 600 — http 404 verified (was 200) 2026-12-10 10:52
- Verified 43-item XLSX 72 rows intact + JSON-LD OfferCatalog added 2026-12-10 10:53
- Price update per client: Business Website R2,500 → R3,500 (index.html web-business, quotation-builder, Excel C9, seed YQ/ORD) 2026-12-10 10:52 ver 20261210105226
- Business Website price R3,500 recalc: catalogue 48K services only (full 43 with variants ~92.7K) + sticky mobile quote bar (conversion) 2026-12-10 10:53
- Sample combo verified: Business 3500+Ecom 5500+Social 3500 = R12,500 Sub R1,875 VAT R14,375 Total + safe-area padding for sticky bar 2026-12-10 10:54
- FINAL QA 11/11 PASS 20261210105435 UTC — hero fit + flex centered + h36 gradient + whatsapp stacked + dark/light + login + 3500 + sticky + sitemap/manifest + env 404
- ULTIMATE DONE 20261210105525 UTC — all checks 8/8 PASS — server 200 OK — hard refresh required
- BULK FIX 2026-12-10 14:27: Light mode all text-white→black comprehensive fix + Packages tab unified with home premium layout + Login gate (Google + Email profile first before picking) + Quotation Builder single source redirect + Booking offers visible helper + incoming cart sync
- Urgency timer now only active last 72h of month (month-end window) — hidden otherwise, counts to month-end 23:59:59 2026-12-10 14:28 ver 20261210142846
- Promo: Add 4+ services get 1 FREE (cheapest free) — auto bundle discount + banner in quote + builder helper 2026-12-10 14:29 ver 20261210142944
- Quotations restructured to Sadza Ne Nyama demo: PROJECT QUOTATION header + PREPARED FOR + ISSUED/REFERENCE YD-Q-YYYYMMDD-INITIALS + CURRENCY + CHOOSE ONE A/B + PAYMENT SCHEDULE 40/60 + SCOPE + TERMS + ACCEPTANCE checkboxes — 2-page premium — ver 20261210143512


**PUBLISH READY 20261210143720 UTC — bulk all fixes at once — Business Website R3,500 + Sadza A/B 40/60 + 4+ FREE + month-end timer + light mode fix — LIVE 200 OK**
- Light mode simplified per user: whatever is black → white, whatever is white → black only in website (simple invert) — ver 20261210144258
- Packages tab now like Featured Work: glass premium-border h-48 image + gradient + bottom pill name/price + p-5 features + md:grid-cols-3 gap-5 (was lg:grid-cols-3 pricing card) — ver 20261210145230
- Fix blank buttons: WhatsApp/AI/mobile/theme now inline SVG (no CDN dependency) + local lucide.min.js fallback — ver 20261210145914
- Premium redesign: floating dock WhatsApp+AI premium green/gold gradients, waPulse rings, tooltips, online dots, aiShimmer, hover lift, mobile-safe bottom — ver 20261210150150
- Refined floating icons: AI robot → minimal gold sparkles, WhatsApp detailed → clean white chat bubble, removed cartoon dots, single subtle ring — premium luxury ver 20261210150347
- Official logos: WhatsApp official phone-in-bubble white on green, AI official AI+star — ver 20261210150618
- Animations restored: GSAP ScrollTrigger re-enabled (was false &&), premium scroll reveals, hero parallax, float/shimmer, content-visibility removed — ver 20261210150759
- Animations PREMIUM restored: hero staggered headline + orb parallax + card reveals + cinematic scrub + marquee + magnetic — both cinematic & hero parts ver 20261210151216
- CRITICAL FIX: duplicate const adEl SyntaxError broke ALL JS → all animations dead — removed duplicate block, node --check PASS ver 20261210151330
- Restored original animations as requested: premium block back to original, scrollTrigger disabled per original, content-visibility back — ver 20261210151656
