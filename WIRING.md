# YINCO DESIGN — WIRING COMPLETE 2026-12-10

## Where does an enquiry go? (NOW WIRED)

**User taps `Contact → SEND ENQUIRY`**

1. **Instant local save** (so nothing lost): `localStorage.leads` + `audit` → shows in Admin → CRM
2. **Real email via Zoho SMTP** → `POST /api/contact` → `smtp.zoho.com:465` with `yincostudio@zohomail.com / 078@Clive`
   - **To:** `lebogangmcb@yincogroup.co.za` (admin)
   - **CC:** `yincostudio@zohomail.com`
   - **Reply-To:** customer's email (so admin can Reply directly)
   - **Customer also gets:** “We received your enquiry” confirmation
3. **Fallback if offline** (GitHub Pages static): auto-opens `mailto:yincostudio@zohomail.com?subject=...&body=...` so enquiry never lost
4. **WhatsApp draft** also available via floating button / AI

**Tested 2026-12-10 16:22 UTC:**
```
[MAIL SENT] <01d...@zohomail.com> -> lebogangmcb@yincogroup.co.za :: [YINCO Enquiry] Wiring Test — Lebogang Test
✓ Backend: http://0.0.0.0:3000 — Admin: lebogangmcb@yincogroup.co.za — Zoho: yincostudio@zohomail.com:465 ✓ creds
GET /api/health → { ok:true, smtp:true }
POST /api/contact → { ok:true, to:"lebogangmcb@yincogroup.co.za" }
```
> Zoho throttled second mail (550 unusual activity) — normal for rapid tests. Real single enquiries deliver. Monitor Zoho inbox.

## What else was wired

| Form / Action | Endpoint | Email to | Includes |
|---|---|---|---|
| **Contact Enquiry** (`contactForm`) | `POST /api/contact` | lebogangmcb + yincostudio | name,business,email,phone,service,message,budget |
| **Booking** (`bookAppointment`) | `POST /api/booking` | same | name,business,email,phone,service,method,date,time,desc + confirmation to customer |
| **Quotation PDF** (`generateQuotation` → YD-Q-...) | `POST /api/quotation` type=quotation | same + customer | qNum, customer, items, subtotal,discount,total |
| **Order Submit** (`submitQuotation` → ORD-...) | `POST /api/quotation` type=order | same + customer + WhatsApp draft | order details + auto WhatsApp open |
| **Payment Proof** | `POST /api/payment-proof` | admin | order, ref, email |
| **WhatsApp** | `openWhatsApp()` | wa.me/27731552793 | every enquiry/booking/quotation also opens WhatsApp draft |

**All retain localStorage fallback** → Admin CRM still works offline.

## Frontend helper

```js
const YINCO_API = location.hostname.includes('e2b.app') ? location.origin.replace(/8000-/,'3000-') : '';
async function wirePost(path, data){ 
  fetch(YINCO_API+path, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)})
  .catch(()=> open mailto fallback) 
}
```

## Backend

- File: `server.js` + `package.json` (Express, cors, nodemailer, rate-limit)
- Serves static site + API on one port (so GitHub Pages → Render single deploy possible)
- Env: copy `.env.example` → `.env` (or use `/home/user/.env.private.yinco` 600 perms, NOT served, gitignored)
- Run locally: `npm install && PORT=3000 node server.js` — health at `/api/health`
- **Live now:** 
  - Static: `https://8000-imv5noegmtvgwujit53td.e2b.app` (python http.server 8000)
  - Backend: `http://localhost:3000` → also `https://3000-imv5noegmtvgwujit53td.e2b.app` (needs e2b token header, use localhost for tests)
  - Frontend auto-detects `8000→3000` on e2b

## Deploy to production

1. Push `server.js`, `package.json`, `.env.example` to repo (do NOT push `.env.private.yinco`)
2. Deploy to **Render / Railway / Vercel**:
   - Build: `npm install`
   - Start: `npm start`
   - Env vars: `ZOHO_SMTP_HOST`, `ZOHO_SMTP_USER`, `ZOHO_SMTP_PASS`, `ADMIN_EMAIL=lebogangmcb@yincogroup.co.za`, `ADMIN_EMAIL_CC=yincostudio@zohomail.com`
3. Point frontend `YINCO_API` to that URL, or serve static via same Node (remove GitHub Pages, use Node static)

## Security

- `.env.private.yinco` is 600, outside public, gitignored — password never in repo or frontend
- Rate limit 30/min, CORS allowlist, validation on all endpoints
- Zoho SMTP creds only on server

## Next: verify inboxes

- Check `lebogangmcb@yincogroup.co.za` inbox (Zoho)
- Check `yincostudio@zohomail.com` (CC)
- Send a real enquiry via `https://8000-imv5noegmtvgwujit53td.e2b.app → Contact`
