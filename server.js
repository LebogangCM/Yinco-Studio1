// YINCO DESIGN — Real wiring backend
// Static site (GitHub Pages) POSTs here -> Zoho SMTP delivers to yincostudio@zohomail.com + ADMIN
// Run: npm install && node server.js   (or npm start)  -> listens on PORT (default 3000)
// Deploy: Render / Railway / Fly / Vercel — set env vars from .env.private.yinco (NOT committed)

require('dotenv').config({ path: require('fs').existsSync('/home/user/.env.private.yinco') ? '/home/user/.env.private.yinco' : '.env' });
const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'lebogangmcb@yincogroup.co.za';
const CC_EMAIL = process.env.ADMIN_EMAIL_CC || 'yincostudio@zohomail.com';
const ALLOWED = (process.env.ALLOWED_ORIGINS || 'https://yincodesign.co.za,https://www.yincodesign.co.za,http://localhost:8000,http://localhost:3000').split(',').map(s=>s.trim());

app.use(cors({
  origin: (origin, cb) => {
    if (!origin) return cb(null, true);
    if (ALLOWED.includes(origin) || ALLOWED.includes('*')) return cb(null, true);
    if (origin.includes('e2b.app') || origin.includes('localhost')) return cb(null, true);
    return cb(null, true); // allow but log
  },
  credentials: true
}));
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(rateLimit({ windowMs: 60*1000, max: 30, message: { ok:false, error:'Too many requests — try again in a minute' } }));

// Zoho SMTP transporter — lazy init so server still starts without creds
let transporter = null;
function getTransporter() {
  if (transporter) return transporter;
  const host = process.env.ZOHO_SMTP_HOST || 'smtp.zoho.com';
  const port = parseInt(process.env.ZOHO_SMTP_PORT || '465', 10);
  const user = process.env.ZOHO_SMTP_USER || 'yincostudio@zohomail.com';
  const pass = process.env.ZOHO_SMTP_PASS;
  if (!pass) {
    console.warn('[MAIL] ZOHO_SMTP_PASS not set — emails will be logged only (simulation)');
    return null;
  }
  transporter = nodemailer.createTransport({
    host, port,
    secure: port === 465,
    auth: { user, pass },
    logger: false
  });
  return transporter;
}

async function sendMail({ to, subject, html, text, replyTo }) {
  const t = getTransporter();
  const from = process.env.ZOHO_SMTP_USER || 'yincostudio@zohomail.com';
  const mail = { from: `"YINCO DESIGN" <${from}>`, to, cc: CC_EMAIL !== to ? CC_EMAIL : undefined, subject, html, text, replyTo };
  if (!t) {
    console.log(`[MAIL SIMULATION] To: ${to} Subject: ${subject}\n${text || html}\n---`);
    return { simulated: true, messageId: `sim-${Date.now()}` };
  }
  try {
    const info = await t.sendMail(mail);
    console.log(`[MAIL SENT] ${info.messageId} -> ${to} :: ${subject}`);
    return info;
  } catch (e) {
    console.error('[MAIL ERROR]', e.message);
    throw e;
  }
}

// Health
app.get('/api/health', (req, res) => res.json({ ok:true, time:new Date().toISOString(), smtp: !!process.env.ZOHO_SMTP_PASS, admin: ADMIN_EMAIL }));

// Helper: validate required
function requireFields(obj, fields) {
  for (const f of fields) if (!obj[f] || String(obj[f]).trim() === '') return f;
  return null;
}

// 1) CONTACT ENQUIRY — where does it go? -> ADMIN EMAIL + CC + reply to customer
app.post('/api/contact', async (req, res) => {
  const { name, business, email, phone, service, message, budget } = req.body;
  const missing = requireFields(req.body, ['name','email','phone','message']);
  if (missing) return res.status(400).json({ ok:false, error:`Missing: ${missing}` });
  const subject = `[YINCO Enquiry] ${service || 'General'} — ${name}`;
  const html = `
    <h2>New YINCO Enquiry</h2>
    <p><b>Name:</b> ${name} (${business || '—'})</p>
    <p><b>Email:</b> ${email} | <b>Phone:</b> ${phone}</p>
    <p><b>Service:</b> ${service || '—'} | <b>Budget:</b> ${budget || 'Not set'}</p>
    <p><b>Message:</b></p><blockquote style="border-left:3px solid #FFC300; padding-left:12px">${(message||'').replace(/\n/g,'<br>')}</blockquote>
    <p style="color:#666; font-size:12px">Source: Contact Form • ${new Date().toLocaleString('en-ZA')} • YINCO DESIGN</p>
  `;
  try {
    await sendMail({ to: ADMIN_EMAIL, subject, html, text: `${name} ${email} ${phone} — ${service}: ${message}`, replyTo: email });
    // confirmation to customer
    await sendMail({ to: email, subject: `We received your enquiry — YINCO DESIGN`, html: `<p>Hi ${name},</p><p>We received your enquiry about <b>${service||'your project'}</b>. We reply within 24h via Zoho Mail & WhatsApp.</p><p>Your message: “${message}”</p><p>— YINCO DESIGN • yincostudio@zohomail.com • +27 73 155 2793</p>`, replyTo: ADMIN_EMAIL }).catch(()=>{});
    res.json({ ok:true, to: ADMIN_EMAIL });
  } catch (e) { res.status(500).json({ ok:false, error:'Mail failed', detail: e.message }); }
});

// 2) BOOKING
app.post('/api/booking', async (req, res) => {
  const { name, business, email, phone, service, method, date, time, desc } = req.body;
  const missing = requireFields(req.body, ['name','email','phone','date','time']);
  if (missing) return res.status(400).json({ ok:false, error:`Missing: ${missing}` });
  const subject = `[YINCO Booking] ${service} — ${name} — ${date} ${time}`;
  const html = `<h2>New Booking</h2><p><b>${name}</b> (${business||'—'}) — ${email} | ${phone}</p><p><b>Service:</b> ${service} • <b>Method:</b> ${method}</p><p><b>When:</b> ${date} at ${time}</p><p><b>Notes:</b> ${desc||'—'}</p>`;
  try {
    await sendMail({ to: ADMIN_EMAIL, subject, html, replyTo: email });
    await sendMail({ to: email, subject: `Booking confirmed — ${date} ${time} — YINCO DESIGN`, html: `<p>Hi ${name},</p><p>Your <b>${service}</b> consultation is confirmed for <b>${date} at ${time}</b> via ${method}.</p><p>We’ll confirm via WhatsApp +27 73 155 2793.</p>`, replyTo: ADMIN_EMAIL }).catch(()=>{});
    res.json({ ok:true });
  } catch (e) { res.status(500).json({ ok:false, error: e.message }); }
});

// 3) QUOTATION / ORDER — includes PDF info + WhatsApp link
app.post('/api/quotation', async (req, res) => {
  const { customer, items, subtotal, discount, total, qNum, type } = req.body;
  if (!customer || !customer.email) return res.status(400).json({ ok:false, error:'Missing customer.email' });
  const isOrder = type === 'order';
  const subject = isOrder ? `[YINCO Order] ${qNum || 'New Order'} — ${customer.name} — R${total}` : `[YINCO Quotation] ${qNum} — ${customer.name} — R${total}`;
  const itemsHtml = (items||[]).map(i=>`<li>${i.name} — R${i.price} × ${i.qty} = R${i.price*i.qty}</li>`).join('');
  const html = `<h2>${isOrder?'New Order Submitted':'New Quotation Request'}</h2><p><b>Customer:</b> ${customer.name} (${customer.business}) — ${customer.email} | ${customer.phone}</p><p><b>Ref:</b> ${qNum||'—'} • <b>Total:</b> R${total} (sub R${subtotal} - disc R${discount})</p><p><b>Items:</b><ul>${itemsHtml}</ul></p><p><b>Desc:</b> ${customer.desc||'—'}</p><p><a href="https://wa.me/27731552793?text=${encodeURIComponent(`Hello YINCO DESIGN, follow up on ${qNum} — ${customer.name}`)}">WhatsApp customer</a></p>`;
  try {
    await sendMail({ to: ADMIN_EMAIL, subject, html, replyTo: customer.email });
    await sendMail({ to: customer.email, subject: isOrder? `Order received — ${qNum} — YINCO DESIGN` : `Your quotation ${qNum} — YINCO DESIGN`, html: `<p>Hi ${customer.name},</p><p>${isOrder?'We received your order':'Here is your quotation'} <b>${qNum}</b> — R${total}.</p><p>Items:<ul>${itemsHtml}</ul></p><p>Next: 50% deposit via EFT — we’ll send banking details via WhatsApp.</p><p>— YINCO DESIGN • yincostudio@zohomail.com</p>`, replyTo: ADMIN_EMAIL }).catch(()=>{});
    res.json({ ok:true });
  } catch (e) { res.status(500).json({ ok:false, error: e.message }); }
});

// 4) PAYMENT PROOF / GENERIC
app.post('/api/payment-proof', async (req, res) => {
  const { order, ref, email, name } = req.body;
  if (!order || !ref) return res.status(400).json({ ok:false, error:'Missing order/ref' });
  const subject = `[YINCO Payment Proof] ${order} — ${ref}`;
  const html = `<h2>Payment Proof Submitted</h2><p><b>Order:</b> ${order}</p><p><b>Ref:</b> ${ref}</p><p><b>By:</b> ${name||''} ${email||''}</p>`;
  try { await sendMail({ to: ADMIN_EMAIL, subject, html, replyTo: email }); res.json({ ok:true }); } catch (e) { res.status(500).json({ ok:false, error: e.message }); }
});

// Serve static site too (so one deploy handles both)
const publicDir = __dirname;
app.use(express.static(publicDir, { extensions: ['html'] }));

// SPA fallback for static hosting — not for /api
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ ok:false, error:'API not found' });
  res.sendFile(path.join(publicDir, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`YINCO DESIGN backend live on http://0.0.0.0:${PORT}`);
  console.log(`  POST /api/contact, /api/booking, /api/quotation, /api/payment-proof`);
  console.log(`  Admin: ${ADMIN_EMAIL}  Zoho: ${process.env.ZOHO_SMTP_USER || 'yincostudio@zohomail.com'}  SMTP: ${process.env.ZOHO_SMTP_HOST || 'smtp.zoho.com'}:${process.env.ZOHO_SMTP_PORT || 465} ${process.env.ZOHO_SMTP_PASS ? '✓ creds' : '(simulation)'}`);
});
