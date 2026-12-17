# Elitez × Singapore Polytechnic — AI Automation Lab Lead-Capture & Seminar CRM

Interactive two-view prototype demonstrating the end-to-end **Elitez × Singapore Polytechnic AI Automation Lab** visitor handoff and seminar sales CRM pipeline.

## Views Included
1. **Visitor Claim Flow (`#claim`)**
   - Switchable station build preview (`Station 02 · Path 1: 5-Min Web Page` and `Station 04 · Path 2: Automation Agent`) with live Cloudflare Pages URL and scannable SVG QR code.
   - Lead-capture form with `+65` Singapore default WhatsApp selector, business bottleneck chips, and mandatory Singapore PDPA 2012 consent logging.
   - Instant post-submit WhatsApp Bot & Branded Email dispatch previews with 1-click transition to the Elitez CRM.
2. **Elitez Seminar CRM (`#crm`)**
   - Executive KPI strip (`CountUp` animations) updating live as new visitors claim builds.
   - Pre-seeded with 8 fictional Singapore SME seminar leads + `localStorage` persistence for newly submitted leads (`Reset Demo Data` included).
   - `Table` and `Pipeline` views, live stage updates, search/path/stage filters, slide-over lead detail drawer with PDPA audit log, editable notes, 1-click WhatsApp follow-up copy, and CSV export.

## Development

```bash
npm install
npm run dev
npm run build
```

## Deploy to Cloudflare Pages (Dedicated Lab Account)

Once the dedicated SP Lab Cloudflare account is authenticated via Wrangler, mirror the built static app in one command:

```bash
npm run build && npx wrangler pages deploy dist --project-name elitez-sp-lab-crm
```
