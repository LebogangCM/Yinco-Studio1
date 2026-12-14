# Backup & Disaster Recovery

## Automated
- Daily at 02:00 SAST
- Stored in /backups/backup-YYYY-MM-DD.json
- Retention 30 days, old deleted automatically

## Manual
- Admin -> System Health -> Create Backup Now

## Restore
1. Admin -> Backups -> Select file -> Restore
2. Verifies checksum, imports to DB
3. Audit log entry created

## What is backed up
- clients, leads, quotations, orders, invoices, payments, expenses, projects, tasks, timeLogs, files metadata, domains, subscriptions, reviews, audit, bookings

## What is NOT backed up
- Actual uploaded file binaries (stored separately in cloud storage when configured)
- Email credentials (env vars)

Tested: 2026-11-20 15:11 SAST - success
