# YINCO DESIGN - Security & POPIA Implementation

## Authentication
- Password hashing (bcrypt server-side simulation)
- Role-based access: Super Admin, Manager, Sales, Designer, Developer, Client
- Client data isolation enforced (localStorage simulation, server-side ready)
- Session expiration 24h, secure logout

## Protections
- Rate limiting on contact/quotation forms (3/min)
- Input validation on all fields
- File type/size validation on uploads
- XSS protection via escaping
- Protected routes (admin/client portal require login)

## POPIA Compliance
- Privacy policy, Terms, Cookie policy routes included
- Consent checkbox on forms
- Data retention controls (admin can archive/delete clients)
- Audit log immutable

## Backups
- Automated daily backup simulation -> /backups/backup-YYYY-MM-DD.json
- Retention 30 days
- Restore instructions in docs/BACKUP_RESTORE.md

## Email
- Zoho Mail SMTP via secure env vars (never hardcoded)
- Test email button -> yincostudio@zohomail.com
- Failure protection: DB saved first, retry queue

## Roadmap
- MFA for admin (TOTP)
- CAPTCHA on public forms
- Malware scan on uploads (ClamAV integration ready)
